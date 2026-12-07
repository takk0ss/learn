---
title: Strict alternation
minutes: 13
---

Strict alternation fixes the lock variable's race by taking turns. It never lets two processes in at once, but a slow process can keep a fast one out while doing nothing shared.

## A shared turn variable decides who may enter (slide 20)

One integer, `turn`, starts at 0 and says whose turn it is to enter the critical region. For example, two roommates who share one bathroom on a strict rota: whoever's name is on the board goes next, and nobody else.

```cpp pin strict_alternation.c
/* (a) Process 0 */
while (TRUE) {
    while (turn != 0)      /* loop */ ;
    critical_region();
    turn = 1;
    noncritical_region();
}

/* (b) Process 1 */
while (TRUE) {
    while (turn != 1)      /* loop */ ;
    critical_region();
    turn = 0;
    noncritical_region();
}
```

Process 0 spins on `while (turn != 0)` until `turn` is 0, runs its `critical_region();`, then hands over with `turn = 1;`. Process 1 is the mirror image and hands back with `turn = 0;`. The slide's caption: *be sure to note the semicolons terminating the while statements.* Each inner while has an empty body, so it is a busy-waiting loop.

Mutual exclusion holds. Process 1 can be inside only while `turn` is 1, and process 0 only while it is 0, and `turn` cannot be both. There is also no test-then-set race, because each process writes `turn` only on its way out.

## The demo alternates strictly (slide 22)

![Strict_Alternation.exe: the critical regions of Process 1 and Process 2 take turns (slide 22)](courses/comp4736-p6/figures/strict-alternation-run.png)

The instructor's run numbers its processes 1 and 2. Their critical regions strictly alternate: Process 1, Process 2, Process 1, Process 2. Neither process ever gets two critical regions in a row.

## A slow process outside blocks a fast one (slide 21)

The problem appears when one process's non-critical region is much slower than the other's: process 0's takes longer than process 1's.

1. Process 0 leaves its critical region, sets `turn` to 1, and enters its non-critical region.
2. Process 1 enters its critical region, leaves it, and sets `turn` to 0.
3. Process 1 enters its non-critical region, quickly finishes its job, and goes back to the while loop.
4. Since `turn` is 0, process 1 has to wait for process 0 to finish its non-critical region before it can enter its critical region.

Process 0 is nowhere near the shared data, yet process 1 cannot enter. **This violates the third condition: no process running outside its critical region may block other processes.**

For example, the bathroom rota says it is your roommate's turn, but they are out at work all day. The bathroom is empty and you still may not use it.

### Process 1 spins while process 0 is outside

The last step is the violation: one chip says non-critical region, the other busy waiting.

```widget
sync-trace-play
{ "preset": "strict alternation", "predict": true }
```

:::warn Strict alternation does provide mutual exclusion
It is not rejected for letting two processes in. It is rejected for condition 3, and it also busy waits. An exam option that says "two processes can be in their critical regions at once" describes the lock variable, not strict alternation.
:::

## Follow turn through a new run

Use the slide 20 code. `turn` starts at 1 this time.

```quiz
[
  {
    "q": "turn starts at 1. Both processes reach their inner while loop. Which one enters its critical region first?",
    "options": ["Process 1", "Process 0", "Both at once", "Neither"],
    "answer": 0,
    "explain": "Process 1 waits while turn != 1, and turn is 1, so it passes. Process 0 waits while turn != 0, so it spins."
  },
  {
    "q": "Process 1 finishes its critical region. What is turn now?",
    "type": "numeric",
    "answer": 0,
    "tolerance": 0,
    "explain": "On the way out, process 1 runs turn = 0, handing the turn to process 0."
  },
  {
    "q": "Process 1 wants to enter twice in a row, while process 0 is in a long non-critical region and does not want to enter. Can process 1 go back in?",
    "type": "tf",
    "answer": false,
    "explain": "turn is 0 until process 0 completes another critical region and sets turn = 1. Process 1 spins, and condition 3 is broken."
  },
  {
    "q": "Process 0's critical region takes 2 ms and its non-critical region 100 ms. Process 1's critical region takes 2 ms and its non-critical region 10 ms. In steady state, how often can process 1 enter its critical region?",
    "options": ["Once every cycle of process 0, about every 102 ms", "About every 12 ms", "About every 2 ms", "Never"],
    "answer": 0,
    "explain": "Process 1 hands the turn back within 12 ms, so process 0 never waits and its cycle is $\\underbrace{2}_{\\text{P0 critical}} + \\underbrace{100}_{\\text{P0 non-critical}} = 102$ ms. Strict alternation gives process 1 exactly one entry per process 0 cycle: the slow process sets the pace for both."
  }
]
```

```quiz
[
  {
    "q": "In strict alternation, process 0 waits in the loop while (turn != 0). What does it do on leaving its critical region?",
    "options": ["Sets turn = 1", "Sets turn = 0", "Sets lock = 0", "Calls leave_region(0)"],
    "answer": 0,
    "explain": "Slide 20: process 0 runs critical_region(); then turn = 1; then noncritical_region();. Process 1 sets turn = 0."
  },
  {
    "q": "Strict alternation allows two processes to be in their critical regions at the same time.",
    "type": "tf",
    "answer": false,
    "explain": "Each process enters only when turn holds its own number, and turn cannot hold both. Its fault is condition 3, not mutual exclusion."
  },
  {
    "q": "Which condition does strict alternation violate?",
    "options": ["No process running outside its critical region may block other processes", "No two processes may be simultaneously inside their critical regions", "No assumptions may be made about speeds or the number of CPUs", "Mutual exclusion"],
    "answer": 0,
    "explain": "Slide 21: process 1 waits for process 0 to finish its non-critical region. *This violates the third condition.*"
  },
  {
    "q": "Slide 21's problem appears when:",
    "options": ["process 0's non-critical region takes longer than process 1's", "both non-critical regions take the same time", "process 1's critical region is longer", "there are two CPUs"],
    "answer": 0,
    "explain": "The slide's condition: t(P0 non-critical region) > t(P1 non-critical region). The fast process 1 comes back and finds turn = 0."
  },
  {
    "q": "Strict alternation uses busy waiting.",
    "type": "tf",
    "answer": true,
    "explain": "It is in slide 15's list of busy-waiting proposals: the inner while (turn != 0) ; tests turn continuously."
  },
  {
    "q": "In the slide 22 demo, the critical regions of the two processes:",
    "options": ["strictly alternate", "always run Process 1 twice, then Process 2", "overlap", "run in random order"],
    "answer": 0,
    "explain": "Process 1 - Critical_region, Process 2 - Critical_region, Process 1, Process 2: one each, in turn."
  }
]
```
