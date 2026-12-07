---
title: "Tracking free memory: bitmaps and linked lists"
minutes: 18
---

When memory is assigned dynamically, the OS must know which parts are used and which are free. Slide 19 names *"two ways to keep track of memory usage: Bitmaps and Link Lists"*. Both describe the same strip of memory, shown here with five processes and three holes:

![A strip of memory: processes A to E and three holes; ticks mark allocation units (slide 19)](courses/comp4736-p10/figures/memory-strip.png)

## A bitmap has one bit per allocation unit (slide 20, Fig. 3-6 a-b)

*"Memory is divided into allocation units (e.g. several kilobytes)."* *"A bit in the bitmap is 0 if the unit is free and 1 if it is occupied"*, so K units need K bits.

![The memory strip and its bitmap 11111000 11111111 11001111 11111000 (slide 20)](courses/comp4736-p10/figures/bitmap.png)

Read the bitmap eight units per row. Each run of 0s is a hole:

| Units | Bits | Contents |
|---|---|---|
| 0-4 | 11111 | A |
| 5-7 | 000 | hole of 3 |
| 8-17 | 11111111 11 | B (8-13) and C (14-17) |
| 18-19 | 00 | hole of 2 |
| 20-28 | 1111 11111 | D (20-25) and E (26-28) |
| 29-31 | 000 | hole of 3 |

The bitmap cannot show where B ends and C begins, because both are 1s. The figure supplies those boundaries.

## The unit size trades bitmap size against wasted memory (slides 21 and 22)

*"The size of the allocation unit is an important design issue."*

- *"The smaller the allocation unit, the larger the bitmap."*
- *"If the allocation unit is chosen large, the bitmap will be smaller, but appreciable memory may be wasted in the last unit of the process if the process size is not an exact multiple of the allocation unit."*

![Small units: a long bitmap. Large units: a short bitmap, but part of the last unit is wasted (slide 21)](courses/comp4736-p10/figures/unit-size.png)

For example, 32 MB of memory in 4 KB units needs

$$\frac{\underbrace{2^{25}}_{\text{32 MB}}}{\underbrace{2^{12}}_{\text{4 KB}}} = 2^{13} = 8192 \text{ bits} = 1 \text{ KB of bitmap}$$

and a 10 KB process takes 3 units (12 KB), wasting 2 KB.

The bitmap has another cost. *"To bring a k-unit process into memory, the memory manager must search the bitmap to find a run of k consecutive 0 bits in the map. Searching a bitmap is a slow operation."*

## A linked list holds one entry per process or hole (slide 23, Fig. 3-6 c)

*"Each entry in the list specifies a hole (H) or process (P), the address at which it starts, the length, and a pointer to the next item."*

![The list P 0 5 → H 5 3 → P 8 6 → P 14 4 → H 18 2 → P 20 6 → P 26 3 → H 29 3 (slide 23)](courses/comp4736-p10/figures/linked-list.png)

`H | 18 | 2` reads "a hole, starting at unit 18, 2 units long". The list agrees with the bitmap table above, and because it is kept sorted by address, the neighbours of each entry are next to it.

## A terminating process merges with any neighbouring hole (slides 24 to 28, Fig. 3-7)

When process X terminates, its entry becomes a hole. The hole then merges with a hole on either side. *"Four neighbor combinations for the terminating process, X"*:

![Before and after X terminates, for each of the four neighbour combinations (slide 28)](courses/comp4736-p10/figures/four-cases.png)

| Before | After | Change to the list |
|---|---|---|
| A, X, B | A, H, B | X's entry becomes a hole |
| A, X, H | A, H | X merges with the hole after it |
| H, X, B | H, B | X merges with the hole before it |
| H, X, H | H | all three become one hole; two entries are removed |

For example, if C (`P 14 4`) terminates in the slide 23 list, its neighbours are B and the hole `H 18 2`. That is case 2, and the result is a single hole `H 14 6`.

## Practice with new numbers

A 16-unit memory has the bitmap `11110011 10000111`. Each run of 1s is one process.

```quiz
[
  {
    "q": "How many holes does the bitmap 11110011 10000111 show, and how long is the longest?",
    "options": ["2 holes; the longest is 4 units", "3 holes; the longest is 4 units", "2 holes; the longest is 2 units", "5 holes; the longest is 1 unit"],
    "answer": 0,
    "explain": "Units 4-5 are free (length 2) and units 9-12 are free (length 4)."
  },
  {
    "type": "fill",
    "q": "Write the linked list for that memory, one entry per run.",
    "code": "P 0 4 → H 4 ___ → P 6 3 → H ___ 4 → P 13 ___",
    "answer": ["2", "9", "3"],
    "explain": "Runs: 1111 (0-3), 00 (4-5), 111 (6-8), 0000 (9-12), 111 (13-15)."
  },
  {
    "q": "The process at 6 (length 3) terminates. What does the list become around it?",
    "options": ["one hole H 4 9 between P 0 4 and P 13 3", "H 4 2 → H 6 3 → H 9 4", "H 6 3 only", "P 0 4 → H 4 2 → P 13 3"],
    "answer": 0,
    "explain": "Holes on both sides: case 4. 2 + 3 + 4 = 9 units starting at 4."
  },
  {
    "q": "64 MB of memory in 8 KB allocation units. How big is the bitmap, in bytes?",
    "type": "numeric",
    "answer": 1024,
    "tolerance": 0,
    "explain": "$\\underbrace{2^{26}}_{\\text{64 MB}} / \\underbrace{2^{13}}_{\\text{8 KB}} = 2^{13} = 8192$ bits $= 1024$ bytes."
  }
]
```

```quiz
[
  {
    "q": "In a bitmap, a bit is 0 if the unit is:",
    "options": ["free", "occupied", "being swapped", "shared"],
    "answer": 0,
    "explain": "Slide 20: 0 if the unit is free, 1 if it is occupied."
  },
  {
    "q": "The smaller the allocation unit:",
    "options": ["the larger the bitmap", "the smaller the bitmap", "the more memory is wasted in the last unit", "the faster the search"],
    "answer": 0,
    "explain": "Slide 21."
  },
  {
    "q": "Why is allocating from a bitmap slow?",
    "options": ["the manager must search for a run of k consecutive 0 bits", "every bit must be rewritten", "the bitmap lives on disk", "each bit needs a pointer"],
    "answer": 0,
    "explain": "Slide 22."
  },
  {
    "q": "Each linked-list entry holds:",
    "options": ["hole or process, start address, length, pointer to the next item", "a bit per unit", "a process ID and a page number", "base and limit"],
    "answer": 0,
    "explain": "Slide 23."
  },
  {
    "q": "X terminates between two holes (H, X, H). The list:",
    "options": ["replaces the three entries with one hole", "keeps three holes", "keeps two holes", "removes X only"],
    "answer": 0,
    "explain": "Slide 28, case 4."
  }
]
```
