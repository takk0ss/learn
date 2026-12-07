---
title: "Page faults and page replacement"
minutes: 15
---

A page table entry of X means the page is not in memory. The translation cannot finish, so the hardware hands the problem to the operating system.

## A page fault is the trap on an unmapped page (slide 62)

*"When the program references an unmapped address to access a block of memory that is not stored in the physical memory, the MMU causes the CPU to trap to the operating system. This trap is called a **page fault**."*

For example, on slide 52's machine, `MOV REG, 32780` refers to page 8 (32K-36K). That entry is X, so the instruction faults. The fault happens because a page is not in memory. It is not an error in the program: the OS loads the page, and the instruction runs again.

:::warn A past-final item
"Page fault occurs ___." The answer is **when a requested page is not in memory**. The other options were "an exception is thrown", "the page is in memory" and "the page is corrupted".
:::

## The OS handles a fault in ten steps (slides 63 and 64)

1. **Page fault occurs.** *"The CPU generates a page fault interrupt when a process tries to access a page that is not currently in physical memory."*
2. **Interrupt handling.** *"The CPU transfers control to the operating system's page fault handler."*
3. **Save state.** Registers, program counter and so on.
4. **Determine faulting page.** Find which virtual page caused it.
5. **Check physical memory.** *"If there is a free physical frame available. If not, it selects a page to swap out."*
6. **Swap out page.** *"If necessary, the OS writes the selected page to disk."*
7. **Load required page** from disk into the freed frame.
8. **Update page table** with the new mapping.
9. **Restore process state**, including the program counter.
10. **Resume execution** *"from the point where it was interrupted."*

The instruction that faulted runs again from the start, and this time its page is present. Step through it for 32780. Memory is full, so the OS evicts page 1 from frame 1, loads page 8 there, and restarts the instruction. (This eviction is Tanenbaum's own example, not one from the slides.)

```widget
translate-play
{ "preset": "page fault on 32780", "predict": true }
```

After the fault, page 8 maps to frame 1, and 32780 becomes

$$\underbrace{1 \times 4096}_{\text{frame 1}} + \underbrace{12}_{32780 - 32768} = 4108$$

## Choosing which frame to empty is the replacement problem (slides 65 and 66)

*"When a page fault happens, the operating system needs to remove a page from memory to make space for the new one. If the removed page has been modified, it is written to disk to update its stored copy. If it hasn't been modified, no disk write is necessary, and the new page directly replaces the evicted one in memory."*

So evicting a clean page costs one disk read, and evicting a dirty page costs a write and a read. The page table entry's **modified bit** (lesson 11) is what tells them apart. *"The primary challenge is deciding which memory frame to replace when a page fault occurs."*

Slide 66 lists the page replacement algorithms:

- Optimal algorithm
- Not recently used algorithm
- First-in, first-out (FIFO) algorithm
- Second-chance algorithm
- Clock algorithm
- Least recently used (LRU) algorithm
- Working set algorithm
- WSClock algorithm

This deck only names them. The slides after 66 return to page tables and never explain any of the eight, so learn the list and the reason it exists.

## Put the steps in order

```quiz
[
  {
    "type": "reorder",
    "q": "Order the OS's page fault handling steps (slides 63-64).",
    "lines": ["Page fault occurs", "Interrupt handling: control passes to the page fault handler", "Save the state of the faulting process", "Determine the faulting virtual page", "Check physical memory for a free frame", "Swap out a page if necessary", "Load the required page from disk", "Update the page table", "Restore the process state", "Resume execution"],
    "explain": "Slides 63-64. The page table is updated only after the page is in its frame."
  }
]
```

```quiz
[
  {
    "q": "A page fault occurs:",
    "options": ["when a requested page is not in memory", "when an exception is thrown", "when the page is in memory", "when the page is corrupted"],
    "answer": 0,
    "explain": "Slide 62. A past-final item."
  },
  {
    "q": "Who causes the trap on an unmapped address?",
    "options": ["the MMU causes the CPU to trap to the operating system", "the program calls the OS", "the disk controller", "the TLB writes the page to disk"],
    "answer": 0,
    "explain": "Slide 62."
  },
  {
    "q": "The evicted page was not modified. What does the OS do with it?",
    "options": ["nothing: no disk write is necessary, the new page replaces it", "write it to disk first", "keep both pages in the frame", "send it to the TLB"],
    "answer": 0,
    "explain": "Slide 65: its disk copy is still valid."
  },
  {
    "q": "After the page is loaded and the table updated, the process:",
    "options": ["resumes from the point where it was interrupted, re-executing the faulting instruction", "starts again from main", "skips the faulting instruction", "is terminated"],
    "answer": 0,
    "explain": "Slide 64, steps 9 and 10."
  },
  {
    "q": "\"The primary challenge is deciding which memory frame to replace when a page fault occurs.\"",
    "type": "tf",
    "answer": true,
    "explain": "Slide 65."
  },
  {
    "q": "Which is NOT among slide 66's page replacement algorithms?",
    "options": ["Best fit", "Second chance", "Clock", "WSClock"],
    "answer": 0,
    "explain": "Best fit is a hole allocation algorithm (slide 31)."
  }
]
```
