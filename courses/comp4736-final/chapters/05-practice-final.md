---
title: The practice final and its posted solutions
minutes: 35
---

The instructor's practice final has eight questions, given here word for word with the posted solutions (red in the PDF). All eight are memory or deadlock calculations, the same types as the previous final's Part 2. Work each one on paper before you open its answer. The animations run the practice final's own numbers.

## 1) Page and frame counts

> A machine has 48-bit virtual addresses and 32-bit physical addresses. Pages are 8 KB. 1. Obtain the number of pages and page frames. 2. How many entries are needed for a single-level linear page table?

```quiz
[
  {
    "type": "fill",
    "q": "Question 1. Give each answer as a power of two, e.g. 2^20.",
    "code": "Pages: ___\nPage frames: ___\nSingle-level page table entries: ___",
    "answer": ["2^35", "2^19", "2^35"],
    "explain": "Posted solution: 8 KB = $2^{13}$ B. Pages $2^{48}/2^{13} = 2^{35}$. Frames $2^{32}/2^{13} = 2^{19}$. A single-level table has one entry per virtual page: $2^{35}$."
  }
]
```

## 2) Hole selection

> Consider a swapping system in which memory consists of the following hole sizes in memory order: 10 MB, 4 MB, 20 MB, 18 MB, 7 MB, 9 MB, 12 MB, and 15 MB. Which hole (in MB) is taken for successive segment requests of (a) 12 MB (b) 10 MB (c) 9 MB

```quiz
[
  {
    "type": "fill",
    "q": "Question 2. Holes taken for 12 MB, 10 MB, 9 MB.",
    "code": "first fit: ___ ___ ___\nbest fit:  ___ ___ ___\nworst fit: ___ ___ ___\nnext fit:  ___ ___ ___",
    "answer": ["20", "10", "18", "12", "10", "9", "20", "18", "15", "20", "18", "9"],
    "explain": "Posted solution. First fit: 12 → 20 (leaves 8); 10 → 10; 9 → 18 (the 4, 8 and 7 are too small). Best fit: each request has an exact hole. Worst fit: 20, then 18, then 15. Next fit: 12 → 20, pointer stays; 10: the 8 is too small, so 18 (leaves 8); 9: the 8 and 7 are too small, so 9."
  }
]
```

```widget
fit-play
{ "predict": true, "data": {
  "name": "practice final Q2",
  "intro": "Practice final Q2: holes 10, 4, 20, 18, 7, 9, 12 and 15 MB; successive requests of 12, 10 and 9 MB.",
  "unit": "MB", "holes": [10, 4, 20, 18, 7, 9, 12, 15], "requests": [12, 10, 9]
} }
```

## 3) A 4 KB page table, by direct calculation and by formula

> Using the following page table, a) Obtain the page size. b) Obtain the page frame size c) Using direct calculation and the formula, give the physical address corresponding to each of the following virtual addresses: 1. 20 2. 4100 3. 8300 4. 53448

![Tanenbaum's 64 KB virtual, 32 KB physical page table in 4K rows (practice final, Q3)](courses/comp4736-final/figures/pf-q3-page-table.png)

The posted formula: $Y = x + (a - A)$, where $x$ is the virtual address, $A$ the start of its page, $a$ the start of the frame, and $Y$ the physical address. Equivalently $Y = x + (b - B)$ with the end addresses.

```quiz
[
  {
    "type": "fill",
    "q": "Question 3. Page size and frame size (KB), then the four physical addresses (PF for a page fault).",
    "code": "Page size: ___\nFrame size: ___\n20 → ___\n4100 → ___\n8300 → ___\n53448 → ___",
    "answer": ["4", "4", "8212", "4100", "24684", "PF"],
    "explain": "Posted solution: 64K − 60K = 4K; 32K − 28K = 4K. 20: page 0 → frame 2, $Y = 20 + (8192 - 0) = 8212$. 4100: page 1 → frame 1, $Y = 4100 + (4\\text{K} - 4\\text{K}) = 4100$. 8300: page 2 → frame 6, $Y = 8300 + (24\\text{K} - 8\\text{K}) = 24684$. 53448: page 13 (52K-56K) is X: page fault."
  }
]
```

```widget
translate-play
{ "predict": true, "data": {
  "name": "practice final Q3",
  "intro": "Practice final Q3: 4 KB pages, 16 pages, 8 frames. Translate 20, 4100, 8300 and 53448.",
  "pageSize": 4096, "frames": 8, "table": [2, 1, 6, 0, 4, 3, null, null, null, 5, null, 7, null, null, null, null], "addrs": [20, 4100, 8300, 53448]
} }
```

## 4) The MMU with 16 4-KB pages

> Consider the following MMU with 16 4-KB pages and following virtual addresses. a) 25012(0X61B4) b) 45493(0XB1B5) Obtain a physical address for each case.

![The internal MMU figure with the addresses replaced by question marks (practice final, Q4)](courses/comp4736-final/figures/pf-q4-mmu.png)

```quiz
[
  {
    "type": "fill",
    "q": "Question 4. Physical address in decimal, or PF.",
    "code": "a) 25012 (0X61B4) → ___\nb) 45493 (0XB1B5) → ___",
    "answer": ["PF", "29109"],
    "explain": "Posted solution: total virtual addresses $16 \\times 4 \\times 1024 = 2^{16}$, so 16 bits: 4 page bits and 12 offset bits. a) 0110 000110110100: page 6, present bit 0, page fault. b) 1011 000110110101: page 11 → frame 111, so 111 000110110101 = $\\underbrace{28672}_{7 \\times 4096} + \\underbrace{437}_{\\text{0x1B5}} = 29109$."
  }
]
```

```widget
translate-play
{ "predict": true, "data": {
  "name": "practice final Q4",
  "intro": "Practice final Q4: the 16-bit address splits into 4 page bits and a 12-bit offset. Translate 0x61B4 (25012) and 0xB1B5 (45493).",
  "pageSize": 4096, "frames": 8, "bits": true, "table": [2, 1, 6, 0, 4, 3, null, null, null, 5, null, 7, null, null, null, null], "addrs": [25012, 45493]
} }
```

## 5) A resource-allocation graph to C, R and E

> Consider the following resource allocation graph and obtain C, R , and E matrices.

![R1 (3 units), R2 (2 units), R3 (2 units) and processes P1, P2, P3 with labelled arcs (practice final, Q5)](courses/comp4736-final/figures/pf-q5-rag.png)

```quiz
[
  {
    "type": "fill",
    "q": "Question 5. Rows are P1, P2, P3; columns R1 R2 R3.",
    "code": "C, P1: ___ ___ ___\nC, P2: ___ ___ ___\nC, P3: ___ ___ ___\nR, P1: ___ ___ ___\nR, P2: ___ ___ ___\nR, P3: ___ ___ ___\nE: ___ ___ ___",
    "answer": ["0", "1", "0", "2", "1", "0", "0", "0", "1", "2", "0", "0", "0", "0", "2", "3", "0", "0", "3", "2", "2"],
    "explain": "Posted solution. Allocations (resource → process): R2 → P1 (1); R1 → P2 (2) and R2 → P2 (1); R3 → P3 (1). Requests (process → resource): P1 → R1 (2), P2 → R3 (2), P3 → R1 (3). E counts the dots: (3, 2, 2)."
  }
]
```

The practice final stops at the matrices. The previous final went on to ask whether deadlock is possible, so finish the check: A = (3, 2, 2) − (2, 2, 1) = (1, 0, 1). P1 needs 2 R1, P2 needs 2 R3 and P3 needs 3 R1, and none of those fits, so all three are deadlocked.

```widget
safety-play
{ "predict": true, "data": {
  "name": "practice final Q5",
  "mode": "detect",
  "source": "Practice final Q5: E = (3, 2, 2), read from the graph",
  "procs": ["P1", "P2", "P3"], "res": ["R1", "R2", "R3"], "E": [3, 2, 2],
  "C": [[0, 1, 0], [2, 1, 0], [0, 0, 1]], "R": [[2, 0, 0], [0, 0, 2], [3, 0, 0]]
} }
```

## 6) The overhead at the optimal page size

> Using the provided formula for memory overhead associated with page size; calculate the overhead for the optimal page size.

The posted solution substitutes the optimum into the overhead formula:

$$\text{Overhead} = \frac{se}{p^*} + \frac{p^*}{2}, \qquad p^* = \sqrt{2se}$$

$$\text{Overhead} = \frac{se}{\sqrt{2se}} + \frac{\sqrt{2se}}{2} = \sqrt{2se} = p^*$$

Both terms equal $\sqrt{se/2}$, and two of them make $\sqrt{2se}$. At the optimum the overhead equals the page size. With the slide 59 numbers (s = 1 MB, e = 8 bytes), $p^* = 4$ KB and the overhead is 4096 bytes.

```quiz
[
  {
    "type": "numeric",
    "q": "Question 6 with numbers: s = 4 MB and e = 8 bytes. What is the overhead in bytes at the optimal page size?",
    "answer": 8192,
    "tolerance": 0,
    "explain": "$p^* = \\sqrt{2 \\times 2^{22} \\times 8} = \\sqrt{2^{26}} = 2^{13} = 8192$, and at the optimum the overhead equals $p^*$. Check: $se/p^* = 2^{25}/2^{13} = 4096$ and $p^*/2 = 4096$; the sum is 8192."
  }
]
```

## 7) A two-level page table with 4-byte frames

> Consider the following two-level page table and obtain a) The size of virtual address space and physical memory. b) The page and page frame size. c) The physical address for each of the specified scenarios i. 37 (0X25) ii. 25 (0X19) iii. 62 (0X3E)

![Top-level table 0-3, second-level tables 0 = x, x, 1, 6; 1 = 5, 7, x, x; 2 = x, 2, x, 0; 3 = 3, x, x, 4 (index 0 first), with the posted solution's colouring for 37 (practice final, Q7)](courses/comp4736-final/figures/pf-q7-two-level.png)

```quiz
[
  {
    "type": "fill",
    "q": "Question 7. Sizes in bytes, then top index, second index and memory address (PF for a page fault).",
    "code": "Virtual space: ___  Physical memory: ___  Page size: ___\n37 (0X25): ___ ___ ___\n25 (0X19): ___ ___ ___\n62 (0X3E): ___ ___ ___",
    "answer": ["64", "32", "4", "2", "1", "9", "1", "2", "PF", "3", "3", "18"],
    "explain": "Posted solution: 64 and 32 bytes; 4-byte pages, so 2 + 2 + 2 bits. 37 = 10 01 01: table 2, index 1 → frame 2, base 8 + offset 1 = 9. 25 = 01 10 01: table 1, index 2 is x: page fault. 62 = 11 11 10: table 3, index 3 → frame 4, 16 + 2 = 18."
  }
]
```

```widget
translate-play
{ "predict": true, "data": {
  "name": "practice final Q7",
  "mode": "two-level",
  "intro": "Practice final Q7: 2 + 2 + 2 bits (4-byte pages). Tables: 0 = x, x, 1, 6; 1 = 5, 7, x, x; 2 = x, 2, x, 0; 3 = 3, x, x, 4. Translate 37, 25 and 62.",
  "bits": [2, 2, 2], "tables": [[null, null, 1, 6], [5, 7, null, null], [null, 2, null, 0], [3, null, null, 4]], "addrs": [37, 25, 62]
} }
```

:::warn Same tables, different offset
The previous final reused almost the same second-level tables but with 8-byte frames, so its offset was 3 bits. Read the frame size off the physical memory column before you split an address.
:::

## 8) The buddy system

> A system has 1024 KB of memory, and the smallest block size is 32 KB. The following sequence of operations occurs: Process A requests 200 KB. Process B requests 50 KB. Process A releases its memory. Process C requests 90 KB. Questions: 1. Show the allocation process for each request. 2. Illustrate the memory tree after each operation. 3. Show the coalescing process after Process A releases memory.

```quiz
[
  {
    "type": "free",
    "q": "Question 8. Give the block for each request, the tree after each operation, and what happens when A releases.",
    "model": "A: 200 KB → 256 KB. 1024 splits into two 512s; the first 512 splits into two 256s; A takes the first 256. B: 50 KB → 64 KB. The free 256 splits into two 128s, the first 128 into two 64s; B takes a 64. A releases: its 256 KB buddy is split (it holds B), so nothing coalesces; the 256 is just marked free. C: 90 KB → 128 KB, the existing free 128 KB block; nothing new is split. Final tree: 1024 → [512 → (256 free, 256 → (128 → (64 B, 64 free), 128 C)), 512 free].",
    "points": ["A 256 KB, B 64 KB, C 128 KB", "Splits shown for A and B", "A's release: no coalescing, its buddy is split", "C takes the free 128 KB; final tree correct"],
    "rows": 8,
    "explain": "Posted solution, with one correction. Its last tree draws C in the first 128 KB child and B's pair second; C should take the free 128 KB that was already there (the second child). The allocation, 128 KB with no new split, is the same either way."
  }
]
```

```widget
buddy-play
{ "predict": true, "data": {
  "name": "practice final Q8",
  "intro": "Practice final Q8: 1024 KB, smallest block 32 KB. A asks for 200 KB, B for 50 KB, A releases, C asks for 90 KB.",
  "total": 1024, "unit": "KB", "min": 32,
  "ops": [{ "name": "A", "req": 200 }, { "name": "B", "req": 50 }, { "free": "A" }, { "name": "C", "req": 90 }]
} }
```
