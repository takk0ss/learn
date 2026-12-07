---
title: Named and unnamed semaphores
minutes: 14
---

Part 6's semaphore had two operations, down and up. POSIX names them `sem_wait` and `sem_post` and offers two kinds of semaphore. Which kind you need depends on whether the waiting parties are threads of one process or separate processes.

## Named semaphores are for processes, unnamed ones for threads (slide 41)

- **Named semaphores**: *"Identified by a name (e.g /my_semaphore), and can be used to synchronize multiple processes."*
- **Unnamed semaphores (memory based)**: *"Used to synchronize threads within the same process."*

A **named** semaphore is found by its name, the way a named pipe is found by its path, so two programs started from different terminals can both open `/my_semaphore`. An **unnamed** semaphore is just a `sem_t` variable in memory; every thread of the process can see that variable, and no other process can. For example, four worker threads in one web server guarding a shared counter use an unnamed semaphore; a backup program and a database program that must not touch the same file at once use a named one.

:::tip A past-final item, word for word
"---- used to synchronize threads within the same process." Answer: **unnamed semaphores**.
:::

## down is sem_wait, up is sem_post (slides 42 and 45)

Slide 42 maps Part 6's names onto POSIX: `down(s) ---> sem_wait(&s)` and `up(s) ---> sem_post(&s)`. The man pages, slide 45:

- **sem_wait** *"decrements (locks) the semaphore pointed to by sem. If the semaphore's value is greater than zero, then the decrement proceeds, and the function returns, immediately. If the semaphore currently has the value zero, then the call blocks until either it becomes possible to perform the decrement (i.e., the semaphore value rises above zero), or a signal handler interrupts the call."*
- **sem_post** *"increments (unlocks) the semaphore pointed to by sem. If the semaphore's value consequently becomes greater than zero, then another process or thread blocked in a sem_wait call will be woken up and proceed to lock the semaphore."*

`sem_trywait` is the non-blocking version (it fails instead of waiting), and `sem_timedwait` waits only until a deadline.

## sem_init makes an unnamed semaphore (slide 42)

```cpp pin unnamed_sem.c
sem_t s;
int sem_value;

int main(){
    sem_init(&s, 0, 1);
    sem_getvalue(&s, &sem_value);
    printf("Line %d, Semaphore value before sem_wait: %d \n", __LINE__, sem_value);
    sem_wait(&s);
    sem_getvalue(&s, &sem_value);
    printf("Line %d, Semaphore value after  sem_wait: %d \n", __LINE__, sem_value);
    critical_region();
    sem_post(&s);
    sem_getvalue(&s, &sem_value);
    printf("Line %d, Semaphore value after sem_post : %d \n", __LINE__, sem_value);
}
```

```text
Line 17, Semaphore value before sem_wait: 1
Line 20, Semaphore value after  sem_wait: 0
Inside critical region.
Line 24, Semaphore value after sem_post : 1
```

`sem_init(&s, 0, 1);` sets up the variable `s`. The middle argument 0 means "shared between the threads of this process"; the last is the starting value, 1, which makes it a mutex. `sem_wait(&s);` takes the value from 1 to 0, and `sem_post(&s);` brings it back to 1. It is shown rather than run because macOS, one of the systems this page runs code on, has no unnamed semaphores.

## sem_open makes a named one, a file in /dev/shm (slide 43)

`sem_open("/mySem", O_CREAT, 0644, 1)` creates a semaphore called `/mySem` with permissions 0644 and value 1, or opens it if it exists. It returns a pointer, or `SEM_FAILED`. `sem_close` closes the caller's handle and `sem_unlink` removes the name.

![The named-semaphore program; ls /dev/shm/ shows sem.mySem while the program sleeps inside its critical section, and nothing after sem_unlink (slide 43)](courses/comp4736-p8/figures/named-semaphore.png)

On Linux the semaphore is a small file, `/dev/shm/sem.mySem`, so any process can open it by name. The second `ls` is empty because `sem_unlink("/mySem")` removed it.

Here two processes each add 1 to a shared total 100 000 times, with a named semaphore as the mutex around the update.

```cpp run pin namedsem.cpp
// predict: Write the line printed.
#include <cstdio>
#include <fcntl.h>
#include <unistd.h>
#include <semaphore.h>
#include <sys/mman.h>
#include <sys/wait.h>

int main() {
    char name[32];
    snprintf(name, sizeof name, "/demo_%d", (int) getpid());
    sem_t *s = sem_open(name, O_CREAT, 0644, 1);   // starts at 1: a mutex
    if (s == SEM_FAILED) { perror("sem_open"); return 1; }

    int *total = (int *) mmap(NULL, sizeof(int), PROT_READ | PROT_WRITE,
                              MAP_SHARED | MAP_ANONYMOUS, -1, 0);
    *total = 0;
    fflush(stdout);
    pid_t pid = fork();
    for (int i = 0; i < 100000; i++) {
        sem_wait(s);            // down
        *total = *total + 1;
        sem_post(s);            // up
    }
    if (pid == 0) return 0;
    wait(NULL);
    printf("total = %d\n", *total);
    sem_close(s);
    sem_unlink(name);
    return 0;
}
```

Both processes run the loop, so the total is $\underbrace{2}_{\text{processes}} \times \underbrace{100000}_{\text{adds each}} = 200000$. `*total = *total + 1;` is a read and a write, the same race as Part 6's spooler; `sem_wait(s);` before it and `sem_post(s);` after it make it a critical region. Delete those two lines and run it a few times: the total usually comes out lower, because some updates are lost. The name includes the process id so that two people running the page at once never share a semaphore.

## Trace three semaphore values

New starting values, same two rules.

```quiz
[
  {
    "q": "sem_init(&s, 0, 3). Three threads each call sem_wait(&s) once, then one calls sem_post(&s). What is the value?",
    "type": "numeric",
    "answer": 1,
    "tolerance": 0,
    "explain": "$\\underbrace{3}_{\\text{start}} - \\underbrace{3}_{\\text{waits}} + \\underbrace{1}_{\\text{post}} = 1$. None of the waits blocked, because the value was above 0 each time."
  },
  {
    "q": "A semaphore's value is 0 and thread A calls sem_wait. Thread B then calls sem_post. What happens?",
    "options": ["A wakes and completes its decrement; the value ends at 0", "The value becomes 1 and A stays blocked", "The value becomes -1", "B blocks"],
    "answer": 0,
    "explain": "sem_post raises the value to 1, which wakes A; A's decrement takes it back to 0."
  },
  {
    "q": "A logging program and a backup program, started separately, must not write the same file at once. Which semaphore fits?",
    "options": ["a named semaphore opened with sem_open", "an unnamed semaphore made with sem_init(&s, 0, 1)", "a condition variable", "no semaphore: they cannot interfere"],
    "answer": 0,
    "explain": "They are separate, unrelated processes, so they need a name to find the same semaphore. Unnamed ones are for threads within the same process."
  }
]
```

```quiz
[
  {
    "q": "___ are used to synchronize threads within the same process.",
    "options": ["Unnamed semaphores", "Named semaphores", "Named pipes", "Pipes"],
    "answer": 0,
    "explain": "Slide 41. This is a past-final question."
  },
  {
    "q": "Named semaphores are identified by a name and can be used to synchronize multiple processes.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 41: \"Identified by a name (e.g /my_semaphore), and can be used to synchronize multiple processes\"."
  },
  {
    "q": "In POSIX, down(s) is:",
    "options": ["sem_wait", "sem_post", "sem_open", "semop"],
    "answer": 0,
    "explain": "Slide 42: down(s) ---> sem_wait(&s), up(s) ---> sem_post(&s)."
  },
  {
    "q": "sem_wait is called when the semaphore's value is zero. What happens?",
    "options": ["the call blocks until the value rises above zero or a signal handler interrupts it", "the value becomes -1", "it returns immediately with an error", "the semaphore is deleted"],
    "answer": 0,
    "explain": "Slide 45, the man page."
  },
  {
    "q": "Where does Linux keep the named semaphore /mySem from slide 43?",
    "options": ["/dev/shm/sem.mySem", "/tmp/mySem", "/proc/mySem", "/etc/mySem"],
    "answer": 0,
    "explain": "Slide 43: ls /dev/shm/ shows sem.mySem until sem_unlink removes it."
  },
  {
    "q": "Which call removes a named semaphore's name?",
    "options": ["sem_unlink", "sem_close", "sem_destroy", "sem_post"],
    "answer": 0,
    "explain": "sem_close only closes the caller's handle; sem_destroy is for unnamed semaphores made with sem_init."
  },
  {
    "q": "In slide 42, what value does sem_getvalue report right after sem_wait?",
    "type": "numeric",
    "answer": 0,
    "tolerance": 0,
    "explain": "sem_init set it to 1; sem_wait decrements it to 0. After sem_post it is 1 again."
  }
]
```
