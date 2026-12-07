---
title: "Mock final: Part 10"
minutes: 35
---

This mock covers Part 10 in the final's format. Part 1 is T/F and MCQ, one fact per item. Part 2 is written answers and address arithmetic. The exam is closed book, so answer each item before you open its explanation. The real past-final questions are in the Final module. These are new questions on the same slides, with new numbers.

## Part 1: true/false and multiple choice

```quiz
[
  {
    "q": "The memory manager is the part of the operating system that manages the memory hierarchy.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 2. It tracks which parts are in use, allocates and deallocates."
  },
  {
    "q": "In real address mode, DS = 1A2F and the offset is 30 (hex). The physical address is:",
    "options": ["1A320", "1A2F30", "1A35F", "4A2F"],
    "answer": 0,
    "explain": "Slide 5's rule: append a hex 0 to the segment and add the offset: 1A2F0 + 30 = 1A320. See [no abstraction](#/comp4736-p10/no-abstraction)."
  },
  {
    "q": "If a machine like the IBM 360 used 3-bit protection keys, how many programs could be in memory at once?",
    "options": ["8", "3", "6", "16"],
    "answer": 0,
    "explain": "$2^3 = 8$ distinct keys. The real 360 had 4-bit keys, so 16."
  },
  {
    "q": "The two problems that must be solved to let several programs share memory without interfering are:",
    "options": ["protection and relocation", "swapping and paging", "fragmentation and compaction", "caching and buffering"],
    "answer": 0,
    "explain": "Slide 11."
  },
  {
    "q": "An address space is the set of addresses that a process can use to address memory.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 11, word for word."
  },
  {
    "q": "The base register is loaded with:",
    "options": ["the physical address where the program begins", "the length of the program", "the highest legal virtual address", "the page table's address"],
    "answer": 0,
    "explain": "Slide 12. The limit register holds the length. See [base and limit](#/comp4736-p10/base-and-limit)."
  },
  {
    "q": "The disadvantage of base and limit registers is that every memory reference needs:",
    "options": ["an addition and a comparison", "a disk read", "a TLB lookup", "a page table walk"],
    "answer": 0,
    "explain": "Slide 14."
  },
  {
    "q": "Swapping brings each process in in its entirety, runs it for a while, then puts it back on the disk.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 17. Virtual memory is the other approach: programs run when only partly in memory. See [swapping](#/comp4736-p10/swapping)."
  },
  {
    "q": "Which bitmap needs the most bits for the same memory?",
    "options": ["the one with the smallest allocation unit", "the one with the largest allocation unit", "they are all the same size", "the one with the most processes"],
    "answer": 0,
    "explain": "Slide 21: the smaller the allocation unit, the larger the bitmap. See [bitmaps and lists](#/comp4736-p10/bitmaps-and-lists)."
  },
  {
    "q": "In the linked list, process X terminates between a hole and a hole (H → X → H). After the merge, the list:",
    "options": ["has two fewer entries", "has one fewer entry", "has the same number of entries", "has one more entry"],
    "answer": 0,
    "explain": "Slide 28, case 4: three entries become one hole."
  },
  {
    "q": "Which algorithm searches the entire list and takes the smallest hole that is adequate?",
    "options": ["best fit", "first fit", "next fit", "worst fit"],
    "answer": 0,
    "explain": "Slide 31. See [allocation algorithms](#/comp4736-p10/allocation-algorithms)."
  },
  {
    "q": "Best fit tends to fill memory with tiny, useless holes.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 31. Worst fit was proposed to avoid this."
  },
  {
    "q": "Quick fit:",
    "options": ["maintains separate lists for some of the more common sizes requested", "always takes the largest hole", "starts where the last search stopped", "splits blocks in powers of two"],
    "answer": 0,
    "explain": "Slide 32."
  },
  {
    "q": "In the buddy system, buddies are always the same size and contiguous in memory.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 34: two halves of the same original block. See [the buddy system](#/comp4736-p10/buddy-system)."
  },
  {
    "q": "A buddy system with 1 MB of memory gets a 40 KB request. What size block does it allocate?",
    "options": ["64 KB", "40 KB", "32 KB", "128 KB"],
    "answer": 0,
    "explain": "The smallest power of two that holds 40 KB is 64 KB, which wastes 24 KB to internal fragmentation."
  },
  {
    "q": "Overlays were split out of the program automatically by the operating system.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 38: the programmer split them by hand, which was time consuming, boring and error prone. Virtual memory automated it. See [virtual memory](#/comp4736-p10/virtual-memory)."
  },
  {
    "q": "The chunks a process's address space is broken into are called:",
    "options": ["pages", "page frames", "overlays", "segments"],
    "answer": 0,
    "explain": "Slide 45. The matching units in physical memory are page frames."
  },
  {
    "q": "A page and its page frame are always the same size.",
    "type": "tf",
    "answer": true,
    "explain": "That is why the offset is copied unchanged. See [paging translation](#/comp4736-p10/paging-translation)."
  },
  {
    "q": "A machine has 16-bit virtual addresses and 2 KB pages. How many bits are the page number?",
    "options": ["5", "11", "4", "6"],
    "answer": 0,
    "explain": "2 KB = $2^{11}$, so 11 offset bits and $16 - 11 = 5$ page bits: 32 pages."
  },
  {
    "q": "Large pages give less internal fragmentation than small pages.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 57: on average half of the final page is wasted, so a larger page wastes more. See [page size](#/comp4736-p10/page-size)."
  },
  {
    "q": "When the MMU finds the present/absent bit is 0, the CPU traps to the operating system. This trap is called:",
    "options": ["a page fault", "a TLB miss", "a protection fault", "a segmentation fault"],
    "answer": 0,
    "explain": "Slide 62. See [page faults](#/comp4736-p10/page-faults)."
  },
  {
    "q": "A page whose modified bit is 0 can be abandoned when it is evicted.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 71: it is clean, so the disk copy is still valid. See [the MMU and page table entries](#/comp4736-p10/mmu-and-page-table-entries)."
  },
  {
    "q": "Which page table entry field is set whenever the page is read or written?",
    "options": ["Referenced", "Modified", "Present/absent", "Caching disabled"],
    "answer": 0,
    "explain": "Slide 71. Modified is set only by writes."
  },
  {
    "q": "A TLB usually sits inside the MMU and rarely has more than:",
    "options": ["256 entries", "8 entries", "4096 entries", "one entry per page"],
    "answer": 0,
    "explain": "Slide 75: a small number of entries, eight in the example, but rarely more than 256. See [the TLB](#/comp4736-p10/tlb)."
  },
  {
    "q": "The page is not in the TLB but is in memory. This is:",
    "options": ["a soft miss", "a hard miss", "a TLB hit", "a page fault"],
    "answer": 0,
    "explain": "Slide 79: updating the TLB is all that is required; no disk I/O."
  },
  {
    "q": "The size of an inverted page table depends on:",
    "options": ["the amount of physical memory", "the size of the virtual address space", "the number of processes", "the TLB size"],
    "answer": 0,
    "explain": "Slide 83: one entry per page frame. See [inverted page tables](#/comp4736-p10/inverted-page-tables)."
  },
  {
    "q": "A multilevel page table saves memory because:",
    "options": ["second-level tables that are not needed are not kept", "every page gets a smaller entry", "the offset gets shorter", "it removes the need for a TLB"],
    "answer": 0,
    "explain": "Slide 83. See [multilevel page tables](#/comp4736-p10/multilevel-page-tables)."
  }
]
```

## Part 2: written answers

```quiz
[
  {
    "type": "free",
    "q": "The memory manager has two jobs besides tracking which parts of memory are in use. Name them. Then give the two general approaches to memory overload and say how they differ.",
    "model": "It allocates memory to processes when they need it and deallocates it when they are done. Swapping brings each process in in its entirety, runs it for a while, then puts it back on the disk. Virtual memory lets programs run when they are only partially in main memory. Swapping moves whole processes; virtual memory keeps part of a process in memory.",
    "points": ["Allocate memory to processes", "Deallocate memory when they are done", "Swapping: whole process in and out", "Virtual memory: runs partially in memory"],
    "rows": 5,
    "explain": "Slides 2 and 17."
  },
  {
    "type": "free",
    "q": "A process is loaded with base register 30000 and limit register 9000. Give the physical address for virtual addresses 0, 8500 and 9000, or say what happens.",
    "model": "0: 0 < 9000, so 30000 + 0 = 30000. 8500: 8500 < 9000, so 30000 + 8500 = 38500. 9000: 9000 is not less than the limit 9000, so the hardware traps (a fault); the base is never added.",
    "points": ["0 → 30000", "8500 → 38500", "9000 → fault: the limit check fails first"],
    "rows": 4,
    "explain": "Slide 13: compare with the limit, then add the base."
  },
  {
    "type": "free",
    "q": "Memory has holes of 9, 20, 4, 16, 11, 25 and 6 KB, in that order. Requests of 14 KB, 10 KB and 7 KB arrive in that order. For first fit, next fit, best fit and worst fit, name the hole (by its original size) that each request takes.",
    "model": "First fit: 14 → 20, 10 → 16, 7 → 9. Next fit: 14 → 20 (leaves 6); 10 starts at that hole: 6 and 4 are too small, so 16; 7 starts at the 16 hole (now 6), which is too small, so 11. Best fit: 14 → 16 (leaves 2), 10 → 11 (leaves 1), 7 → 9 (leaves 2). Worst fit: 14 → 25 (leaves 11), 10 → 20 (leaves 10), 7 → 16.",
    "points": ["First fit: 20, 16, 9", "Next fit: 20, 16, 11", "Best fit: 16, 11, 9", "Worst fit: 25, 20, 16"],
    "rows": 6,
    "explain": "Slides 30-31. Step through it in the fit-play widget on [allocation algorithms](#/comp4736-p10/allocation-algorithms)."
  },
  {
    "type": "free",
    "q": "A buddy system manages 512 KB. A requests 70 KB, B requests 20 KB, C requests 130 KB, B is freed, then D requests 50 KB. Give each block size and address, describe the merges when B is freed, and give the total free memory at the end.",
    "model": "A: 128 KB at 0 (512 → 256 + 256 → 128 + 128). B: 32 KB at 128 (the spare 128 splits to 64 + 64, then 32 + 32). C: 256 KB at 256 (the spare 256 is free). B freed: its 32 KB buddy is free, so they merge to 64; that 64's buddy is free, so they merge to 128 at 128; that 128's buddy is A, so merging stops. D: 64 KB at 128 (the 128 splits into 64 + 64). Free at the end: one 64 KB block at 192.",
    "points": ["A 128 KB at 0, B 32 KB at 128", "C 256 KB at 256", "Freeing B merges twice, back to 128 KB", "D 64 KB at 128; 64 KB free"],
    "rows": 7,
    "explain": "Slides 34-36. Internal fragmentation: 58 + 126 + 14 = 198 KB."
  },
  {
    "type": "free",
    "q": "Pages are 8 KB and physical memory is 64 KB. The page table for pages 0-15 is: 0→3, 1→x, 2→0, 3→6, 4→x, 5→1, 6→x, 7→7, 8→2, 9→x, 10→5, 11→x, 12→x, 13→4, 14→x, 15→x (x = not present). Translate the virtual addresses 20000, 45000, 70000 and 100000.",
    "model": "20000: page ⌊20000/8192⌋ = 2, offset 20000 − 16384 = 3616; frame 0, so 0 + 3616 = 3616. 45000: page 5, offset 45000 − 40960 = 4040; frame 1, so 8192 + 4040 = 12232. 70000: page 8, offset 70000 − 65536 = 4464; frame 2, so 16384 + 4464 = 20848. 100000: page 12 (98304-106495), which is x: page fault.",
    "points": ["20000 → 3616", "45000 → 12232", "70000 → 20848", "100000 → page fault"],
    "rows": 6,
    "explain": "Slides 53-56: page = ⌊address / page size⌋, offset = the remainder, physical = frame × page size + offset."
  },
  {
    "type": "free",
    "q": "16-bit virtual addresses, 4 KB pages. Page table: 0→5, 1→x, 2→3, 3→7, 4→x, 5→0, 6→2, 7→x, 8→6, 9→x, 10→x, 11→1, 12→x, 13→4, 14→x, 15→x. Translate 0x2468, 0xB0F0, 0x7777 and 0xD00D by splitting the bits. Give each answer in hex.",
    "model": "4 KB = 2^12, so the top 4 bits (the first hex digit) are the page and the low 12 bits are the offset. 0x2468: page 2 → frame 3: 0x3468. 0xB0F0: page 11 → frame 1: 0x10F0. 0x7777: page 7 is x: page fault. 0xD00D: page 13 → frame 4: 0x400D.",
    "points": ["Page = first hex digit, offset = last three", "0x2468 → 0x3468", "0xB0F0 → 0x10F0", "0x7777 → fault; 0xD00D → 0x400D"],
    "rows": 5,
    "explain": "Slides 68-69: the frame number replaces the page bits and the offset is copied."
  },
  {
    "type": "free",
    "q": "A 6-bit virtual address splits 2 | 2 | 2 into PT1, PT2 and offset. The top-level table points to four second-level tables. Table 0 is [x, 5, x, 2], table 1 is [7, x, x, x], table 2 is not present, and table 3 is [0, x, 6, x]; each entry is a frame number. Translate 19, 58, 39 and 7.",
    "model": "Pages are 2^2 = 4 bytes. 19 = 01 00 11: table 1, row 0 → frame 7; 7 × 4 + 3 = 31. 58 = 11 10 10: table 3, row 2 → frame 6; 6 × 4 + 2 = 26. 39 = 10 01 11: table 2 is not present: page fault. 7 = 00 01 11: table 0, row 1 → frame 5; 5 × 4 + 3 = 23.",
    "points": ["Bits split correctly", "19 → 31", "58 → 26", "39 → fault; 7 → 23"],
    "rows": 6,
    "explain": "Slides 92-97. See [multilevel page tables](#/comp4736-p10/multilevel-page-tables)."
  },
  {
    "type": "free",
    "q": "The average process is 16 MB and each page table entry is 8 bytes. Give the overhead formula, the optimal page size, and the overhead at that page size.",
    "model": "overhead = se/p + p/2. Setting the derivative to zero gives p = √(2se) = √(2 × 2^24 × 8) = √(2^28) = 2^14 = 16 KB. Overhead = 2^27 / 2^14 + 2^14 / 2 = 8192 + 8192 = 16384 bytes.",
    "points": ["overhead = se/p + p/2", "p = √(2se)", "p = 16 KB", "Overhead 16384 bytes"],
    "rows": 5,
    "explain": "Slides 58-59."
  },
  {
    "type": "free",
    "q": "A machine has 39-bit virtual addresses, 4 KB pages, 8-byte page table entries and 32 GB of RAM. How many entries does a single-level page table need, and how large is it? How many entries does an inverted page table need?",
    "model": "Single level: 2^39 / 2^12 = 2^27 entries; 2^27 × 8 bytes = 2^30 bytes = 1 GB per process. Inverted: one entry per frame: 2^35 / 2^12 = 2^23 = 8,388,608 entries, whatever the virtual address size.",
    "points": ["2^27 entries", "1 GB per process", "Inverted: 2^23 entries", "Inverted size depends on physical memory"],
    "rows": 5,
    "explain": "Slides 82-84."
  },
  {
    "type": "free",
    "q": "Name the six page table entry fields in Fig. 3-11 and say what the present/absent bit and the modified bit do.",
    "model": "Page frame number, present/absent, protection, modified, referenced, caching disabled. Present/absent: 1 means the entry is valid and can be used; 0 causes a page fault. Modified: set when the page is written. A dirty page must be written back to the disk when evicted; a clean page can be abandoned.",
    "points": ["All six fields", "Present/absent: 0 causes a page fault", "Modified: dirty must be written back", "Clean can be abandoned"],
    "rows": 5,
    "explain": "Slides 70-72."
  }
]
```
