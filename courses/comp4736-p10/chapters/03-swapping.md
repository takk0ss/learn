---
title: "Memory overloading and swapping"
minutes: 12
---

Base and limit registers keep processes apart, but they assume every process fits in memory at once. It rarely does.

## More processes start than memory can hold (slides 15 and 16)

*"On a typical Windows, OS X, or Linux system, something like 50–100 processes or more may be started up as soon as the computer is booted."* The `top` screenshot on slide 15 reports 300 tasks on an Ubuntu machine with about 5.5 GB of RAM.

![Windows 10 services and Ubuntu top: Tasks: 300 total (slide 15)](courses/comp4736-p10/figures/process-counts.png)

Windows makes up the difference with a paging file: *"an area on the hard disk that Windows uses as if it were RAM."* Slide 16's machine has 5893 MB allocated to it.

![System Properties → Performance Options → Virtual Memory: total paging file size 5893 MB (slide 16)](courses/comp4736-p10/figures/paging-file.png)

## Two answers: swap whole processes, or keep only part of each (slide 17)

*"Two general approaches to deal with memory overloading are:"*

- **Swapping** *"consists of bringing in each process in its entirety, running it for a while, then putting it back on the disk."* *"Idle processes are mostly stored on disk, so they do not take up any memory when they are not running."*
- **Virtual memory** *"allows programs to run even when they are only partially in main memory."*

The difference is the unit that moves. Swapping moves a **whole** process. Virtual memory keeps **part** of each process in memory, and chapter 3 covers it. For example, a 200 MB process that is swapped needs 200 MB free to come back. Under virtual memory it can run with a few of its pages present.

:::warn A past-final item
"Which of the following methods is used to improve the main memory utilization (e.g. memory overloading)?" The answer is **swapping**. The other options were "none", "memory stack" and "operating system".
:::

## Swapping leaves holes (slide 18, Fig. 3-4)

*"Swapping creates multiple holes in memory."* Slide 18 shows seven snapshots over time, with the operating system at the bottom of each:

![(a) A, (b) A B, (c) A B C, (d) A swapped out, (e) D in, (f) B out, (g) A back in at a new address (slide 18)](courses/comp4736-p10/figures/swapping.png)

| Step | Event | Memory, bottom to top |
|---|---|---|
| (a) | A is loaded | A |
| (b) | B is loaded | A, B |
| (c) | C is loaded | A, B, C |
| (d) | A is swapped out | hole, B, C |
| (e) | D is loaded into part of A's hole | D, small hole, B, C |
| (f) | B is swapped out | D, larger hole, C |
| (g) | A is swapped back in | D, A, C |

*"Memory allocation changes as processes come into memory and leave it. The shaded regions are unused memory."* Two consequences follow.

1. **A comes back at a different address** in (g). Its addresses must therefore be relocated on the way in, which the base register does by being reloaded.
2. **Holes appear between processes.** In (e), D fits into A's old space and leaves a small piece unused. Holes that are each too small for a new process waste memory even when their total would be enough. Merging them by moving processes down is called memory compaction. Tanenbaum mentions it; slide 18 does not.

To keep track of these holes, the OS needs a record of which parts of memory are free. That record comes next: bitmaps and linked lists.

```quiz
[
  {
    "q": "Swapping consists of bringing in each process in its entirety, running it for a while, then putting it back on the disk.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 17, word for word."
  },
  {
    "q": "Which approach allows programs to run even when they are only partially in main memory?",
    "options": ["virtual memory", "swapping", "base and limit registers", "static relocation"],
    "answer": 0,
    "explain": "Slide 17."
  },
  {
    "q": "Which method is used to improve main memory utilization when memory is overloaded?",
    "options": ["Swapping", "Memory stack", "Operating system", "None of these"],
    "answer": 0,
    "explain": "Slide 17. A past-final item."
  },
  {
    "q": "In Fig. 3-4, when A is swapped back in at (g), it lands:",
    "options": ["at a different address from the one it had in (a)", "at exactly its old address", "on top of C", "in the paging file"],
    "answer": 0,
    "explain": "D took A's old place. A different address is why relocation is needed."
  },
  {
    "q": "According to slide 18, swapping creates:",
    "options": ["multiple holes in memory", "page faults", "a TLB miss", "deadlock"],
    "answer": 0,
    "explain": "\"Swapping creates multiple holes in memory.\""
  },
  {
    "q": "Under swapping, an idle process:",
    "options": ["is mostly stored on disk, taking no memory while it is not running", "keeps all its memory", "keeps half its pages", "is killed"],
    "answer": 0,
    "explain": "Slide 17."
  }
]
```
