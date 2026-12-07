---
title: Disabling interrupts and lock variables
minutes: 14
---

The first two attempts at mutual exclusion are the simplest ones, and both fail. One is unsafe to hand to user programs; the other has the same race it was meant to stop.

## Five busy-waiting proposals (slide 15)

The deck tries five ways to achieve mutual exclusion with busy waiting, in this order:

1. Disabling Interrupts
2. Lock Variables
3. Strict Alternation
4. Peterson's Solution
5. The TSL Instruction

Only the last two are correct. Even they still busy wait.

## Disabling interrupts stops the switch (slides 16 and 17)

The idea: *disable all interrupts just after entering its critical region and re-enable them just before leaving it.* It works because *the CPU is only switched from process to process as a result of clock or other interrupts.* With interrupts off, no clock interrupt can arrive, so no other process can run. *Once a process has disabled interrupts, it can examine and update the shared memory without fear that any other process will intervene.* For example, in the spooler race, A could not be interrupted between reading `in` and writing it back.

Slide 17 gives two problems:

- **It is not a good idea to give user processes the power to turn off interrupts.** *What if one of them did it, and never turned them on again? That could be the end of the system.* For example, a program with an infinite loop in its critical region would freeze the whole machine: no clock interrupt, so the OS never gets the CPU back.
- **On a multiprocessor, disabling interrupts affects only the CPU that executed the disable instruction.** *The other ones will continue running and can access the shared memory.* For example, on a four-core laptop, the other three cores keep running processes that can still enter the critical region.

:::tip Disabling interrupts is a kernel tool, not a user one
The kernel itself may disable interrupts for a few instructions while it updates its own lists. It is never a general mutual exclusion method for user processes.
:::

## A lock variable is a software flag (slide 18)

*Software solution: consider having a single, shared variable (lock), initially 0.*

- If `lock` = 0, the process sets `lock` = 1 and enters its critical region.
- If `lock` = 1, the process just waits until it becomes 0.

For example, a "room occupied" sign on a door: turn it over when you go in, turn it back when you leave.

## The test and the set are two steps (slide 19)

Testing `lock` and setting it to 1 are separate instructions, and a clock interrupt can fall between them:

1. Process A reads `lock` = 0, but has no chance to change it from 0 to 1. A clock interrupt occurs.
2. Process B reads `lock` = 0, then sets `lock` = 1 and enters. A clock interrupt occurs.
3. Process A resumes after its test. It already saw 0, so it sets `lock` = 1 and enters too.

**Result: two processes will be in their critical regions at the same time.** It is the spooler race again, moved from `in` to `lock`. The lock variable only moves the race to a different variable.

### The interrupt splits the test from the set

```widget
sync-trace-play
{ "preset": "lock variable", "predict": true }
```

### The lock variable in a real program

The program below guards `counter++;` with a plain shared `lock`, exactly the slide 18 rules.

```cpp run pin lock_variable.cpp
#include <iostream>
#include <thread>

volatile int lock = 0;   // 0 = free, 1 = taken
int counter = 0;

void add_many() {
    for (int i = 0; i < 200000; i++) {
        while (lock != 0) ;   // wait until lock is 0
        lock = 1;             // take it
        counter++;            // critical region
        lock = 0;             // give it back
    }
}

int main() {
    std::thread a(add_many);
    std::thread b(add_many);
    a.join();
    b.join();
    std::cout << "counter = " << counter << " (expected 400000)\n";
}
```

Both threads can leave `while (lock != 0) ;` before either one runs `lock = 1;`, so both are inside at once and increments are lost. On a multicore machine the total comes out well short of 400 000 on most runs. On one CPU it fails only when a clock interrupt lands between those two lines, which can take thousands of runs.

:::warn A run that looks correct proves nothing
A lock variable can pass hundreds of runs in a row and still be wrong. The failure needs a switch between the test and the set, so it is rare, not impossible. Correctness has to come from the code, not from testing it.
:::

## Find the step that breaks each scheme

New situations, judged against the slides' reasons.

```quiz
[
  {
    "q": "A process disables interrupts, enters its critical region, and then loops forever by mistake. What happens on a one-CPU machine?",
    "options": ["The system hangs: no clock interrupt arrives, so the OS never gets the CPU back", "The OS preempts it at the next clock tick", "Another process enters the critical region", "Nothing; interrupts re-enable after one quantum"],
    "answer": 0,
    "explain": "Slide 17: *What if one of them did it, and never turned them on again? That could be the end of the system.* The clock interrupt is the only thing that gives the OS control back."
  },
  {
    "q": "On a 4-CPU machine, a process on CPU 0 disables interrupts and enters its critical region. Can a process on CPU 2 enter the same critical region?",
    "type": "tf",
    "answer": true,
    "explain": "Slide 17: disabling interrupts affects only the CPU that executed the disable instruction. CPU 2 keeps running and can access the shared memory."
  },
  {
    "q": "With a lock variable, at which moment must the switch happen for both processes to end up inside?",
    "options": ["After a process reads lock = 0 and before it sets lock = 1", "After a process sets lock = 1", "After a process sets lock = 0 on the way out", "At any moment; it always fails"],
    "answer": 0,
    "explain": "The test and the set are two steps. A switch between them lets the second process read the same 0."
  },
  {
    "q": "Process X has just set lock = 1 and is inside its critical region when a clock interrupt gives the CPU to Y. Can Y enter?",
    "type": "tf",
    "answer": false,
    "explain": "Y reads lock = 1 and waits. The lock variable fails only when the switch lands between one process's test and its set."
  }
]
```

```quiz
[
  {
    "q": "Which of the five busy-waiting proposals turns off the clock interrupt so the CPU cannot be switched?",
    "options": ["Disabling Interrupts", "Lock Variables", "Strict Alternation", "The TSL Instruction"],
    "answer": 0,
    "explain": "Slide 16: the CPU is only switched from process to process as a result of clock or other interrupts, so turning them off stops the switch."
  },
  {
    "q": "On a multiprocessor, disabling interrupts affects only the CPU that executed the disable instruction.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 17, underlined on the slide. The other CPUs continue running and can access the shared memory."
  },
  {
    "q": "Why is it not a good idea to give user processes the power to turn off interrupts?",
    "options": ["A process that never turns them back on could be the end of the system", "It is slower than a lock variable", "It needs a TSL instruction", "User processes cannot have critical regions"],
    "answer": 0,
    "explain": "Slide 17: *What if one of them did it, and never turned them on again? That could be the end of the system.*"
  },
  {
    "q": "A lock variable is a shared variable, initially:",
    "type": "numeric",
    "answer": 0,
    "tolerance": 0,
    "explain": "Slide 18: lock starts at 0. 0 means free: the process sets it to 1 and enters. 1 means busy: the process waits."
  },
  {
    "q": "What goes wrong with the lock variable on slide 19?",
    "options": ["Two processes will be in their critical regions at the same time", "No process can ever enter", "The process outside its critical region blocks the other", "It wastes no CPU time but is slow"],
    "answer": 0,
    "explain": "A reads lock = 0 and is interrupted before setting it. B reads 0, sets 1 and enters. A resumes, sets 1 and enters too."
  },
  {
    "q": "The lock variable is a correct solution on a machine with only one CPU.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 19's failure uses a clock interrupt, not a second CPU. One CPU makes the failure rarer, not impossible."
  },
  {
    "q": "Which two of the five busy-waiting proposals are correct?",
    "options": ["Peterson's Solution and the TSL Instruction", "Disabling Interrupts and Lock Variables", "Lock Variables and Strict Alternation", "Strict Alternation and Peterson's Solution"],
    "answer": 0,
    "explain": "Slide 31: *Both Peterson's solution and the solutions using TSL or XCHG are correct, but both have the defect of requiring busy waiting.* Strict alternation breaks condition 3."
  }
]
```
