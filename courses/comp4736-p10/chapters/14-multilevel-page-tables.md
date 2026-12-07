---
title: "Multilevel page tables"
minutes: 22
---

The second fix for large tables is in slide 83: *"Multilevel Page Tables: Avoid keeping all the page tables in memory all the time. In particular, those that are not needed should not be kept around."* Both finals had a two-level lookup in Part 2.

## One level: the page index selects one entry (slides 89 and 90)

![Page Index | Offset: the page index selects the entry P | PF in the first-level table; PF selects the frame (slide 90)](courses/comp4736-p10/figures/single-level-lookup.png)

## Two levels: PT1 picks a table, PT2 picks the entry (slide 91)

The page index is split again, into **PT1 | PT2 | Offset**.

1. **PT1** indexes the **top-level page table**. Each entry there points to a second-level table.
2. **PT2** indexes **that** second-level table, which gives the page frame PF.
3. PF and the offset give the physical address: **PF × page size + offset**.

![PT1 (red) into the top-level table, PT2 (green) into one second-level table, PF (blue) into the frames (slide 91)](courses/comp4736-p10/figures/two-level-lookup.png)

The saving: a second-level table whose pages are all unmapped is never created. Its top-level entry simply says "not present".

## A 64-byte example: 16 pages of 4 bytes (slides 92 and 93)

*"Page size = 4 = 2²"*, *"The number of pages = 16 = 2⁴"*, *"Total virtual address space = 16×4 = 64 = 2⁶"*. So an address is 6 bits: 4 page bits and 2 offset bits.

![Addresses 0-63 as 16 rows (pages) of 4 (offsets) (slide 92)](courses/comp4736-p10/figures/toy-space.png)

![The single-level table: pages 0-5 → frames 3, 6, 8, 9, 12, 10; pages 6-15 x (slide 93)](courses/comp4736-p10/figures/toy-single.png)

Only 6 of the 16 pages are mapped, but the single-level table still needs all 16 entries.

## 1 + 3 bits: two tables of 8, and one of them is empty (slides 94 and 95)

Split the 4 page bits as 1 | 3. The top table has 2 entries, and each second-level table has 8. Table 0 covers pages 0-7 (3, 6, 8, 9, 12, 10, x, x). Table 1 covers pages 8-15 and is all x.

![The single-level table re-cut into a 2-entry top table and two 8-entry tables (slide 94)](courses/comp4736-p10/figures/two-level-1bit.png)

![Address 1 | 101 | ..: top entry 1, then entry 5 of table 1, which is x (slide 95)](courses/comp4736-p10/figures/two-level-1bit-walk.png)

Slide 95 looks up `1 | 101`: top entry 1, then entry 5 of table 1, which is **x**. In single-level terms this is page 1101₂ = 13, also x. Because table 1 is all x, it need not exist, and the tables shrink to 2 + 8 = 10 entries.

## 2 + 2 bits: four tables of 4, and two are empty (slides 96 and 97)

![The table re-cut into a 4-entry top table and four 4-entry tables, colour-banded (slide 96)](courses/comp4736-p10/figures/two-level-2bit.png)

![Address 11 | 01 | ..: top entry 3, then entry 1 of table 3, which is x (slide 97)](courses/comp4736-p10/figures/two-level-2bit-walk.png)

| Table | Pages | Entries |
|---|---|---|
| 0 | 0-3 | 3, 6, 8, 9 |
| 1 | 4-7 | 12, 10, x, x |
| 2 | 8-11 | x, x, x, x |
| 3 | 12-15 | x, x, x, x |

Tables 2 and 3 can be omitted, leaving 4 + 4 + 4 = 12 entries. For a mapped address, take 22 = 010110₂:

$$\underbrace{01}_{\text{PT1}}\,\underbrace{01}_{\text{PT2}}\,\underbrace{10}_{\text{offset}} \to \text{table 1, entry 1} = \text{PF } 10 \to \underbrace{10 \times 4}_{\text{frame start}} + 2 = 42$$

```widget
translate-play
{ "preset": "slides 95-97: two-level, page 13", "predict": true }
```

:::warn Read the offset width from the page size
Both past finals' Part 2 tables used 2 bits for each level, but one had 4-byte pages (2 offset bits) and the other 8-byte pages (3 offset bits). Work out the page size first, then split the address from the **right**: offset bits first, then PT2, then PT1.
:::

## Practice with new numbers

8-byte pages, so the offset is 3 bits; PT1 and PT2 are 2 bits each, making 7-bit addresses (128 bytes). Physical memory has 8 frames of 8 bytes. Second-level tables (PF per entry 0-3): table 0 = 4, x, 7, 1; table 1 does not exist; table 2 = x, 0, 5, x; table 3 = 6, x, x, 2.

```widget
translate-play
{ "predict": true, "data": {
  "name": "7-bit addresses",
  "mode": "two-level",
  "intro": "2 + 2 + 3 bits. Table 0 = 4, x, 7, 1; table 1 absent; table 2 = x, 0, 5, x; table 3 = 6, x, x, 2. Translate 0x1D (29), 0x52 (82), 0x2F (47) and 0x61 (97).",
  "bits": [2, 2, 3], "tables": [[4, null, 7, 1], null, [null, 0, 5, null], [6, null, null, 2]], "addrs": [29, 82, 47, 97]
} }
```

```quiz
[
  {
    "q": "0x1D (29): what physical address?",
    "type": "numeric",
    "answer": 13,
    "tolerance": 0,
    "explain": "$29 = \\underbrace{00}_{\\text{PT1}}\\underbrace{11}_{\\text{PT2}}\\underbrace{101}_{\\text{offset}}$: table 0, entry 3 = PF 1. $\\underbrace{1 \\times 8}_{8} + 5 = 13$."
  },
  {
    "q": "0x52 (82): what physical address?",
    "type": "numeric",
    "answer": 42,
    "tolerance": 0,
    "explain": "$82 = 10\\,10\\,010$: table 2, entry 2 = PF 5. $5 \\times 8 + 2 = 42$."
  },
  {
    "q": "0x2F (47):",
    "options": ["page fault: top-level entry 1 has no table", "15", "47", "61"],
    "answer": 0,
    "explain": "$47 = 01\\,01\\,111$: table 1 does not exist."
  },
  {
    "q": "0x61 (97): what physical address?",
    "type": "numeric",
    "answer": 49,
    "tolerance": 0,
    "explain": "$97 = 11\\,00\\,001$: table 3, entry 0 = PF 6. $6 \\times 8 + 1 = 49$."
  },
  {
    "q": "How large is this virtual address space?",
    "type": "numeric",
    "answer": 128,
    "tolerance": 0,
    "explain": "$\\underbrace{4}_{\\text{PT1}} \\times \\underbrace{4}_{\\text{PT2}} \\times \\underbrace{8}_{\\text{page}} = 128$ bytes."
  }
]
```

```quiz
[
  {
    "q": "In a hierarchical page table, what is the purpose of having multiple levels?",
    "options": ["to support larger address spaces efficiently", "to reduce translation time", "to make pages smaller", "to remove the need for a TLB"],
    "answer": 0,
    "explain": "Slide 83: tables that are not needed are not kept. A past-final item."
  },
  {
    "q": "In a two-level lookup, PT1 indexes:",
    "options": ["the top-level page table", "a second-level table", "the frames in memory", "the TLB"],
    "answer": 0,
    "explain": "Slide 91."
  },
  {
    "q": "With 2 + 2 + 2 bits on slide 96's mapping, how many table entries are needed if empty tables are omitted?",
    "type": "numeric",
    "answer": 12,
    "tolerance": 0,
    "explain": "The top table (4) plus tables 0 and 1 (4 each)."
  },
  {
    "q": "Slide 97's address 11 | 01 | .. is single-level page:",
    "type": "numeric",
    "answer": 13,
    "tolerance": 0,
    "explain": "1101₂ = 13, which is x."
  },
  {
    "q": "A multilevel table saves memory because:",
    "options": ["second-level tables for unused regions are never created", "each entry is smaller", "the offset is shorter", "it has one entry per frame"],
    "answer": 0,
    "explain": "Slides 83 and 95."
  }
]
```
