---
title: Critical regions and the four conditions
minutes: 15
---

Races are prevented by keeping processes out of the shared data while another one is using it. Four conditions say what a correct way of doing that must guarantee.

## Mutual exclusion keeps the others out (slide 6)

**Mutual exclusion**: *some way of making sure that if one process is using a shared variable or file, the other processes will be excluded from doing the same thing.* For example, a single-occupancy washroom with a lock: while one person is inside, everyone else waits at the door.

**Critical region** (or **critical section**): *that part of the program where the shared memory is accessed.* In the spooler, the three steps from reading `in` to writing it back are the critical region. The rest of each program, which touches no shared data, can run at any time.

## Only one process inside at a time (slides 7 and 8)

![Process A is in its critical region from T1 to T3; B attempts to enter at T2, is blocked until T3, and leaves at T4 (slide 8)](courses/comp4736-p6/figures/critical-regions-timeline.png)

- **T1**: process A enters its critical region.
- **T2**: B attempts to enter its critical region but fails, because another process is already in its critical region and only one at a time is allowed. *B is temporarily suspended.*
- **T3**: A leaves, allowing B to enter immediately.
- **T4**: B leaves, and no process is in its critical region again.

B's wait, from T2 to T3, is the price of mutual exclusion. It is short because A's critical region is short.

## A good solution meets four conditions (slides 9 to 13)

1. **No two processes may be simultaneously inside their critical regions.** This is mutual exclusion itself, enforced with *locks, semaphores, or monitors*: a process entering *must lock the resource* and release the lock when it leaves. For example, two spooler processes are never both between reading `in` and writing it.
2. **No assumptions may be made about speeds or the number of CPUs.** *The correctness of the solution should not rely on specific hardware characteristics or timing assumptions.* For example, "A always finishes in 1 ms" is not allowed; the same code must work on one CPU or eight.
3. **No process running outside its critical region may block other processes.** *Non-interference*: a process that has completed its critical section should release any locks. For example, a process busy printing a report, which touches no shared data, must not keep anyone else out.
4. **No process should have to wait forever to enter its critical region.** *Avoidance of starvation*: every process eventually gets its turn. For example, a process that keeps losing the race to the door must still get in some day.

The busy-waiting proposals in the next lessons are judged against these four. Strict alternation breaks condition 3; the lock variable breaks condition 1.

### A lock makes the counter correct

Below is the same two-thread counter as the race lesson, with its critical region guarded by a lock. Only one thread at a time runs `counter++;`.

```cpp run pin locked.cpp
// predict: Write the line this prints.
#include <iostream>
#include <mutex>
#include <thread>

int counter = 0;
std::mutex lock;   // guards counter

void add_many() {
    for (int i = 0; i < 1000000; i++) {
        lock.lock();     // enter the critical region
        counter++;       // the critical region
        lock.unlock();   // leave it
    }
}

int main() {
    std::thread a(add_many);
    std::thread b(add_many);
    a.join();
    b.join();
    std::cout << "counter = " << counter << "\n";
}
```

A thread that calls `lock.lock();` while the other is between its own `lock.lock();` and `lock.unlock();` is suspended, as B is from T2 to T3. Each increment is now finished before the next one starts, so the total is always 2 × 1 000 000 = 2 000 000.

## Busy waiting spins on the CPU (slide 14)

The first five proposals for mutual exclusion wait by looping.

**Busy waiting**: *continuously testing a variable until some value appears.* For example, a child in the back seat asking "are we there yet?" every few seconds: the question costs effort each time and changes nothing.

*It should usually be avoided, since it wastes CPU time.* The waiting process uses its whole time slice testing, possibly while the process it waits for cannot run. Busy waiting is used *only when there is a reasonable expectation that the wait will be short.*

**Spin lock**: *a lock that uses busy waiting.*

:::warn Busy waiting is not the same as blocking
A busy-waiting process is running: it holds the CPU and loops. A blocked (sleeping) process is not running at all until another process wakes it. B in the slide 8 figure is "blocked"; with a spin lock, B would be spinning from T2 to T3 instead.
:::

```quiz
[
  {
    "q": "That part of the program where the shared memory is accessed is called the:",
    "options": ["critical region (critical section)", "race condition", "spin lock", "non-critical region"],
    "answer": 0,
    "explain": "Slide 6, word for word. Mutual exclusion is the guarantee that only one process is inside its critical region at a time."
  },
  {
    "type": "match",
    "q": "Match each situation to the condition it breaks.",
    "pairs": [
      ["Two processes are both writing the spooler directory at once", "No two processes may be simultaneously inside their critical regions"],
      ["The scheme works only if process A is always faster than B", "No assumptions may be made about speeds or the number of CPUs"],
      ["A process doing unrelated work in its non-critical region keeps B out", "No process running outside its critical region may block other processes"],
      ["One process loses every time and never gets in", "No process should have to wait forever to enter its critical region"]
    ],
    "explain": "Slide 9's four conditions in order: mutual exclusion, no timing assumptions, non-interference, no starvation."
  },
  {
    "q": "In the slide 8 timeline, B attempts to enter its critical region at T2. When does it enter?",
    "options": ["T3, when A leaves its critical region", "T2, at once", "T4", "T1"],
    "answer": 0,
    "explain": "A is inside from T1 to T3, so B is blocked from T2 to T3 and enters immediately when A leaves. B leaves at T4."
  },
  {
    "q": "Continuously testing a variable until some value appears is called:",
    "options": ["busy waiting", "mutual exclusion", "a race condition", "sleep and wakeup"],
    "answer": 0,
    "explain": "Slide 14. A lock that uses busy waiting is a spin lock."
  },
  {
    "q": "A lock that uses busy waiting is called a spin lock.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 14, word for word."
  },
  {
    "q": "Busy waiting should usually be avoided because:",
    "options": ["it wastes CPU time", "it breaks mutual exclusion", "it needs two or more CPUs", "it can only be used in Java"],
    "answer": 0,
    "explain": "The waiting process holds the CPU and loops. Slide 14 allows it only when the wait is expected to be short."
  },
  {
    "q": "\"No process should have to wait forever to enter its critical region\" is about avoiding:",
    "options": ["starvation", "race conditions on the shared variable", "hardware timing assumptions", "busy waiting"],
    "answer": 0,
    "explain": "Slide 13: *Avoidance of Starvation: Every process should eventually get a chance to execute in its critical region, ensuring fairness.*"
  },
  {
    "q": "The program with the lock prints the same total on every run.",
    "type": "tf",
    "answer": true,
    "explain": "Each `counter++` runs alone between lock and unlock, so no increment is lost: always 2 000 000."
  }
]
```
