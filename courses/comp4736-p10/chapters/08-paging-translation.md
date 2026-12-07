---
title: "Pages, frames and address translation"
minutes: 22
---

Every past final has asked for a page-table translation: a table of virtual ranges, a few addresses, and the physical address or "page fault" for each. The whole method is one formula.

## The offset is the same in the page and in its frame (slide 50)

A page runs from A to B in virtual memory. Its frame runs from a to b in physical memory, and B − A = b − a because pages and frames have the same size. A virtual address X sits at some offset inside the page, and its physical address Y sits at the same offset inside the frame:

$$\text{offset} = X - A = Y - a \quad\Rightarrow\quad Y = X + a - A = X + b - B$$

![X = offset + A in the page; Y = offset + a in the frame; Y = X + a − A = X + b − B (slide 50)](courses/comp4736-p10/figures/offset-formula.png)

So the steps are:

1. Find the page: **page = ⌊X ÷ page size⌋**, and A = page × page size.
2. **offset = X − A.**
3. Look up the frame in the page table. If it is X (not mapped), that is a **page fault**.
4. **Y = frame × page size + offset.**

## With 2ᵏ-byte pages, the low k bits are the offset (slide 51)

![32 addresses in 4 pages of 8: address 10101 is page 10 = 2, offset 101 = 5, address 21 (slide 51)](courses/comp4736-p10/figures/page-bits.png)

In slide 51's toy memory, pages are 8 = 2³ bytes. The address 10101 splits into the high bits `10`, page 2, and the low 3 bits `101`, offset 5:

$$\underbrace{2}_{\text{page}} \times \underbrace{8}_{\text{page size}} + \underbrace{5}_{\text{offset}} = 21$$

Dividing by the page size and taking bits are the same operation. Lesson 11 uses the bits.

## Slide 52's machine: 16 pages of 4 KB, 8 frames

*"page size and page frame size = 4 KB"*, *"Virtual address 64 KB = 2¹⁶ (16 bits)"*, *"Physical memory 32 KB = 2¹⁵ (15 bits)"*. So 64 KB ÷ 4 KB = **16 pages** and 32 KB ÷ 4 KB = **8 page frames**.

![The page table: 0K-4K → 2, 4K-8K → 1, 8K-12K → 6, 12K-16K → 0, 16K-20K → 4, 20K-24K → 3, 36K-40K → 5, 44K-48K → 7, others X (slide 52, Fig. 3-9)](courses/comp4736-p10/figures/page-table-example.png)

"8K" in the ranges means 8 × 1024 = 8192. Slides 53 to 55 translate three instructions:

![MOV REG, 0: page 0K-4K → frame 2, 8K-12K (slide 53)](courses/comp4736-p10/figures/translate-0.png)

![MOV REG, 8192: page 8K-12K → frame 6, 24K-28K (slide 54)](courses/comp4736-p10/figures/translate-8192.png)

![MOV REG, 20500: page 20K-24K → frame 3, 12K-16K (slide 55)](courses/comp4736-p10/figures/translate-20500.png)

The third, worked with the formula:

$$\text{offset} = \underbrace{20500}_{X} - \underbrace{20 \times 1024}_{A = 20480} = 20, \qquad Y = \underbrace{12 \times 1024}_{a = 12288} + 20 = 12308$$

Slide 56 checks it the other way: Y = X + b − B = 20500 + (16384 − 24576) = 12308.

```widget
translate-play
{ "preset": "slides 53-56: 0, 8192, 20500", "predict": true }
```

The same procedure as a program:

```cpp run pin translate.cpp
// predict: Write the four lines printed.
#include <cstdio>

int main() {
    const int PAGE = 4096;                              // 4 KB pages (slide 52)
    // frame of each virtual page; -1 means X (not mapped)
    int table[16] = {2, 1, 6, 0, 4, 3, -1, -1, -1, 5, -1, 7, -1, -1, -1, -1};
    int addrs[] = {0, 8192, 20500, 32780};
    for (int v : addrs) {
        int page = v / PAGE, offset = v % PAGE;
        int frame = table[page];
        if (frame < 0) printf("%5d: page %2d, offset %4d -> page fault\n", v, page, offset);
        else printf("%5d: page %2d, offset %4d -> frame %d -> %d\n", v, page, offset, frame, frame * PAGE + offset);
    }
}
```

`v / PAGE` is the page and `v % PAGE` the offset. `frame * PAGE + offset` is Y. Address 32780 falls in page 8 (32K-36K), which is X.

## Counting pages and frames

The number of pages is the virtual size divided by the page size, and the same holds for frames. A single-level table has one entry per virtual page. For example, with 40-bit virtual addresses, 30-bit physical addresses and 4 KB = 2¹² pages:

$$\frac{2^{\underbrace{40}_{\text{virtual}}}}{2^{12}} = 2^{28} \text{ pages}, \qquad \frac{2^{\underbrace{30}_{\text{physical}}}}{2^{12}} = 2^{18} \text{ frames}$$

## Practice with new numbers

2 KB pages. Virtual memory 32 KB (16 pages), physical memory 16 KB (8 frames). Page table, pages 0 to 15: 5, X, 2, 7, X, 0, 3, X, 1, X, X, 6, X, 4, X, X.

```widget
translate-play
{ "predict": true, "data": {
  "name": "2 KB pages",
  "intro": "2 KB pages: 16 virtual pages (32 KB), 8 frames (16 KB). Translate 3000, 11000, 26700 and 17000.",
  "pageSize": 2048, "frames": 8, "table": [5, null, 2, 7, null, 0, 3, null, 1, null, null, 6, null, 4, null, null],
  "addrs": [3000, 11000, 26700, 17000]
} }
```

```quiz
[
  {
    "q": "Virtual address 11000: what physical address?",
    "type": "numeric",
    "answer": 760,
    "tolerance": 0,
    "explain": "$\\lfloor 11000 / 2048 \\rfloor = 5$, $A = 10240$, offset $= 760$. Page 5 → frame 0, so $\\underbrace{0 \\times 2048}_{a} + \\underbrace{760}_{\\text{offset}} = 760$."
  },
  {
    "q": "Virtual address 26700: what physical address?",
    "type": "numeric",
    "answer": 8268,
    "tolerance": 0,
    "explain": "Page 13 ($A = 26624$), offset 76. Page 13 → frame 4: $\\underbrace{4 \\times 2048}_{8192} + 76 = 8268$."
  },
  {
    "q": "Virtual address 3000:",
    "options": ["page fault", "952", "3000", "11192"],
    "answer": 0,
    "explain": "Page 1 (2048-4095) is X."
  },
  {
    "q": "Virtual address 17000: what physical address?",
    "type": "numeric",
    "answer": 2664,
    "tolerance": 0,
    "explain": "Page 8 ($A = 16384$), offset 616. Page 8 → frame 1: $2048 + 616 = 2664$."
  },
  {
    "q": "48-bit virtual addresses, 36-bit physical addresses, 16 KB pages. How many page frames?",
    "options": ["2^22", "2^34", "2^36", "2^12"],
    "answer": 0,
    "explain": "$2^{\\underbrace{36}_{\\text{physical}}} / 2^{14} = 2^{22}$. (There are $2^{34}$ pages.)"
  }
]
```

```quiz
[
  {
    "q": "On slide 52, MOV REG, 8192 reads which physical address?",
    "type": "numeric",
    "answer": 24576,
    "tolerance": 0,
    "explain": "Slide 54: offset 0, page 2 → frame 6, 24 × 1024 = 24576."
  },
  {
    "q": "On slide 52, MOV REG, 20500 reads which physical address?",
    "type": "numeric",
    "answer": 12308,
    "tolerance": 0,
    "explain": "Slide 55: offset 20, frame 3 starts at 12288."
  },
  {
    "q": "How many virtual pages and page frames does slide 52's machine have?",
    "options": ["16 pages, 8 frames", "8 pages, 16 frames", "16 pages, 16 frames", "64 pages, 32 frames"],
    "answer": 0,
    "explain": "64 KB / 4 KB = 16; 32 KB / 4 KB = 8."
  },
  {
    "q": "Which formula gives the physical address Y of virtual address X?",
    "options": ["Y = X + a − A", "Y = X − a + A", "Y = X + B − b", "Y = a + A − X"],
    "answer": 0,
    "explain": "Slide 50: the offset X − A equals Y − a."
  },
  {
    "q": "In slide 51, the 5-bit address 10101 is page 2, offset 5, address 21.",
    "type": "tf",
    "answer": true,
    "explain": "High 2 bits 10 = 2, low 3 bits 101 = 5; 2 × 8 + 5 = 21."
  }
]
```
