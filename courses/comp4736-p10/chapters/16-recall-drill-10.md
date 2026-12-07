---
title: "Recall drill: Part 10 (closed book)"
minutes: 25
---

The final allows no notes, so the Part 10 definitions, lists and formulas have to come from memory. Write each answer before you check it. The summary at the end is for a re-read afterwards.

## Definitions

```quiz
[
  {
    "type": "fill",
    "q": "Slide 2: complete the definition.",
    "code": "Memory manager: The part of the operating system that manages the memory ___.",
    "answer": ["hierarchy"],
    "explain": "It tracks which parts are in use, allocates and deallocates."
  },
  {
    "type": "fill",
    "q": "Slide 11: complete the definition.",
    "code": "An address space is the set of ___ that a process can use to address memory.",
    "answer": ["addresses"],
    "explain": "See [base and limit](#/comp4736-p10/base-and-limit)."
  },
  {
    "type": "fill",
    "q": "Slide 12: complete both definitions.",
    "code": "Base register: Loaded with the physical address where its program ___ in memory.\nLimit register: Loaded with the ___ of the program.",
    "answer": ["begins", "length"],
    "explain": "The address is checked against the limit, then the base is added."
  },
  {
    "type": "fill",
    "q": "Slide 17: complete the definition.",
    "code": "Virtual memory allows programs to run even when they are only ___ in main memory.",
    "answer": ["partially"],
    "explain": "Swapping, the other approach, moves whole processes. See [swapping](#/comp4736-p10/swapping)."
  },
  {
    "type": "fill",
    "q": "Slide 45: complete both sentences.",
    "code": "Each process has its own address space, which is broken up into chunks called ___.\nThe corresponding units in the physical memory are called ___.",
    "answer": ["pages", "page frames"],
    "explain": "See [virtual memory](#/comp4736-p10/virtual-memory)."
  },
  {
    "type": "fill",
    "q": "Slide 57: complete the sentence.",
    "code": "On the average, half of the final page will be empty (this wastage is called ___).",
    "answer": ["internal fragmentation"],
    "explain": "See [page size](#/comp4736-p10/page-size)."
  },
  {
    "type": "fill",
    "q": "Slide 62: complete the sentence.",
    "code": "The MMU causes the CPU to trap to the operating system. This trap is called a ___.",
    "answer": ["page fault"],
    "explain": "See [page faults](#/comp4736-p10/page-faults)."
  },
  {
    "type": "fill",
    "q": "Slides 79-80: complete both definitions.",
    "code": "___ miss: The page referenced is not in the TLB, but is in memory.\n___ miss: The page is neither in memory nor in the TLB.",
    "answer": ["Soft", "Hard"],
    "explain": "A soft miss only updates the TLB; a hard miss needs disk or SSD I/O. See [the TLB](#/comp4736-p10/tlb)."
  },
  {
    "type": "text",
    "q": "What does TLB stand for?",
    "answer": ["translation lookaside buffer"],
    "explain": "Slide 75. It is also called an associative memory."
  },
  {
    "type": "text",
    "q": "What were the programmer-made pieces of a too-large program called in the 1960s?",
    "answer": ["overlays", "overlay"],
    "explain": "Slide 37. See [virtual memory](#/comp4736-p10/virtual-memory)."
  }
]
```

## Lists in order

```quiz
[
  {
    "type": "reorder",
    "q": "Put the steps of a base and limit translation in order.",
    "lines": ["The CPU produces a virtual address", "Compare it with the limit register", "If it is not less than the limit, trap", "Otherwise add the base register", "Send the physical address to memory"],
    "explain": "Slide 13."
  },
  {
    "type": "reorder",
    "q": "Put slide 29's allocation algorithms in the slide's order.",
    "lines": ["First fit", "Next fit", "Best fit", "Worst fit", "Quick fit"],
    "explain": "See [allocation algorithms](#/comp4736-p10/allocation-algorithms)."
  },
  {
    "type": "reorder",
    "q": "Put the steps of a paged translation in order.",
    "lines": ["Split the virtual address into page number and offset", "Index the page table with the page number", "Check the present/absent bit", "Replace the page number with the frame number", "Copy the offset unchanged"],
    "explain": "Slides 67-69. See [the MMU and page table entries](#/comp4736-p10/mmu-and-page-table-entries)."
  },
  {
    "type": "reorder",
    "q": "Put these page fault steps in order (slides 63-64).",
    "lines": ["Page fault occurs", "Interrupt handling", "Save state", "Determine faulting page", "Check physical memory", "Swap out page", "Load required page", "Update page table", "Restore process state", "Resume execution"],
    "explain": "See [page faults](#/comp4736-p10/page-faults)."
  },
  {
    "type": "reorder",
    "q": "Put the page table entry fields of Fig. 3-11 in order, left to right.",
    "lines": ["Caching disabled", "Referenced", "Modified", "Protection", "Present/absent", "Page frame number"],
    "explain": "The page frame number is the widest field and sits on the right."
  }
]
```

## Matches

```quiz
[
  {
    "type": "match",
    "q": "Match each allocation algorithm to what it does.",
    "pairs": [
      ["First fit", "Takes the first hole that is big enough"],
      ["Next fit", "Starts searching where the last search left off"],
      ["Best fit", "Takes the smallest hole that is adequate"],
      ["Worst fit", "Takes the largest available hole"],
      ["Quick fit", "Keeps separate lists for common sizes"]
    ],
    "explain": "Slides 30-32."
  },
  {
    "type": "match",
    "q": "Match each page table entry bit to its job.",
    "pairs": [
      ["Present/absent", "0 causes a page fault"],
      ["Protection", "What kinds of access are permitted"],
      ["Modified", "Dirty pages must be written back"],
      ["Referenced", "Set on any read or write"],
      ["Caching disabled", "Turns off caching for the page"]
    ],
    "explain": "Slides 70-72."
  },
  {
    "type": "match",
    "q": "Match each lookup result to what happens.",
    "pairs": [
      ["TLB hit", "The frame comes straight from the TLB"],
      ["Soft miss", "Read the page table and update the TLB"],
      ["Hard miss", "Load the page from disk, then update both"]
    ],
    "explain": "Slides 78-80."
  },
  {
    "type": "match",
    "q": "Match each page table type to what its size depends on.",
    "pairs": [
      ["Single-level", "The virtual address space"],
      ["Inverted", "Physical memory: one entry per frame"],
      ["Multilevel", "Only the second-level tables actually needed"]
    ],
    "explain": "Slides 82-90."
  }
]
```

## Quick calculations

```quiz
[
  {
    "q": "128 MB of memory, 8 KB allocation units. Bitmap size?",
    "options": ["2 KB", "16 KB", "1 KB", "128 KB"],
    "answer": 0,
    "explain": "$2^{27} / 2^{13} = 2^{14}$ units = $2^{14}$ bits = $2^{11}$ bytes."
  },
  {
    "q": "A buddy system with 2 MB gets a 600 KB request. Block size?",
    "options": ["1024 KB", "600 KB", "512 KB", "2048 KB"],
    "answer": 0,
    "explain": "The smallest power of two that holds 600 KB; 424 KB is internal fragmentation."
  },
  {
    "q": "4 KB pages. Virtual address 0x5C3A: page and offset?",
    "options": ["page 5, offset 0xC3A", "page 0x5C, offset 0x3A", "page 0xC3A, offset 5", "page 5, offset 0x3A"],
    "answer": 0,
    "explain": "12 offset bits = three hex digits."
  },
  {
    "q": "s = 64 KB, e = 8 bytes. Optimal page size?",
    "options": ["1 KB", "4 KB", "512 bytes", "2 KB"],
    "answer": 0,
    "explain": "$p = \\sqrt{2 \\times 2^{16} \\times 8} = \\sqrt{2^{20}} = 2^{10}$."
  },
  {
    "q": "32-bit virtual addresses, 16 KB pages. Page table entries?",
    "options": ["$2^{18}$", "$2^{14}$", "$2^{20}$", "$2^{16}$"],
    "answer": 0,
    "explain": "$2^{32} / 2^{14} = 2^{18}$."
  }
]
```

## Part 10 on one page

| Topic | Key facts |
|---|---|
| Memory manager | Tracks used memory, allocates, deallocates |
| No abstraction | Programs see physical memory; real mode: segment × 16 + offset; IBM 360 keys: 4 bits, 16 programs |
| Relocation | P2's JMP 28 lands in P1; static fix adds the load address to every address |
| Base and limit | Compare with the limit, then add the base; costs an addition and a comparison per reference |
| Swapping | Whole processes in and out; creates holes. Virtual memory: run partly in memory |
| Free memory | Bitmap (smaller unit, larger bitmap; slow search for k zeros) or linked list of P/H entries; four merge cases on free |
| Allocation | First, next (resume), best (smallest; tiny holes), worst (largest), quick (lists by size) |
| Buddy | Powers of two; split the smallest fitting block; merge with the free buddy up the chain; internal fragmentation |
| Paging | Pages (virtual) and frames (physical) are the same size; MMU uses the page table; offset copied |
| Translation | page = ⌊v / size⌋, offset = remainder, physical = frame × size + offset; in bits, the frame replaces the top bits |
| Page size | Overhead $se/p + p/2$; optimum $p = \sqrt{2se}$; half a page wasted on average |
| Page fault | Present bit 0 traps to the OS; save, find a frame, write a dirty victim, load, update, restart |
| PTE | Frame number, present/absent, protection, modified (dirty), referenced, caching disabled |
| TLB | Small, in the MMU, at most about 256 entries; hit, soft miss (table), hard miss (disk) |
| Big tables | Entries = $2^{\text{bits}} / \text{page size}$; inverted: one entry per frame, searched by hash; multilevel: PT1, PT2, offset, absent tables not kept |
