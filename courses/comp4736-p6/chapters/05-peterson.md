---
title: "Peterson's solution"
minutes: 20
---

Peterson's solution is the first correct software answer for two processes. It combines a turn variable with a flag per process, so a process waits only when the other one actually wants in.

## Two procedures wrap the critical region (slide 23)

*Peterson's Solution defines the procedures for entering and leaving the critical region.* Before its critical region, each process calls `enter_region` with its own process number, 0 or 1. *This call will cause it to wait, if need be, until it is safe to enter.* Afterwards it calls `leave_region` *to indicate that it is done and to allow the other process to enter, if it so desires.*

For example, two drivers meet at a one-lane bridge. Each signals that they want to cross, then waves the other one through. If both wave at once, the driver who waved last waits.

## The code (slide 24)

```cpp pin peterson.c
#define FALSE 0
#define TRUE  1
#define N     2                       /* number of processes */

int turn;                             /* whose turn is it? */
int interested[N];                    /* all values initially 0 (FALSE) */

void enter_region(int process)        /* process is 0 or 1 */
{
    int other;                        /* number of the other process */

    other = 1 - process;              /* the opposite of process */
    interested[process] = TRUE;       /* show that you are interested */
    turn = process;                   /* set flag */
    while (turn == process && interested[other] == TRUE) /* null statement */ ;
}

void leave_region(int process)        /* process: who is leaving */
{
    interested[process] = FALSE;      /* indicate departure from critical region */
}
```

Three facts are enough to trace any run:

- `other = 1 - process;` makes process 0's other 1, and process 1's other 0.
- `while (turn == process && interested[other] == TRUE)` waits only while **both** parts are true. If the other process is not interested, the second part is false and the process enters at once.
- `turn = process;` is the tie-breaker. If both are interested, both test `turn == process`, and `turn` holds whichever value was stored last. **The process that sets turn last is the one that waits.**

`leave_region` only clears the leaving process's flag with `interested[process] = FALSE;`. That makes the waiting process's condition false, so it stops spinning.

## Process 0 first, then process 1 (slide 25)

![Slide 25's trace: process 0 enters with interested[1] = FALSE; process 1 arrives, sets turn = 1 and waits while interested[0] = TRUE](courses/comp4736-p6/figures/peterson-trace.png)

The slide traces the case where process 0 calls first, with `interested` = [FALSE, FALSE]:

- Process 0: `other` = 1, `interested[0]` = TRUE, `turn` = 0. It tests `turn == 0`, which is true, and `interested[1] == TRUE`, which is false. The condition is false, so process 0 enters.
- Process 1 arrives while process 0 is inside, so `interested` is now [TRUE, FALSE]. Process 1 sets `other` = 0, `interested[1]` = TRUE and `turn` = 1. It tests `turn == 1`, which is true, and `interested[0] == TRUE`, which is true. Process 1 spins.
- Process 0 leaves: `interested[0]` = FALSE. Process 1's test now fails on the second part, and process 1 enters.

The slide spells `turn` as "trun" in its annotations.

### Step both orders

The first scenario is slide 25. Switch to "Peterson, both at once" for the tie: both processes are interested, and the last store to `turn` decides who waits.

```widget
sync-trace-play
{ "preset": "Peterson, process 0 first", "predict": true }
```

## The demo alternates under contention (slide 26)

![./main: Process 0 and Process 1 take turns in their critical regions (slide 26)](courses/comp4736-p6/figures/peterson-run.png)

Unlike strict alternation, nothing forces the turns. A process whose partner is not interested enters again at once, so condition 3 holds. When both keep wanting in, the tie-breaker makes them take turns.

## A runnable version with atomic variables

```cpp run pin peterson.cpp
// predict: Write the line this prints.
#include <atomic>
#include <iostream>
#include <thread>

std::atomic<int> turn{0};                         // whose turn is it?
std::atomic<bool> interested[2] = {false, false};
int counter = 0;

void enter_region(int process) {
    int other = 1 - process;                      // the opposite of process
    interested[process] = true;                   // show that you are interested
    turn = process;                               // set flag
    while (turn == process && interested[other]) ;   // busy wait
}

void leave_region(int process) {
    interested[process] = false;                  // departure from critical region
}

void worker(int process) {
    for (int i = 0; i < 20000; i++) {
        enter_region(process);
        counter++;                                // critical region
        leave_region(process);
    }
}

int main() {
    std::thread p0(worker, 0);
    std::thread p1(worker, 1);
    p0.join();
    p1.join();
    std::cout << "counter = " << counter << "\n";
}
```

The logic is slide 24's. `counter++` is protected by `enter_region` and `leave_region`, so the total is always 2 × 20 000 = 40 000.

:::warn Plain int variables are not enough on a modern CPU
The slide's version uses plain `int turn` and `int interested[N]`. On a multicore CPU, the compiler and the processor may reorder the two stores in enter_region, or keep a value in a register instead of rereading memory. Then both processes can pass the while test, and a plain-int Peterson program, run many times, eventually prints a wrong total. Declaring the variables `std::atomic` (or using memory barriers in C) forbids that reordering. The algorithm is correct; the hardware must be told not to rearrange it.
:::

## Trace enter_region on new states

Each item gives the state just before a process calls `enter_region`. Trace all four lines of slide 24.

```quiz
[
  {
    "q": "interested = [FALSE, FALSE]. Process 1 calls enter_region(1) and nothing else runs. Does process 1 enter its critical region?",
    "options": ["Yes", "No"],
    "answer": 0,
    "shuffle": false,
    "explain": "other = 0, interested[1] = TRUE, turn = 1. The test `turn == 1 && interested[0] == TRUE` is $\\underbrace{\\text{true}}_{\\text{turn is 1}}$ and $\\underbrace{\\text{false}}_{\\text{process 0 not interested}}$, so the loop ends and process 1 enters."
  },
  {
    "q": "Process 1 is inside its critical region, so interested = [FALSE, TRUE] and turn = 1. Process 0 calls enter_region(0). What happens?",
    "options": ["Process 0 spins until process 1 calls leave_region", "Process 0 enters at once", "Both are in their critical regions", "Process 1 is thrown out"],
    "answer": 0,
    "explain": "other = 1, interested[0] = TRUE, turn = 0. Then turn == 0 is true and interested[1] == TRUE is true, so process 0 waits. leave_region(1) sets interested[1] = FALSE, and the loop ends."
  },
  {
    "q": "Both processes are interested. Process 0 stores turn = 0, then process 1 stores turn = 1. Which process enters first?",
    "options": ["Process 0", "Process 1"],
    "answer": 0,
    "shuffle": false,
    "explain": "turn is 1, the last value stored. Process 0 tests turn == 0: false, so it enters. Process 1 tests turn == 1 && interested[0]: both true, so it waits. The process that sets turn last waits."
  },
  {
    "q": "What is the value of other inside enter_region(0)?",
    "type": "numeric",
    "answer": 1,
    "tolerance": 0,
    "explain": "other = $1 - \\underbrace{0}_{\\text{process}} = 1$."
  },
  {
    "q": "After process 0 calls leave_region(0) and process 1 has not called anything, what is interested?",
    "options": ["[FALSE, FALSE]", "[TRUE, FALSE]", "[FALSE, TRUE]", "[TRUE, TRUE]"],
    "answer": 0,
    "explain": "leave_region(0) sets interested[0] = FALSE. Process 1 never set interested[1], so it is still FALSE."
  }
]
```

```quiz
[
  {
    "q": "Peterson's algorithm is a solution to which problem?",
    "options": ["Mutual exclusion", "Deadlock", "Paging", "Thrashing"],
    "answer": 0,
    "explain": "It is one of slide 15's proposals for mutual exclusion with busy waiting, and one of the two correct ones."
  },
  {
    "q": "Before entering its critical region, each process calls enter_region with:",
    "options": ["its own process number, 0 or 1", "the other process's number", "the value of turn", "TRUE"],
    "answer": 0,
    "explain": "Slide 23: *each process calls enter region with its own process number, 0 or 1, as parameter.*"
  },
  {
    "q": "In enter_region, a process waits while:",
    "options": ["turn == process && interested[other] == TRUE", "turn != process", "interested[process] == TRUE", "turn == other || interested[other] == FALSE"],
    "answer": 0,
    "explain": "Slide 24's while condition. Both parts must be true: it is this process's turn to defer, and the other is interested."
  },
  {
    "q": "If both processes call enter_region at almost the same time, the process that stores into turn last is the one that waits.",
    "type": "tf",
    "answer": true,
    "explain": "turn keeps the last value stored. That process finds turn == process true, and the other is interested, so it spins."
  },
  {
    "q": "What does leave_region(process) do?",
    "options": ["Sets interested[process] = FALSE", "Sets turn = other", "Sets interested[other] = TRUE", "Wakes up the other process"],
    "answer": 0,
    "explain": "Slide 24: `interested[process] = FALSE; /* indicate departure from critical region */`. That makes the other process's while condition false."
  },
  {
    "q": "Peterson's solution is correct but has the defect of requiring busy waiting.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 31: *Both Peterson's solution and the solutions using TSL or XCHG are correct, but both have the defect of requiring busy waiting wasting CPU time.*"
  },
  {
    "q": "Unlike strict alternation, Peterson's solution lets a process enter twice in a row when the other process is not interested.",
    "type": "tf",
    "answer": true,
    "explain": "With interested[other] FALSE, the while condition is false at once. No process outside its critical region blocks another, so condition 3 holds."
  }
]
```
