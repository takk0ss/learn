---
title: "Overlays, virtual memory and the MMU"
minutes: 18
---

Swapping moves whole processes. Virtual memory goes further and lets a process run with only part of it in memory. Slide 37 gives two reasons:

- *"There is a need to run programs that are too large to fit in memory."*
- *"Swapping is a slow process."* It copies the whole process image between disk and RAM, and the disk is far slower than memory.

## Overlays were the manual version (slides 37 to 41)

*"Solution adopted in the 1960s, split programs into little pieces, called overlay kept on the disk, swapped in and out of memory."* An overlay manager stays in memory and loads one overlay at a time into the same slot. For example, a program of six overlays runs in the space of the manager plus one overlay.

![Program of Overlay 0-5; memory holds the overlay manager and one overlay slot. Program size > memory size (slide 39)](courses/comp4736-p10/figures/overlays.png)

MS-DOS programs shipped their overlays as `.OVL` files:

![The Norton Utilities 6.01: NORTON.OVL, NDOS.OVL, NUCONFIG.OVL (slide 40)](courses/comp4736-p10/figures/dos-overlays.png)

The catch: *"Splitting the program into pieces had to be done manually by the programmer and was time consuming, boring, and error prone. It did not take long before someone thought of a way to turn the whole job over to the computer."* That way is virtual memory.

## A machine without virtual memory must fit the whole program (slides 42 to 44)

An Arduino Uno has no virtual memory. Its sketch compiles to an Intel HEX file whose records hold the program bytes.

![The rand.ino sketch, the Arduino Uno board, and the build folder with rand.ino.hex (slide 42)](courses/comp4736-p10/figures/arduino-build.png)

![Intel HEX record fields: start code, byte count, address, record type, data, checksum (slide 43)](courses/comp4736-p10/figures/hex-records.png)

The byte count field is hex: `10` means 16 bytes. Slide 44 adds the counts of all the records:

$$\underbrace{147 \times 16}_{\text{full records}} + \underbrace{14}_{\text{line 148}} + \underbrace{3 \times 16}_{\text{lines 149-151}} + \underbrace{2}_{\text{line 152}} = 2416 \text{ bytes}$$

![The HEX file's 153 lines, the size sum, and the IDE's "Sketch uses 2416 bytes (7%)... Maximum is 2048 bytes" of RAM (slide 44)](courses/comp4736-p10/figures/hex-size.png)

The IDE agrees: 2416 bytes of the 32256-byte program store, and 2 KB of RAM in all. A program that needs more simply cannot run. Virtual memory removes that limit.

## Pages, frames and the page table (slides 45 and 46)

- *"Each process has its own address space, which is broken up into chunks called **pages**."* *"Each page is a contiguous range of addresses."*
- *"The corresponding units in the physical memory are called **page frames**."* *"The pages and page frames generally have the same size."*
- *"Not all pages have to be in physical memory at the same time to run the program."*
- *"The relation between virtual addresses and physical memory addresses is given by the **page table**."*

For example, with 4 KB pages, virtual addresses 0-4095 are page 0 and 4096-8191 are page 1. Page 1 might sit in frame 6 or on disk.

The OS *"initially loads only essential parts of the process, called the resident set."* A reference outside it causes *"a memory access fault"*, and the OS loads the missing part. *"The two main advantages of this strategy are"*:

- **Increased process capacity.** *"More processes can be kept in main memory since only portions of each are loaded, leading to better processor utilization."*
- **Handling larger processes.** *"A process can be larger than the available main memory"*, and programmers no longer manage it by hand.

*"In a sense, virtual memory is a generalization of the base-and-limit-register idea"*: one base per page instead of one per process.

## The MMU maps virtual addresses onto physical addresses (slides 47 to 49)

*"**Memory Management Unit** (hardware) maps the virtual addresses onto the physical memory addresses."* `MOV REG,1000` produces virtual address 1000. The MMU turns it into a physical one.

![MOV REG,1000 → Execution (CPU) → Virtual Address → MMU → Physical Address → Memory (slide 47)](courses/comp4736-p10/figures/mmu-flow.png)

*"On computers without virtual memory, the virtual address is put directly onto the memory bus"*:

![Without the MMU, the virtual address goes straight to memory (slide 48)](courses/comp4736-p10/figures/no-mmu.png)

![CPU package with the MMU; the CPU sends virtual addresses to the MMU, the MMU sends physical addresses to memory (slide 49, Fig. 3-8)](courses/comp4736-p10/figures/mmu-position.png)

*"Here the MMU is shown as being a part of the CPU chip because it commonly is nowadays. However, logically it could be a separate chip and was years ago."*

:::warn A past-final trap
"MMU maps the physical memory addresses onto virtual addresses" is **false**. The direction is virtual to physical.
:::

```quiz
[
  {
    "q": "Memory Management Unit (MMU) maps the physical memory addresses onto virtual addresses.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 45: it maps the virtual addresses onto the physical memory addresses. A past-final item."
  },
  {
    "q": "Which of these was a major innovation of virtual memory?",
    "options": ["a program can begin execution without the entire program in memory", "it eliminated fragmentation", "it put processes in frames", "it let users see the memory size"],
    "answer": 0,
    "explain": "Slides 45-46: not all pages have to be in memory to run the program."
  },
  {
    "q": "Why were overlays replaced?",
    "options": ["splitting the program was done by hand: time consuming, boring and error prone", "they needed an MMU", "DOS did not support them", "they used too much disk"],
    "answer": 0,
    "explain": "Slide 38."
  },
  {
    "q": "The units of physical memory that hold pages are called:",
    "options": ["page frames", "segments", "overlays", "allocation units"],
    "answer": 0,
    "explain": "Slide 45."
  },
  {
    "q": "The relation between virtual and physical addresses is given by:",
    "options": ["the page table", "the bitmap", "the base register", "the overlay manager"],
    "answer": 0,
    "explain": "Slide 45."
  },
  {
    "q": "On a computer without virtual memory, the virtual address:",
    "options": ["is put directly onto the memory bus", "goes through the TLB", "is added to a base register", "causes a page fault"],
    "answer": 0,
    "explain": "Slide 48."
  },
  {
    "q": "An Intel HEX record has byte count 0E. How many data bytes does it hold?",
    "type": "numeric",
    "answer": 14,
    "tolerance": 0,
    "explain": "The byte count is hex: 0E = 14. Slide 44's line 148."
  }
]
```
