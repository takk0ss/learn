---
title: "The buddy system"
minutes: 18
---

Holes of arbitrary sizes are hard to merge, because the neighbours of a freed block can be anything. The buddy system restricts every block to a power of two. Merging then becomes a simple check.

## Memory starts as one power-of-two block and splits in halves (slide 34)

1. *"The memory is divided into a large block, typically a power of two in size."* For example, 1 GB of memory is one 1 GB block.
2. *"When a request for memory is made, the system checks if a block of the requested size is available. If a block of the exact size is not available, the system splits the nearest larger block into two smaller 'buddy' blocks, each half the size of the original. This splitting continues until the block size matches the request."*

*"The 'buddies' are two blocks that are halves of the same original block. They are always of the same size, and they are contiguous in memory."* For example, *"if a 256 KB block is split, it produces two 128 KB buddy blocks."*

## A request gets the smallest power of two that holds it (slide 35)

*"The memory manager allocates the smallest block that is large enough to fulfill the request."* Round the request up to a power of two:

$$\underbrace{25 \text{ KB}}_{\text{request}} \to 32 \text{ KB}, \qquad \underbrace{126 \text{ KB}}_{\text{request}} \to 128 \text{ KB}, \qquad \underbrace{300 \text{ KB}}_{\text{request}} \to 512 \text{ KB}$$

*"Internal fragmentation can still occur because allocated blocks are always powers of two, so if a request doesn't exactly match a power of two, some space might be wasted."* The 25 KB process wastes 32 − 25 = 7 KB inside its block.

## A freed block merges only with its own buddy, and only if the buddy is free (slide 35)

*"When a block is freed, the system checks if its buddy block is also free. If both are free, they are combined (coalesced) back into a larger block. This process of merging continues up the chain until no further merging is possible."*

The buddy must be **one free block of the same size**. A buddy that is allocated, or split into smaller pieces, stops the merge. *"By always splitting and merging in powers of two, the buddy system helps minimize fragmentation."*

## Slide 36: 512 KB, a 25 KB process, then a 126 KB process

*"Consider a system that uses the buddy system with a physical address space of 512 KB. Calculate the partition size required for a 25 KB process followed by a 126 KB process."* The answers are **32 KB** and **128 KB**.

![512 KB: 256 free; 256 split into 128 (126 KB process) and 128, split into 64 free and 64, split into 32 (25 KB process) and 32 free (slide 36)](courses/comp4736-p10/figures/buddy-tree.png)

Producing the 32 KB block takes four splits: 512 → 256 → 128 → 64 → 32. Each split leaves a free buddy behind: 256, 128, 64 and 32 KB. The 126 KB process then takes the spare 128 KB block, with no new split. That leaves 256 + 64 + 32 = 352 KB free.

The stepper always splits the lower half and gives each request the smallest free block that fits. Its tree has the same sizes as slide 36, with the halves in the other order. On an exam the sizes and the merges are what count. Draw the tree in either order and say which half you used.

```widget
buddy-play
{ "preset": "slide 36: 25 KB, then 126 KB", "predict": true }
```

## Releases: four requests and two frees

1024 KB, smallest block 32 KB. A asks for 100 KB, B for 30 KB, C for 240 KB. Then A is released, D asks for 60 KB, and B is released. Watch for the two releases. A cannot merge, because its buddy has been split to make room for B. When B is released, it merges once and then stops at D.

```widget
buddy-play
{ "preset": "1 MB: four requests, two releases", "predict": true }
```

## Practice with new numbers

256 KB, smallest block 16 KB. A requests 40 KB, B 10 KB, C 60 KB. A is released. D requests 20 KB. B is released. Draw the tree after each operation, then step through.

```widget
buddy-play
{ "predict": true, "data": {
  "name": "256 KB practice",
  "intro": "256 KB, smallest block 16 KB. A asks for 40 KB, B for 10 KB, C for 60 KB; A is released; D asks for 20 KB; B is released.",
  "total": 256, "unit": "KB", "min": 16,
  "ops": [{ "name": "A", "req": 40 }, { "name": "B", "req": 10 }, { "name": "C", "req": 60 }, { "free": "A" }, { "name": "D", "req": 20 }, { "free": "B" }]
} }
```

```quiz
[
  {
    "type": "fill",
    "q": "Block size given to each request:",
    "code": "A (40 KB) → ___ KB   B (10 KB) → ___ KB   C (60 KB) → ___ KB   D (20 KB) → ___ KB",
    "answer": ["64", "16", "64", "32"],
    "explain": "The smallest power of two that holds each request; 16 KB is also the minimum."
  },
  {
    "q": "When A is released, does its 64 KB block merge?",
    "options": ["No: its buddy was split to hold B", "Yes, into 128 KB", "Yes, into 256 KB", "No: A's block is not a power of two"],
    "answer": 0,
    "explain": "A's buddy is the 64 KB at 64, which was split into 32 + 32 and then 16 + 16 for B."
  },
  {
    "q": "When B is released at the end, how far does the merging go?",
    "options": ["one merge: B's 16 KB and its free buddy become 32 KB; that block's buddy holds D", "back to 256 KB", "no merge", "two merges, up to 64 KB"],
    "answer": 0,
    "explain": "The new 32 KB block at 64 has D's 32 KB block at 96 as its buddy, so the merging stops."
  },
  {
    "q": "How much memory is free at the end?",
    "type": "numeric",
    "answer": 160,
    "tolerance": 0,
    "explain": "$\\underbrace{64}_{\\text{A's old block}} + \\underbrace{32}_{\\text{merged B}} + \\underbrace{64}_{\\text{beside C}} = 160$ KB."
  }
]
```

```quiz
[
  {
    "q": "Buddies are:",
    "options": ["the two halves of the same original block: same size and contiguous", "any two free blocks", "two blocks of the same size anywhere in memory", "a block and the process in it"],
    "answer": 0,
    "explain": "Slide 34."
  },
  {
    "q": "With 512 KB, what partition does a 25 KB process get?",
    "type": "numeric",
    "answer": 32,
    "tolerance": 0,
    "explain": "Slide 36: the smallest power of two that holds 25 KB."
  },
  {
    "q": "A freed block merges with its buddy when:",
    "options": ["the buddy is also free", "the buddy is allocated", "any neighbour is free", "always"],
    "answer": 0,
    "explain": "Slide 35. Merging continues up the chain until no further merging is possible."
  },
  {
    "q": "The buddy system eliminates internal fragmentation.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 35: blocks are powers of two, so a 25 KB request in a 32 KB block wastes 7 KB."
  },
  {
    "q": "A 2048 KB buddy system receives a 300 KB request first. How many splits happen?",
    "type": "numeric",
    "answer": 2,
    "tolerance": 0,
    "explain": "2048 → 1024 + 1024, then 1024 → 512 + 512. The 300 KB request takes a 512 KB block."
  }
]
```
