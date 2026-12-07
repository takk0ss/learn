---
title: "Translation lookaside buffers"
minutes: 18
---

Paging has two costs. Slide 73 names them:

1. *"The mapping from virtual address to physical address must be fast."* Every instruction may reference memory, and the table lookup is itself a memory reference.
2. *"If the virtual address space is large, the page table will be large."* Lessons 13 and 14 deal with this one.

The TLB solves the first.

## Programs reuse a few pages, so a few entries do most of the work (slide 74)

*"Most programs tend to make a large number of references to a small number of pages. Thus only a small fraction of the page table entries are heavily read; the rest are barely used at all."* For example, a loop that sums an array touches one code page and a handful of data pages thousands of times.

## A TLB caches translations inside the MMU (slides 75 to 77)

*"Computers are equipped with a small hardware device for mapping virtual addresses to physical addresses without going through the page table. The device, called a **TLB (Translation Lookaside Buffer)** or sometimes an **associative memory**."* *"It is usually inside the MMU and consists of a small number of entries, eight in this example, but rarely more than 256."*

Each entry holds (slide 76):

- the **virtual page number**;
- a **modification bit**: is the page modified?
- a **protection code**: read/write/execute permissions;
- a **validation bit**: is the entry in use?
- and the **page frame** it maps to.

![Eight valid entries: page 140 → 31, 20 → 38, 130 → 29, 129 → 62, 19 → 50, 21 → 45, 860 → 14, 861 → 75 (slide 77, Fig. 3-12)](courses/comp4736-p10/figures/tlb-table.png)

Pages 19 to 21 are R X and never modified, so they are code. Pages 129 and 130 are RW, so they are data. Pages 140, 860 and 861 are RW too, and Tanenbaum reads them as stack.

## A hit skips the page table; a miss falls back to it (slide 78)

![The MMU holds the page table and the TLB; the virtual address goes to the TLB first (slide 78)](courses/comp4736-p10/figures/tlb-flow.png)

- *"Valid match: the page frame is taken directly from the TLB."*
- *"When the virtual page number is not in the TLB, the MMU detects the miss and does an ordinary page table lookup."* The new translation then replaces an entry in the TLB, so the next reference to that page hits.

:::warn Past-final items
"If a page number is not found in the TLB, then it is known as a ___": a **TLB miss**. "What is the primary purpose of the TLB?" To cache **recently accessed virtual-to-physical address mappings**.
:::

## A soft miss needs no disk; a hard miss does (slides 79 and 80)

- **Soft miss**: *"The page referenced is not in the TLB, but is in memory. Updating the TLB is all that's required in this case; no disk or SSD I/O is necessary."*
- **Hard miss**: *"The page is neither in memory nor in the TLB, necessitating a disk or SSD access to load the page into memory."*

So a hard miss is a TLB miss and a page fault at once, and it waits for the disk. A soft miss costs one extra page table read. *"Since TLB entries are limited and crucial for performance, using large pages wherever possible is beneficial."* One 2 MB page needs one TLB entry, where 512 pages of 4 KB would need 512.

Step through six references with a four-entry TLB that replaces its oldest entry:

```widget
tlb-play
{ "preset": "a four-entry TLB", "predict": true }
```

## Some RISC machines manage the TLB in software (slide 81)

*"On some RISC machines like SPARC, MIPS, and the now-defunct HP PA, page management is handled by software rather than the MMU."* A miss raises a TLB fault, and the OS *"must locate the page, update the TLB by removing an old entry and adding a new one, and then restart the instruction."* *"This process must be efficient, as TLB misses are more common than page faults."*

## Practice with new numbers

A three-entry TLB holds pages 4 (frame 2), 8 (frame 6) and 1 (frame 0), oldest first. In memory: pages 1, 4, 6, 8 and 12 (frame 3). Page 10 is on disk; if it is needed, it goes to frame 7. References: 8, 12, 4, 10, 1, 12.

```widget
tlb-play
{ "predict": true, "data": {
  "name": "three-entry TLB",
  "intro": "A 3-entry TLB holds pages 4, 8 and 1 (oldest first). Pages 1, 4, 6, 8 and 12 are in memory; page 10 is on disk. References: 8, 12, 4, 10, 1, 12.",
  "size": 3, "tlb": [[4, 2], [8, 6], [1, 0]], "table": { "1": 0, "4": 2, "6": 5, "8": 6, "10": null, "12": 3 }, "free": [7], "refs": [8, 12, 4, 10, 1, 12]
} }
```

```quiz
[
  {
    "type": "fill",
    "q": "Classify each reference: hit, soft or hard.",
    "code": "8: ___   12: ___   4: ___   10: ___   1: ___   12: ___",
    "answer": ["hit", "soft", "soft", "hard", "soft", "soft"],
    "explain": "12 evicts 4; 4 evicts 8; 10 is on disk and evicts 1; 1 evicts 12; 12 evicts 4 again. Only the first reference hits."
  },
  {
    "q": "Why does the last reference, page 12, miss although 12 was loaded two references earlier?",
    "options": ["three later loads pushed it out of the three-entry TLB", "it was swapped to disk", "its present bit is 0", "the TLB is flushed on every miss"],
    "answer": 0,
    "explain": "After 12 came 4, 10 and 1: three new entries, and 12 was the oldest."
  }
]
```

```quiz
[
  {
    "q": "What is the primary purpose of the TLB?",
    "options": ["to cache recently accessed virtual-to-physical address mappings", "to cache disk blocks", "to cache instructions", "to cache files"],
    "answer": 0,
    "explain": "Slide 75. A past-final item."
  },
  {
    "q": "If a page number is not found in the TLB, it is known as a:",
    "options": ["TLB miss", "TLB hit", "buffer miss", "page fault"],
    "answer": 0,
    "explain": "Slide 78. A past-final item."
  },
  {
    "q": "What is the primary performance difference between soft and hard TLB misses?",
    "options": ["hard misses may need disk I/O, soft misses do not", "soft misses are slower than hard misses", "soft misses need TLB replacement, hard misses do not", "there is none"],
    "answer": 0,
    "explain": "Slides 79-80. A past-final item."
  },
  {
    "q": "A TLB is also called:",
    "options": ["an associative memory", "a page frame", "an inverted table", "a resident set"],
    "answer": 0,
    "explain": "Slide 75."
  },
  {
    "q": "How many entries does a TLB rarely exceed, according to slide 75?",
    "type": "numeric",
    "answer": 256,
    "tolerance": 0,
    "explain": "\"A small number of entries, eight in this example, but rarely more than 256.\""
  },
  {
    "q": "Why must software TLB handling be efficient?",
    "options": ["TLB misses are more common than page faults", "page faults are more common than TLB misses", "the TLB is on disk", "RISC machines have no page table"],
    "answer": 0,
    "explain": "Slide 81."
  }
]
```
