---
title: "Large address spaces: inverted page tables"
minutes: 15
---

The second problem from slide 73 was size: *"If the virtual address space is large, the page table will be large."* A single-level table needs one entry for every virtual page, whether or not the page is used.

## Entries = 2^(address bits) ÷ page size (slide 82)

| Virtual address | Page size | Entries |
|---|---|---|
| 32 bits | 4 KB = 2¹² | 2³² / 2¹² = 2²⁰ = 1M |
| 32 bits | 1 MB = 2²⁰ | 2³² / 2²⁰ = 2¹² = 4K |
| 64 bits | 16 MB = 2²⁴ | 2⁶⁴ / 2²⁴ = 2⁴⁰ = 1024G |

For example, 32-bit addresses with 4 KB pages and 4-byte entries need

$$\underbrace{2^{20}}_{\text{entries}} \times \underbrace{4 \text{ B}}_{\text{per entry}} = 4 \text{ MB}$$

of page table for every process. With 64-bit addresses, even 16 MB pages leave 2⁴⁰ entries. Slide 83 gives two ways out: **multilevel page tables** (next lesson) and **inverted page tables**.

## An inverted table has one entry per page frame (slides 83 and 84)

*"Instead of making a very large page table, we can instead use an inverted page table with one entry per page frame."* The PowerPC, UltraSPARC and Itanium use them.

- Each entry holds the **process ID** (*"table shared between all processes"*) and the **virtual page number**.
- The table is indexed by physical page number. To find a page quickly, it is searched through a hash on the virtual page.
- *"All the virtual pages currently in memory that have the same hash value are chained together."*

*"With 64-bit virtual addresses, a 4-KB page size, and 4 GB of RAM, an inverted page table requires only 1,048,576 entries"*:

$$\frac{\underbrace{2^{32}}_{\text{4 GB RAM}}}{\underbrace{2^{12}}_{\text{4 KB}}} = 2^{20} = 1{,}048{,}576$$

The size depends on **physical** memory, not on the virtual address space.

:::warn A past-final trap
"An inverted page table [has] one entry per **page**." That is false: it has one entry per page **frame**.
:::

![Traditional table: an entry for each of the 2⁵² pages, indexed by virtual page. 1 GB of memory has 2¹⁸ frames. Hash table indexed by a hash on the virtual page, chaining (virtual page, frame) pairs (slide 85, Fig. 3-14)](courses/comp4736-p10/figures/inverted-figure.png)

In Fig. 3-14 the traditional table has 2⁶⁴ / 2¹² = 2⁵² entries. The inverted one has 2³⁰ / 2¹² = 2¹⁸, one for each frame of a 1 GB memory.

## A lookup searches for (process, page) (slides 86 and 87)

Because the table belongs to no single process, each entry must say whose page it is. *"It's possible for two processes to use the same physical page frame even if their code is different"*, as with shared libraries.

![Looking up (P = 5, PID = B): row PF 8 holds B, 5, so the physical address is (8 | offset) (slide 87)](courses/comp4736-p10/figures/inverted-lookup.png)

Slide 87 looks up virtual page 5 of process B. Frame 8's row holds (B, 5), so the physical address is **8 | offset**. The answer is the row number. Process A's page 5 has no row, so it is a page fault.

```widget
translate-play
{ "preset": "slide 87: inverted table", "predict": true }
```

## Page table or inverted page table (slide 88)

![Summary table comparing the two (slide 88)](courses/comp4736-p10/figures/inverted-summary.png)

| Aspect | Page table | Inverted page table |
|---|---|---|
| Memory overhead | Higher: each process has its own | Lower: one global table |
| Lookup | Direct mapping, usually faster | Requires searching, can be slower |
| Isolation | Good isolation between processes | Shared table; lookups need the process ID |
| Complexity | More complex: many tables | Less complex table management |
| Scalability | Can become large with many processes | Better with many processes, slower with large tables |

## Practice with new numbers

8 frames. Rows: frame 0 (C, 7), 2 (D, 2), 3 (C, 4), 5 (D, 7), 7 (C, 2); frames 1, 4 and 6 are free.

```widget
translate-play
{ "predict": true, "data": {
  "name": "processes C and D",
  "mode": "inverted",
  "intro": "8 frames, rows (process, page): 0 (C, 7), 2 (D, 2), 3 (C, 4), 5 (D, 7), 7 (C, 2). Look up (D, 7), (C, 2) and (D, 4).",
  "rows": [["C", 7], null, ["D", 2], ["C", 4], null, ["D", 7], null, ["C", 2]],
  "lookups": [["D", 7], ["C", 2], ["D", 4]]
} }
```

```quiz
[
  {
    "type": "fill",
    "q": "Which frame holds each page? Write \"fault\" if none.",
    "code": "(D, 7) → ___   (C, 2) → ___   (D, 4) → ___",
    "answer": ["5", "7", "fault"],
    "explain": "Both the process and the page must match: (C, 7) in frame 0 is not (D, 7)."
  },
  {
    "q": "64-bit virtual addresses, 8 KB pages, 16 GB of RAM. How many entries does an inverted table need?",
    "options": ["2^21", "2^51", "2^34", "2^13"],
    "answer": 0,
    "explain": "$\\underbrace{2^{34}}_{\\text{16 GB}} / \\underbrace{2^{13}}_{\\text{8 KB}} = 2^{21}$. A traditional table would need $2^{64}/2^{13} = 2^{51}$."
  }
]
```

```quiz
[
  {
    "q": "Instead of making a very large page table, we can use an inverted page table with one entry per page.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 83: one entry per page frame. A past-final item."
  },
  {
    "q": "How does an inverted page table improve over traditional per-process page tables?",
    "options": ["by reducing the size of the page table for systems with large virtual address spaces", "by speeding up every translation", "by eliminating the TLB", "by allowing more processes than frames"],
    "answer": 0,
    "explain": "Its size follows physical memory. A past-final item."
  },
  {
    "q": "An inverted page table entry contains:",
    "options": ["a process ID and a virtual page number", "a frame number and a present bit", "a base and a limit", "a pointer to a second-level table"],
    "answer": 0,
    "explain": "Slide 84."
  },
  {
    "q": "64-bit addresses, 4 KB pages, 4 GB RAM. Inverted table entries:",
    "type": "numeric",
    "answer": 1048576,
    "tolerance": 0,
    "explain": "Slide 84: $2^{32}/2^{12} = 2^{20}$."
  },
  {
    "q": "Compared with a page table, lookups in an inverted page table are:",
    "options": ["slower: they require searching", "faster: direct mapping", "identical", "impossible without a TLB"],
    "answer": 0,
    "explain": "Slide 88."
  },
  {
    "q": "32-bit virtual addresses with 1 MB pages need how many page table entries?",
    "options": ["4K", "1M", "1K", "4M"],
    "answer": 0,
    "explain": "Slide 82: $2^{32}/2^{20} = 2^{12}$."
  }
]
```
