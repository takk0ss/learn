---
title: Mutexes and condition variables in Pthreads
minutes: 20
---

When the semaphore's counting is not needed, a simpler lock does the job. Pthreads pairs that lock, the mutex, with condition variables, which let a thread sleep until some condition holds.

## A mutex is a lock with two states (slide 41)

*When the semaphore's ability to count is not needed, a simplified version of the semaphore, called a mutex,* is used. A **mutex** *is a shared variable that can be in one of two states: unlocked or locked.* For example, an "occupied" sign on a single washroom: it is either up or down, with no count.

*Only 1 bit is required to represent it, but in practice an integer often is used, with 0 meaning unlocked and all other values meaning locked.* Because mutexes are so simple, *they can easily be implemented in **user space** provided that a TSL or XCHG instruction is available.*

## mutex_lock yields instead of spinning (slides 42 and 43)

```cpp pin mutex_lock.asm
mutex_lock:
        TSL REGISTER,MUTEX     | copy mutex to register and set mutex to 1
        CMP REGISTER,#0        | was mutex zero?
        JZE ok                 | if it was zero, mutex was unlocked, so return
        CALL thread_yield      | mutex is busy; schedule another thread
        JMP mutex_lock         | try again
ok:     RET                    | return to caller; critical region entered

mutex_unlock:
        MOVE MUTEX,#0          | store a 0 in mutex
        RET                    | return to caller
```

It starts like TSL's `enter_region`. The difference is what happens when the mutex is busy: `CALL thread_yield` gives the CPU to another thread instead of looping straight back. The thread holding the mutex can then run and release it. `JMP mutex_lock` tries again when this thread is next scheduled. For example, instead of rattling a locked door handle nonstop, you sit down and let someone else have the hallway, then try again later.

The Linux manual page for `pthread_yield()`: it *causes the calling thread to relinquish the CPU. The thread is placed at the end of the run queue for its static priority and another thread is scheduled to run.*

## The Pthreads mutex calls (slide 44)

| Thread call | Description |
|---|---|
| Pthread_mutex_init | Create a mutex |
| Pthread_mutex_destroy | Destroy an existing mutex |
| Pthread_mutex_lock | Acquire a lock or block |
| Pthread_mutex_trylock | Acquire a lock or fail |
| Pthread_mutex_unlock | Release a lock |

`trylock` is the only call that never waits: if the mutex is locked, it returns at once with a failure code.

## Condition variables wait for a condition (slides 45 and 46)

*Mutexes are good for allowing or blocking access to a critical region.* **Condition variables allow threads to block due to some condition not being met. Almost always the two methods are used together.** For example, a mutex lets a waiter into the kitchen; a condition variable lets the waiter wait there until an order is ready.

- **pthread_cond_wait** *releases the mutex and puts the thread to sleep until another thread signals the condition variable.* A thread must lock the mutex before waiting on it.
- **pthread_cond_signal** *is used to signal the condition variable, waking up at least one waiting thread.*

| Thread call | Description |
|---|---|
| Pthread_cond_init | Create a condition variable |
| Pthread_cond_destroy | Destroy a condition variable |
| Pthread_cond_wait | Block waiting for a signal |
| Pthread_cond_signal | Signal another thread and wake it up |
| Pthread_cond_broadcast | Signal multiple threads and wake all of them |

:::warn A condition variable has no memory
*Condition variables (unlike semaphores) have no memory.* **If a signal is sent to a condition variable on which no thread is waiting, the signal is lost.** A thread that waits afterwards sleeps until the next signal. A semaphore's up, by contrast, is kept in its value.
:::

## Producer-consumer with Pthreads (slides 47 to 50)

The program below is slide 47's code with `MAX` cut from 1 000 000 000 to 5 and one `printf` added to the consumer. The buffer holds one number, and `buffer == 0` means it is empty.

```cpp run pin pthreads_pc.cpp
// predict: Write every line printed.
#include <stdio.h>
#include <pthread.h>
#define MAX 5                                   /* how many numbers to produce */
pthread_mutex_t the_mutex;
pthread_cond_t condc, condp;                    /* used for signaling */
int buffer = 0;                                 /* buffer used between producer and consumer */

void *producer(void *)                          /* produce data */
{   int i;

    for (i = 1; i <= MAX; i++) {
        pthread_mutex_lock(&the_mutex);         /* get exclusive access to buffer */
        while (buffer != 0) pthread_cond_wait(&condp, &the_mutex);
        buffer = i;                             /* put item in buffer */
        pthread_cond_signal(&condc);            /* wake up consumer */
        pthread_mutex_unlock(&the_mutex);       /* release access to buffer */
    }
    return 0;
}

void *consumer(void *)                          /* consume data */
{   int i;

    for (i = 1; i <= MAX; i++) {
        pthread_mutex_lock(&the_mutex);         /* get exclusive access to buffer */
        while (buffer == 0) pthread_cond_wait(&condc, &the_mutex);
        printf("consumed : %d\n", buffer);
        buffer = 0;                             /* take item out of buffer */
        pthread_cond_signal(&condp);            /* wake up producer */
        pthread_mutex_unlock(&the_mutex);       /* release access to buffer */
    }
    return 0;
}

int main()
{
    pthread_t pro, con;
    pthread_mutex_init(&the_mutex, 0);
    pthread_cond_init(&condc, 0);
    pthread_cond_init(&condp, 0);
    pthread_create(&con, 0, consumer, 0);
    pthread_create(&pro, 0, producer, 0);
    pthread_join(pro, 0);
    pthread_join(con, 0);
    pthread_cond_destroy(&condc);
    pthread_cond_destroy(&condp);
    pthread_mutex_destroy(&the_mutex);
}
```

- The producer waits on `condp` while the buffer is full: `while (buffer != 0) pthread_cond_wait(&condp, &the_mutex);`.
- The consumer waits on `condc` while it is empty: `while (buffer == 0) pthread_cond_wait(&condc, &the_mutex);`.
- Each side signals the other after changing `buffer`, and only then unlocks.

The test is a `while`, not an `if`, so a woken thread checks the condition again before going on. A one-slot buffer forces strict turns, so the output is 1 to 5 in order.

The instructor's run put random values in the buffer instead of 1 to MAX:

![Producer is waiting / consumed / Consumer is waiting, in turn; "Produced : 0" is followed straight by "Produced : 12" (slide 50)](courses/comp4736-p6/figures/pthreads-pc-run.png)

One line is odd: "Produced : 0" followed straight by "Produced : 12", with no consume in between. A produced 0 leaves `buffer == 0`, which this code reads as empty. The producer never waits, and the consumer never sees the 0.

### A signal with nobody waiting

The stepper runs one round. Watch the consumer's `pthread_cond_signal(&condp)`: the producer is not waiting, so that signal is lost, and nothing goes wrong.

```widget
sync-trace-play
{ "preset": "condition variables", "predict": true }
```

## Predict the waits in a new run

The slide 47 code with `MAX` = 3. The producer thread is created first this time and runs until it must wait.

```quiz
[
  {
    "q": "The producer puts 1 in the buffer, signals condc, unlocks, and loops to put 2. What does it do?",
    "options": ["Waits on condp, because buffer != 0", "Overwrites the 1 with 2", "Signals condc again and continues", "Exits"],
    "answer": 0,
    "explain": "buffer is still 1, so `while (buffer != 0) pthread_cond_wait(&condp, &the_mutex);` releases the mutex and sleeps."
  },
  {
    "q": "When the producer signaled condc after putting 1, the consumer thread had not started yet. What happened to that signal?",
    "options": ["It was lost, and it does not matter", "It was saved for the consumer", "It woke the producer", "It made pthread_cond_wait fail later"],
    "answer": 0,
    "explain": "Nobody was waiting on condc, so the signal was lost: no memory. The consumer later tests buffer == 0, finds 1, and never waits."
  },
  {
    "q": "The consumer takes the 1, sets buffer = 0 and signals condp, but has not unlocked yet. The producer is woken. What must it get before pthread_cond_wait returns?",
    "options": ["The mutex, once the consumer unlocks it", "Nothing; it returns at once", "A second signal", "The condc condition variable"],
    "answer": 0,
    "explain": "pthread_cond_wait released the mutex when the producer went to sleep, and it takes it back before returning. The consumer still holds it, so the producer continues only after pthread_mutex_unlock."
  },
  {
    "q": "If the consumer used if (buffer == 0) instead of while, which risk appears?",
    "options": ["A woken consumer could run with the buffer still empty", "The mutex would never be released", "The producer could never signal", "None: if and while are the same here"],
    "answer": 0,
    "explain": "With while, a woken thread rechecks the condition after it gets the mutex back. With if, it trusts that the condition still holds, which another thread may have changed."
  }
]
```

```quiz
[
  {
    "q": "A mutex is a shared variable that can be in one of two states:",
    "options": ["unlocked or locked", "full or empty", "running or blocked", "0 to N"],
    "answer": 0,
    "explain": "Slide 41. Counting is what a semaphore adds; a mutex only locks."
  },
  {
    "q": "Mutexes can easily be implemented in user space provided that a TSL or XCHG instruction is available.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 41. mutex_lock (slide 42) is TSL plus a call to thread_yield."
  },
  {
    "q": "In mutex_lock, what happens when the mutex is busy?",
    "options": ["CALL thread_yield gives the CPU to another thread, then it tries again", "JNE loops straight back to TSL", "The thread exits", "The mutex is reset to 0"],
    "answer": 0,
    "explain": "Slide 42: `CALL thread_yield | mutex is busy; schedule another thread` then `JMP mutex_lock | try again`. enter_region would spin instead."
  },
  {
    "q": "Which Pthreads call acquires a lock or fails, without blocking?",
    "options": ["Pthread_mutex_trylock", "Pthread_mutex_lock", "Pthread_cond_wait", "Pthread_mutex_init"],
    "answer": 0,
    "explain": "Slide 44: lock is *Acquire a lock or block*; trylock is *Acquire a lock or fail*."
  },
  {
    "q": "In mutex-based synchronization, what is the purpose of a condition variable?",
    "options": ["To signal other threads that a condition has been met", "To store shared data", "To allocate memory", "To prevent deadlock"],
    "answer": 0,
    "explain": "Slide 45: condition variables *allow threads to block due to some condition not being met*, and a signal wakes them when it is met."
  },
  {
    "q": "pthread_cond_wait:",
    "options": ["releases the mutex and puts the thread to sleep until another thread signals the condition variable", "keeps the mutex and busy waits", "signals all waiting threads", "destroys the condition variable"],
    "answer": 0,
    "explain": "Slide 46. Releasing the mutex is what lets the other thread in to change the condition."
  },
  {
    "q": "What happens if a thread signals a condition variable when no threads are waiting?",
    "options": ["The signal is lost", "It is stored until a thread waits", "The signaling thread blocks", "The program crashes"],
    "answer": 0,
    "explain": "Slide 45: condition variables have no memory. *If a signal is sent to a condition variable on which no thread is waiting, the signal is lost.*"
  },
  {
    "q": "Which call wakes all the threads waiting on a condition variable?",
    "options": ["Pthread_cond_broadcast", "Pthread_cond_signal", "Pthread_cond_wait", "Pthread_mutex_unlock"],
    "answer": 0,
    "explain": "Slide 46: broadcast is *Signal multiple threads and wake all of them*; signal wakes one."
  }
]
```
