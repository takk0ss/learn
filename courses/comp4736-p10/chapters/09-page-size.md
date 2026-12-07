---
title: "Choosing the page size"
minutes: 15
---

The page size is a trade-off between two costs, and slide 58 finds the size that balances them.

## Large pages waste memory; small pages need large tables (slide 57)

*"In general, a large page size will cause more wasted space to be in memory than a small page size."* *"On the other hand, small pages mean that programs will need many pages, and thus a large page table and less internal fragmentation."*

*"On the average, half of the final page will be empty (this wastage is called **internal fragmentation**)."* For example, a 10,000-byte program in 4096-byte pages needs 3 pages = 12,288 bytes, and the last page is 2288 bytes short of full. Averaged over many program sizes, the loss is half a page.

## The overhead is se/p + p/2 (slide 58)

Let *s* = average process size in bytes, *p* = page size in bytes, *e* = bytes per page table entry. Then:

- *s/p* = number of pages per process;
- *es/p* = size of its page table;
- *p/2* = space wasted to internal fragmentation.

$$\text{overhead} = \frac{se}{p} + \frac{p}{2}$$

![Overhead against p: falls steeply, reaches a minimum, then rises along p/2 (slide 58)](courses/comp4736-p10/figures/overhead-graph.png)

The first term falls as *p* grows and the second rises. Setting the derivative to zero gives the minimum:

$$\frac{d(\text{overhead})}{dp} = -\frac{se}{p^2} + \frac{1}{2} = 0 \quad\Rightarrow\quad p = \sqrt{2se}$$

## For s = 1 MB and e = 8 bytes, the optimum is 4 KB (slide 59)

$$p = \sqrt{2 \times \underbrace{2^{20}}_{s} \times \underbrace{8}_{e}} = \sqrt{2^{24}} = 2^{12} = 4 \text{ KB}$$

At the optimum, the two terms of the overhead are equal:

$$\frac{se}{p} = \frac{2^{23}}{2^{12}} = 2048, \qquad \frac{p}{2} = 2048, \qquad \text{overhead} = 4096 = p$$

In general, at p = √(2se) the overhead equals √(2se). **The minimum overhead equals the optimal page size.**

```cpp run pin overhead.cpp
// predict: Which page size prints the smallest total?
#include <cmath>
#include <cstdio>

int main() {
    double s = 1 << 20, e = 8;              // slide 59: 1 MB processes, 8-byte entries
    for (int p = 1024; p <= 16384; p *= 2)
        printf("%5d: %5.0f + %4.0f = %.0f\n", p, s * e / p, p / 2.0, s * e / p + p / 2.0);
    printf("optimum p = %.0f\n", std::sqrt(2 * s * e));
}
```

`s * e / p` is the page table and `p / 2.0` the wasted half page. The totals fall to 4096 at p = 4096 and rise symmetrically on either side: 5120 at 2 KB and 8 KB.

## Real systems use 4 KB, and several sizes at once (slides 59 to 61)

*"Commercially available computers have used page sizes ranging from 512 bytes to 64 KB. A typical value used to be 1 KB, but nowadays 4 KB is more common."* *"The x86-64 architecture supports 4 KB, 2 MB, and 1 GB pages, allowing the use of 4 KB pages for user applications and a single 1 GB page for the kernel."*

Linux reports its page size with `getconf PAGE_SIZE` or `getpagesize()`, and Windows with `GetSystemInfo`. Both print 4096 on the slides' x86 machines. An Apple-silicon Mac reports 16384.

![getconf PAGE_SIZE and a getpagesize() program, both 4096 (slide 60)](courses/comp4736-p10/figures/linux-pagesize.png)

![GetSystemInfo: Page size : 4096 bytes (slide 61)](courses/comp4736-p10/figures/windows-pagesize.png)

## Practice with new numbers

```quiz
[
  {
    "q": "s = 256 KB, e = 8 bytes. What is the optimal page size, in bytes?",
    "type": "numeric",
    "answer": 2048,
    "tolerance": 0,
    "explain": "$\\sqrt{2 \\times \\underbrace{2^{18}}_{s} \\times \\underbrace{2^{3}}_{e}} = \\sqrt{2^{22}} = 2^{11} = 2048$."
  },
  {
    "q": "For that optimum, what is the overhead, in bytes?",
    "type": "numeric",
    "answer": 2048,
    "tolerance": 0,
    "explain": "$\\frac{se}{p} = \\frac{2^{21}}{2^{11}} = 1024$ and $\\frac{p}{2} = 1024$: total 2048, equal to $p$."
  },
  {
    "q": "s = 4 MB, e = 2 bytes. Optimal page size?",
    "options": ["4 KB", "2 KB", "8 KB", "16 KB"],
    "answer": 0,
    "explain": "$\\sqrt{2 \\times 2^{22} \\times 2} = \\sqrt{2^{24}} = 2^{12}$."
  },
  {
    "q": "A 5000-byte program in 2048-byte pages. How many bytes of its last page are unused?",
    "type": "numeric",
    "answer": 1144,
    "tolerance": 0,
    "explain": "3 pages = 6144 bytes; $6144 - 5000 = 1144$."
  }
]
```

```quiz
[
  {
    "q": "On average, how much of a process's final page is empty?",
    "options": ["half", "none", "all of it", "a quarter"],
    "answer": 0,
    "explain": "Slide 57: half of the final page; this is internal fragmentation."
  },
  {
    "q": "In overhead = se/p + p/2, the term se/p is:",
    "options": ["the size of the page table", "the wasted half page", "the number of pages", "the process size"],
    "answer": 0,
    "explain": "Slide 58: s/p pages, e bytes each."
  },
  {
    "q": "The optimal page size is:",
    "options": ["p = √(2se)", "p = 2se", "p = se/2", "p = √(se/2)"],
    "answer": 0,
    "explain": "Slide 58."
  },
  {
    "q": "At the optimal page size, the overhead equals the page size.",
    "type": "tf",
    "answer": true,
    "explain": "se/√(2se) + √(2se)/2 = √(se/2) + √(se/2) = √(2se)."
  },
  {
    "q": "Smaller pages mean:",
    "options": ["a larger page table and less internal fragmentation", "a smaller page table and more fragmentation", "fewer pages", "no page faults"],
    "answer": 0,
    "explain": "Slide 57."
  },
  {
    "q": "Which page sizes does x86-64 support?",
    "options": ["4 KB, 2 MB and 1 GB", "only 4 KB", "512 bytes to 64 KB", "1 KB and 4 KB"],
    "answer": 0,
    "explain": "Slide 59."
  }
]
```
