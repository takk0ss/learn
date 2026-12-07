---
title: "Past Part 2: the eight written questions, worked"
minutes: 40
---

The previous final's Part 2, word for word, in the exam's order. There is no answer key, so every number below is worked from the slides and checked by the animation that follows it. Each animation runs the exam's own numbers. Work each question on paper first, enter your answers, and only then open the explanation or press play.

## Question 1: hole selection with four algorithms

> Consider a swapping system in which memory consists of the following hole sizes in memory order: 10 MB, 4 MB, 20 MB, 18 MB, 7 MB, 8 MB, 11 MB, and 15 MB. Which hole (in MB) is taken for successive segment requests of 9 MB, 12 MB, and 10 MB?
> First Fit, Best Fit, Worst Fit, Next Fit, each with a box for 9 MB, 12 MB and 10 MB (e.g. 50).

"Successive" means each request shrinks the hole it takes, and the next request sees the smaller hole. Answer with the hole's original size.

```quiz
[
  {
    "type": "fill",
    "q": "Question 1. Enter the hole (original size, MB) taken by each request: 9 MB, 12 MB, 10 MB.",
    "code": "First Fit: ___ ___ ___\nBest Fit:  ___ ___ ___\nWorst Fit: ___ ___ ___\nNext Fit:  ___ ___ ___",
    "answer": ["10", "20", "18", "10", "15", "11", "20", "18", "15", "10", "20", "18"],
    "explain": "First fit: 9 → 10 (leaves 1); 12 → 20 (leaves 8); 10 → 18. Best fit: 9 → 10 (exact); 12 → 15 (smallest ≥ 12); 10 → 11. Worst fit: 9 → 20 (leaves 11); 12 → 18 (leaves 6); 10 → 15 (the largest now: 15 beats 11, 11 and 10). Next fit: 9 → 10, pointer stays there; 12: the 1 and the 4 are too small, so 20 (leaves 8); 10: the 8 is too small, so 18."
  }
]
```

```widget
fit-play
{ "predict": true, "data": {
  "name": "past final Q1",
  "intro": "Past final, Part 2 Q1: holes 10, 4, 20, 18, 7, 8, 11 and 15 MB; successive requests of 9, 12 and 10 MB.",
  "unit": "MB", "holes": [10, 4, 20, 18, 7, 8, 11, 15], "requests": [9, 12, 10]
} }
```

:::warn Next fit equals first fit here, but not always
In this question next fit gives the same holes as first fit, because each search happens to start where the next fit is. In the practice final the third request differs (first fit 18, next fit 9). Always restart from the hole you last used.
:::

## Question 2: an 8 KB page table

> Using the following page table, calculate

![Virtual address space 0K-128K in 8K pages; frames 2, 1, 6, 0, 4, 3 for the first six pages, 5 at 72K-80K, 7 at 88K-96K, X elsewhere; physical memory 0K-64K (past final, Part 2 Q2)](courses/comp4736-final/figures/p2q2-page-table.png)

> The page size in KB · The page frame size in KB · Memory size in KB · Total available virtual address space in KB · The number of bits used for virtual address · The number of bits used for physical address · the physical address corresponding to each of the following virtual addresses in decimal: 57544 (0xE0C8), 32868 (0x8064), 90227 (0x16073) (e.g. 12345 or PF)

```quiz
[
  {
    "type": "fill",
    "q": "Question 2, the sizes. Enter numbers only.",
    "code": "Page size (KB): ___\nPage frame size (KB): ___\nMemory size (KB): ___\nVirtual address space (KB): ___\nVirtual address bits: ___\nPhysical address bits: ___",
    "answer": ["8", "8", "64", "128", "17", "16"],
    "explain": "Each row spans 8K (e.g. 128K − 120K), and frames are the same size as pages. Physical memory runs 0K-64K; virtual 0K-128K. $128\\text{K} = 2^7 \\times 2^{10} = 2^{17}$, so 17 bits; $64\\text{K} = 2^{16}$, so 16 bits."
  },
  {
    "type": "text",
    "q": "Question 2. 57544 (0xE0C8) → ?",
    "answer": ["PF", "page fault"],
    "explain": "$\\lfloor 57544 / 8192 \\rfloor = 7$: page 7 is 56K-64K, marked X. Page fault."
  },
  {
    "type": "numeric",
    "q": "Question 2. 32868 (0x8064) → ?",
    "answer": 32868,
    "tolerance": 0,
    "explain": "Page 4 (32K-40K) → frame 4 (32K-40K): offset $32868 - 32768 = 100$, physical $4 \\times 8192 + 100 = 32868$. The same address, because page 4 sits in frame 4."
  },
  {
    "type": "numeric",
    "q": "Question 2. 90227 (0x16073) → ?",
    "answer": 57459,
    "tolerance": 0,
    "explain": "Page $\\lfloor 90227/8192 \\rfloor = 11$ (88K-96K) → frame 7 (56K-64K). Offset $\\underbrace{90227}_{\\text{address}} - \\underbrace{90112}_{11 \\times 8192} = 115$. Physical $\\underbrace{57344}_{7 \\times 8192} + 115 = 57459$."
  }
]
```

```widget
translate-play
{ "predict": true, "data": {
  "name": "past final Q2",
  "intro": "Past final, Part 2 Q2: 8 KB pages, 128 KB virtual (16 pages), 64 KB physical (8 frames). Translate 57544, 32868 and 90227.",
  "pageSize": 8192, "frames": 8, "table": [2, 1, 6, 0, 4, 3, null, null, null, 5, null, 7, null, null, null, null], "addrs": [57544, 32868, 90227]
} }
```

## Question 3: a two-level page table with 8-byte frames

> The physical address for each of the specified scenarios:

![Top-level table 0-3; second-level tables: 0 = x, x, 1, 6; 1 = 5, 7, x, x; 2 = 2, x, x, 0; 3 = x, 3, x, 4 (index 0 first); physical memory frames 0-7 of 8 bytes, 0-8 to 56-64 (past final, Part 2 Q3)](courses/comp4736-final/figures/p2q3-two-level.png)

> The page size in bytes · The page frame size in bytes · The memory size in bytes · The virtual address space size in bytes · The physical address for each of the specified scenarios (all numbers should be written in decimal format e.g. 3 or 123): Top level page (index), Second page tables (index), Memory, for address 125 (0x7D), 45 (0x2D), 55 (0x37).

The figure lists each second-level table from index 3 at the top down to index 0. Read the frames 0-8, 8-16 and so on: frames are **8** bytes, so the offset is 3 bits and an address is $2 + 2 + 3 = 7$ bits.

```quiz
[
  {
    "type": "fill",
    "q": "Question 3, the sizes (bytes).",
    "code": "Page size: ___\nPage frame size: ___\nMemory size: ___\nVirtual address space: ___",
    "answer": ["8", "8", "64", "128"],
    "explain": "Frames are 0-8, 8-16, …, 56-64: 8 bytes each and 64 bytes in all. Virtual: 4 top entries × 4 second-level entries × 8 bytes = 128 bytes."
  },
  {
    "type": "fill",
    "q": "Question 3. For each address enter top index, second index and memory address (write PF for a page fault).",
    "code": "125 (0x7D): ___ ___ ___\n45 (0x2D):  ___ ___ ___\n55 (0x37):  ___ ___ ___",
    "answer": ["3", "3", "37", "1", "1", "61", "1", "2", "PF"],
    "explain": "125 = 11 11 101: table 3, index 3 → frame 4, $4 \\times 8 + 5 = 37$. 45 = 01 01 101: table 1, index 1 → frame 7, $7 \\times 8 + 5 = 61$. 55 = 01 10 111: table 1, index 2 is x: page fault."
  }
]
```

```widget
translate-play
{ "predict": true, "data": {
  "name": "past final Q3",
  "mode": "two-level",
  "intro": "Past final, Part 2 Q3: 2 + 2 + 3 bits (8-byte pages). Tables: 0 = x, x, 1, 6; 1 = 5, 7, x, x; 2 = 2, x, x, 0; 3 = x, 3, x, 4. Translate 125, 45 and 55.",
  "bits": [2, 2, 3], "tables": [[null, null, 1, 6], [5, 7, null, null], [2, null, null, 0], [null, 3, null, 4]], "addrs": [125, 45, 55]
} }
```

## Question 4: a resource trajectory where both take the plotter first

> Analyze the following resource trajectory problem: Is it safe for process B to enter Box 1? (Yes/No) Provide a detailed explanation to support your answer.

![Trajectory with A's plotter I1-I3 and printer I2-I4, B's plotter I5-I7 and printer I6-I8; the path p, q, r, s, t; boxes 1-4 between I1 and I3 (past final, Part 2 Q4)](courses/comp4736-final/figures/p2q4-trajectory.png)

Read the axis labels, not the slide from memory: in this figure **A** uses the plotter from I1 to I3 and the printer from I2 to I4. That is not slide 66, where A takes the printer first.

```quiz
[
  {
    "type": "free",
    "q": "Question 4. Is it safe for process B to enter Box 1? (Yes/No) Provide a detailed explanation to support your answer.",
    "model": "No. At t, A is past I1, so A holds the plotter (A uses it from I1 to I3). Moving up into box 1 (I1-I2 × I5-I6) means B passes I5 and requests the plotter. Inside box 1 both processes would hold the plotter, which mutual exclusion forbids, so box 1 is part of the plotter's forbidden region (I1-I3 × I5-I7). The OS must not grant B the plotter: B blocks, A runs right past I3 and releases the plotter, then B can go. Because both processes request the plotter before the printer, no circular wait can form, so no deadlock is possible on this graph.",
    "points": ["No", "A holds the plotter at t (past I1)", "Box 1 needs both to hold the plotter: forbidden by mutual exclusion", "B waits until A releases the plotter at I3"],
    "rows": 6,
    "explain": "Slides 66-71. On slide 66's version (A: printer first) the same box is enterable but unsafe, since it leads to deadlock. The answer is No either way; give the reason that matches the labels in front of you."
  }
]
```

```widget
trajectory-play
{ "preset": "both take the plotter first", "predict": true }
```

## Question 5: a resource-allocation graph to E, R and C

![R1 (3 units), R2 (1 unit), R3 (3 units); P1, P2, P3 with labelled arcs (past final, Part 2 Q5)](courses/comp4736-final/figures/p2q5-rag.png)

> Consider the following resource allocation graph and obtain : E Matrix (E11 e.g. 4, E12, E13) · R Matrix (P1 : R11 … P3 : R33) · C Matrix (P1 : C11 … P3 : C33) · Is deadlock possible(Y/N)? What is the sequence of process execution that results in a deadlock-free state? (e.g N,P1P2P3 · e.g Y,N/A)

Read every arc by its arrowhead. Arcs from a resource **to** a process are allocations (C); arcs from a process **to** a resource are requests (R).

- Allocations: R1 → P1, R1 → P2, R1 → P3 (one unit each); R3 → P2 (1), R3 → P3 (2).
- Requests: P1 → R1 (1), P2 → R2 (1), P3 → R3 (1).

```quiz
[
  {
    "type": "fill",
    "q": "Question 5. Enter E, then each process's R row and C row (R1 R2 R3).",
    "code": "E:  ___ ___ ___\nR, P1: ___ ___ ___\nR, P2: ___ ___ ___\nR, P3: ___ ___ ___\nC, P1: ___ ___ ___\nC, P2: ___ ___ ___\nC, P3: ___ ___ ___",
    "answer": ["3", "1", "3", "1", "0", "0", "0", "1", "0", "0", "0", "1", "1", "0", "0", "1", "0", "1", "1", "0", "2"],
    "explain": "E counts the dots: R1 has 3, R2 has 1, R3 has 3. R: P1 wants 1 R1, P2 wants 1 R2, P3 wants 1 R3. C: P1 holds 1 R1; P2 holds 1 R1 and 1 R3; P3 holds 1 R1 and 2 R3."
  },
  {
    "type": "text",
    "q": "Question 5. Is deadlock possible(Y/N)? What is the sequence of process execution that results in a deadlock-free state? (format N,P1P2P3)",
    "answer": ["N,P2P1P3", "N, P2P1P3", "N,P2P3P1", "N, P2P3P1"],
    "explain": "A = E − column sums of C = (3 − 3, 1 − 0, 3 − 3) = (0, 1, 0). Only P2's request (0, 1, 0) fits: P2 runs and returns (1, 0, 1), so A = (1, 1, 1). Now P1 (1, 0, 0) and P3 (0, 0, 1) both fit. Scanning from the top gives P2, P1, P3; P2, P3, P1 is also deadlock-free."
  }
]
```

```widget
safety-play
{ "predict": true, "data": {
  "name": "past final Q5",
  "mode": "detect",
  "source": "Past final, Part 2 Q5: E = (3, 1, 3), read from the graph",
  "procs": ["P1", "P2", "P3"], "res": ["R1", "R2", "R3"], "E": [3, 1, 3],
  "C": [[1, 0, 0], [1, 0, 1], [1, 0, 2]], "R": [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
} }
```

## Questions 6 to 8: synchronization and signals, in words

```quiz
[
  {
    "type": "free",
    "q": "Question 6. What happens if a thread signals a condition variable when no threads are waiting?",
    "model": "The signal is lost. Condition variables have no memory: unlike a semaphore's up, which increments the count and is remembered, a signal with nobody waiting does nothing. A thread that waits afterwards blocks until the next signal.",
    "points": ["The signal is lost", "Condition variables have no memory", "Contrast: a semaphore's up is remembered"],
    "rows": 4,
    "explain": "Parts 6-7, condition variables. See [mutexes and condition variables](#/comp4736-p6/mutexes-and-condition-variables)."
  },
  {
    "type": "free",
    "q": "Question 7. What are the three ways a raised signal can be handled? Explain one of them.",
    "model": "A raised signal can be handled by a user handler, ignored (SIG_IGN), or handled by the default action (SIG_DFL). For example, signal(SIGINT, handler) installs a function that runs with the signal number when Ctrl+C is pressed, instead of the process ending. (Ignored: Ctrl+C has no effect. Default: SIGINT terminates the process.)",
    "points": ["Handled by a user handler", "Ignored, SIG_IGN", "Default action, SIG_DFL", "One explained correctly"],
    "rows": 5,
    "explain": "Part 8, slides 49-52. See [signals](#/comp4736-p8/signals)."
  },
  {
    "type": "free",
    "q": "Question 8. What are the two atomic operations used with semaphores, and what do they do?",
    "model": "down (P, wait): if the value is greater than 0, decrement it and continue; if it is 0, the caller sleeps on the semaphore. up (V, signal/post): increment the value; if processes are sleeping on the semaphore, one of them is woken to complete its down. Each operation is one indivisible action. In POSIX they are sem_wait and sem_post.",
    "points": ["down / P: decrement, or sleep at 0", "up / V: increment, wake a sleeper", "Both atomic (indivisible)"],
    "rows": 5,
    "explain": "Parts 6-7, semaphores. See [semaphores](#/comp4736-p6/semaphores)."
  }
]
```
