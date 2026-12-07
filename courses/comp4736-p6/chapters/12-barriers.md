---
title: Barriers
minutes: 12
---

Some programs run in phases, and phase 2 needs every process's phase 1 result. A barrier holds each process at the end of a phase until the last one arrives.

## No process enters the next phase early (slide 67)

A **barrier** is a *synchronization mechanism for groups of processes used in applications with many phases.* The rule: **no process may proceed into the next phase until all processes are ready to proceed to the next phase.** For example, a tour guide waits at each stop until the whole group has caught up, then everyone walks on together.

The slide's example is a *relaxation problem in physics or engineering*. Each process updates its piece of a grid, and every update needs the neighbours' values from the previous round. A process that ran ahead would read values that are not finished yet.

## Four processes reach the barrier (slide 68)

![Use of a barrier: (a) A, B, C and D approach the barrier; (b) all but C are blocked at it; (c) when C arrives, all four are let through (slide 68)](courses/comp4736-p6/figures/barrier-abc.png)

- **(a)** Processes approaching a barrier. All four are still computing.
- **(b)** All processes but one blocked at the barrier. A, B and D are done and wait; C is slow.
- **(c)** When the last process arrives at the barrier, all of them are let through.

The fast processes lose time in (b), but none of them can start phase 2 with C's phase 1 unfinished.

### Arrivals counted up to 4

```widget
sync-trace-play
{ "preset": "barrier", "predict": true }
```

## Barriers in Pthreads (slide 69)

```cpp pin pthread_barrier.h
int pthread_barrier_init(
        pthread_barrier_t * barrier,
        const pthread_barrierattr_t * attr,
        unsigned int count )

int pthread_barrier_wait( pthread_barrier_t * barrier )

int pthread_barrier_destroy(pthread_barrier_t *barrier)
```

- `pthread_barrier_init` sets `count`, the number of threads that must call `pthread_barrier_wait` before any is released.
- `pthread_barrier_wait` blocks the caller until `count` threads have called it, then releases them all.
- `pthread_barrier_destroy` frees the barrier.

The slide omits the comma after `attr`.

## A runnable barrier in C++20

macOS has no `pthread_barrier`, so the program below uses C++20's `std::barrier`, which works the same way. Each of four processes computes its part in phase 1; in phase 2 each one adds up all four parts.

```cpp run pin barrier.cpp
// predict: Write every line printed.
#include <barrier>
#include <iostream>
#include <thread>

const int P = 4;                       // processes A, B, C, D
int part[P];                           // phase 1 results
int total[P];                          // phase 2 results

std::barrier barrier(P, []() noexcept {
    std::cout << "all " << P << " arrived: phase 1 done\n";   // runs once, by the last to arrive
});

void worker(int k) {
    part[k] = (k + 1) * 10;            // phase 1: compute my part
    barrier.arrive_and_wait();         // pthread_barrier_wait
    total[k] = 0;                      // phase 2: needs every part
    for (int j = 0; j < P; j++) total[k] += part[j];
}

int main() {
    std::thread t[P];
    for (int k = 0; k < P; k++) t[k] = std::thread(worker, k);
    for (int k = 0; k < P; k++) t[k].join();
    for (int k = 0; k < P; k++) std::cout << "process " << k << " total = " << total[k] << "\n";
}
```

`std::barrier barrier(P, ...)` is the init call with `count` = 4. `barrier.arrive_and_wait();` is `pthread_barrier_wait`. The function given to the barrier runs once, when the fourth process arrives, so its line prints exactly once. Every total is 10 + 20 + 30 + 40 = 100. Without the barrier, a fast process could add up the parts before a slow one had written its own, and get less than 100.

```quiz
[
  {
    "q": "A barrier is a synchronization mechanism for:",
    "options": ["groups of processes in applications with many phases", "two processes sharing a single variable", "a producer and a consumer", "processes on different machines only"],
    "answer": 0,
    "explain": "Slide 67: *Synchronization mechanism for groups of processes used in applications with many phases.*"
  },
  {
    "q": "The barrier rule is that no process may proceed into the next phase until all processes are ready to proceed to the next phase.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 67, word for word."
  },
  {
    "q": "In slide 68 (b), which process has not yet reached the barrier?",
    "options": ["C", "A", "B", "D"],
    "answer": 0,
    "explain": "A, B and D are blocked at the barrier; C is still approaching. When C arrives, all four are let through."
  },
  {
    "q": "A barrier is initialised with count = 6. Five threads have called pthread_barrier_wait. How many threads are blocked?",
    "type": "numeric",
    "answer": 5,
    "tolerance": 0,
    "explain": "All $\\underbrace{5}_{\\text{arrivals so far}}$ wait, because the count is 6. The sixth call releases all six at once."
  },
  {
    "q": "Which Pthreads call blocks a thread until count threads have reached the barrier?",
    "options": ["pthread_barrier_wait", "pthread_barrier_init", "pthread_barrier_destroy", "pthread_cond_wait"],
    "answer": 0,
    "explain": "Slide 69: init sets count, wait blocks, destroy frees the barrier."
  },
  {
    "q": "The slide's example application for barriers is:",
    "options": ["a relaxation problem in physics or engineering", "a print spooler", "an airline reservation system", "a shell pipeline"],
    "answer": 0,
    "explain": "Slide 67. The airline reservation system is the readers and writers problem; the print spooler is the race condition example."
  }
]
```
