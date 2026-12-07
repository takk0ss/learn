---
title: "Semaphores: P and V"
minutes: 20
---

The lost wakeup happened because a wakeup sent to an awake process vanished. A semaphore is an integer that counts wakeups, so none is lost, and its test-and-sleep is a single atomic step.

## An integer and two atomic operations (slide 37)

*The idea comes from train semaphores to signal whether track is free. Introduced by Dijkstra in 1965.* A **semaphore** is *an integer variable* with *two atomic operations P and V (down and up) to synchronize the progress of interacting processes.*

![Railway semaphore signals in the Stop, Caution and Clear positions (slide 37)](courses/comp4736-p6/figures/railway-semaphores.png)

```cpp pin semaphore_ops.txt
P(s) :
 If (s == 0)
    sleep
 else
    s = s - 1
V(s):
    s = s + 1
```

- **P, down** (POSIX `sem_wait`): if `s == 0`, the caller sleeps. Otherwise it continues and `s = s - 1`.
- **V, up** (POSIX `sem_post`): `s = s + 1`. If processes are sleeping on the semaphore, one of them is woken to finish its down.

For example, a parking garage with a counter at the entrance. Each car entering takes one space (down), and the barrier stays shut at 0. Each car leaving frees one (up), and a waiting car is let in.

**Atomic**: *it is guaranteed that once a semaphore operation has started, no other process can access the semaphore until the operation has completed or blocked.* The test `s == 0` and the sleep in P cannot be split. That closes the gap where slide 35's wakeup was lost.

:::tip A semaphore remembers its ups
An up with nobody sleeping still adds 1 to the value. The next down uses it and does not block. A plain wakeup, by contrast, is lost when nobody sleeps.
:::

## Binary and counting semaphores (slide 38)

- **Binary semaphore**, used for mutual exclusion: *it takes two values of 0 or 1 and is often called Mutex.* Start it at 1; down before the critical region, up after. For example, the key to a single washroom.
- **Counting semaphore**: *used to implement bounded concurrency*, starting at the number of units available. For example, a semaphore starting at 3 lets at most three processes use three printers at once.

## Producer-consumer with three semaphores (slides 39 and 40)

```cpp pin producer_consumer_semaphores.c
#define N 100                     /* number of slots in the buffer */
typedef int semaphore;            /* semaphores are a special kind of int */
semaphore mutex = 1;              /* controls access to critical region */
semaphore empty = N;              /* counts empty buffer slots */
semaphore full = 0;               /* counts full buffer slots */

void producer(void)
{
    int item;

    while (TRUE) {                /* TRUE is the constant 1 */
        item = produce_item();    /* generate something to put in buffer */
        down(&empty);             /* decrement empty count */
        down(&mutex);             /* enter critical region */
        insert_item(item);        /* put new item in buffer */
        up(&mutex);               /* leave critical region */
        up(&full);                /* increment count of full slots */
    }
}

void consumer(void)
{
    int item;

    while (TRUE) {                /* infinite loop */
        down(&full);              /* decrement full count */
        down(&mutex);             /* enter critical region */
        item = remove_item();     /* take item from buffer */
        up(&mutex);               /* leave critical region */
        up(&empty);               /* increment count of empty slots */
        consume_item(item);       /* do something with the item */
    }
}
```

Each semaphore has one job:

- `semaphore mutex = 1;` is **binary**, for mutual exclusion: only one process at a time inside `insert_item` or `remove_item`.
- `semaphore empty = N;` and `semaphore full = 0;` are **counting**, for synchronization. `down(&empty)` makes the producer sleep when no slot is free. `down(&full)` makes the consumer sleep when no item is there.
- At every moment between operations, `empty` + `full` = N.

:::warn The order of the two downs matters
The producer must call `down(&empty)` before `down(&mutex)`. If it took `mutex` first and then slept on a full buffer, it would sleep holding `mutex`. The consumer could then never get in to empty a slot, and both would wait forever.
:::

### Step the semaphore values

The consumer runs first and sleeps on `full`. This time the producer's up wakes it.

```widget
sync-trace-play
{ "preset": "semaphores", "predict": true }
```

## The same pattern with C++20 semaphores

The buffer below holds 3 items. `acquire()` is down and `release()` is up; the consumer prints each item it takes.

```cpp run pin semaphores.cpp
// predict: Write every line printed.
#include <iostream>
#include <semaphore>
#include <thread>

const int N = 3;                              // slots in the buffer
int buffer[N], in = 0, out = 0;

std::binary_semaphore mutex(1);               // controls access to the buffer
std::counting_semaphore<N> empty(N);          // counts empty slots
std::counting_semaphore<N> full(0);           // counts full slots

void producer() {
    for (int item = 1; item <= 6; item++) {
        empty.acquire();                      // down(&empty)
        mutex.acquire();                      // down(&mutex)
        buffer[in] = item; in = (in + 1) % N; // insert_item
        mutex.release();                      // up(&mutex)
        full.release();                       // up(&full)
    }
}

void consumer() {
    for (int k = 0; k < 6; k++) {
        full.acquire();                       // down(&full)
        mutex.acquire();                      // down(&mutex)
        int item = buffer[out]; out = (out + 1) % N;  // remove_item
        mutex.release();                      // up(&mutex)
        empty.release();                      // up(&empty)
        std::cout << "consumed " << item << "\n";
    }
}

int main() {
    std::thread c(consumer);
    std::thread p(producer);
    p.join();
    c.join();
}
```

Six items pass through three slots. The producer blocks in `empty.acquire()` whenever three items are waiting, and the consumer blocks in `full.acquire()` whenever none are. The buffer is first-in first-out, so the consumer prints 1 to 6 in order, however the two threads interleave.

## Track three semaphores through new runs

Use slide 39's code with `N` = 4: `mutex` = 1, `empty` = 4, `full` = 0.

```quiz
[
  {
    "q": "The producer inserts 3 items and the consumer has not run. What are empty and full?",
    "options": ["empty = 1, full = 3", "empty = 4, full = 3", "empty = 3, full = 1", "empty = 1, full = 0"],
    "answer": 0,
    "explain": "Each insert does down(&empty) and up(&full): empty = $\\underbrace{4}_{N} - \\underbrace{3}_{\\text{inserts}} = 1$, full = $0 + 3 = 3$. Their sum stays 4."
  },
  {
    "q": "Continuing: the producer inserts a 4th item and then tries a 5th. What happens on the 5th?",
    "options": ["It sleeps in down(&empty), because empty is 0", "It sleeps in down(&mutex)", "It overwrites slot 0", "full becomes 5"],
    "answer": 0,
    "explain": "After the 4th insert, empty = 0. down(&empty) with the value 0 sleeps until the consumer's up(&empty)."
  },
  {
    "q": "Continuing: the consumer removes one item. What is the value of empty right after the consumer's up(&empty), counting the producer's wakeup?",
    "type": "numeric",
    "answer": 0,
    "tolerance": 0,
    "explain": "up(&empty) makes empty 1, and the sleeping producer completes its down(&empty), taking it back to 0. The producer then inserts its 5th item into the freed slot."
  },
  {
    "q": "A counting semaphore guards 3 identical printers and starts at 3. Five processes each call down, and none has called up yet. How many are asleep?",
    "type": "numeric",
    "answer": 2,
    "tolerance": 0,
    "explain": "The first $\\underbrace{3}_{\\text{printers}}$ downs take the value to 0. The other $5 - 3 = 2$ find 0 and sleep."
  },
  {
    "q": "A binary semaphore for mutual exclusion starts at 1. Process A calls down, then B calls down, then A calls up. Who is in the critical region now?",
    "options": ["B", "A", "Both", "Neither"],
    "answer": 0,
    "explain": "A's down: 1 → 0, A enters. B's down finds 0 and sleeps. A's up wakes B, which completes its down and enters."
  }
]
```

```quiz
[
  {
    "q": "What are the two atomic operations used with semaphores?",
    "options": ["P and V (down and up)", "lock and unlock", "sleep and wakeup", "wait and notify"],
    "answer": 0,
    "explain": "Slide 37: *two atomic operations P and V (down and up)*. In POSIX they are sem_wait and sem_post."
  },
  {
    "q": "P(s), or down, when s == 0:",
    "options": ["puts the caller to sleep", "sets s to −1", "returns an error", "sets s to 1"],
    "answer": 0,
    "explain": "Slide 37: `If (s == 0) sleep else s = s - 1`. The value never goes below 0."
  },
  {
    "q": "V(s), or up:",
    "options": ["adds 1 to s, waking a sleeping process if there is one", "subtracts 1 from s", "puts the caller to sleep", "resets s to its initial value"],
    "answer": 0,
    "explain": "Slide 37: `s = s + 1`. A process sleeping in down is woken to complete it."
  },
  {
    "q": "Once a semaphore operation has started, no other process can access the semaphore until the operation has completed or blocked.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 37's definition of atomic. That is what prevents the lost wakeup."
  },
  {
    "q": "A binary semaphore takes the values 0 or 1 and is often called:",
    "options": ["a mutex", "a counting semaphore", "a monitor", "a barrier"],
    "answer": 0,
    "explain": "Slide 38: *Binary Semaphore used for mutual exclusion: it takes two values of 0 or 1 and is often called Mutex.*"
  },
  {
    "q": "In slide 39's producer-consumer, which semaphore is used for mutual exclusion?",
    "options": ["mutex", "empty", "full", "count"],
    "answer": 0,
    "explain": "mutex = 1 is binary and guards the buffer. empty and full are counting semaphores for synchronization."
  },
  {
    "q": "What are the initial values of mutex, empty and full in slide 39 (N = 100)?",
    "options": ["1, 100, 0", "0, 0, 100", "1, 0, 100", "0, 100, 1"],
    "answer": 0,
    "explain": "mutex = 1 (free), empty = N = 100 (all slots empty), full = 0 (no items)."
  },
  {
    "q": "Semaphores were introduced by Dijkstra in 1965.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 37."
  }
]
```
