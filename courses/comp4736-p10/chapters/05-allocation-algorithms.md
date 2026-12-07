---
title: "First, next, best, worst and quick fit"
minutes: 20
---

*"When a sorted list by address is used to keep track of memory, several algorithms can be used to allocate memory for a created process"* (slide 29): first fit, next fit, best fit, worst fit and quick fit. Every past final's Part 2 has had one question on these: a list of holes, three requests, and a table to fill in for four of the algorithms.

## First fit takes the first hole that is big enough (slide 30)

*"The memory manager scans along the list of segments until it finds a hole that is big enough. The hole is then broken up into two pieces, one for the process and one for the unused memory."* *"First fit is a fast algorithm because it searches as little as possible."*

![Before: OS, A, a large hole. After: B takes the bottom of the hole and the rest stays free (slide 30)](courses/comp4736-p10/figures/first-fit.png)

## Next, best and worst fit change where the search starts or what it keeps (slide 31)

- **Next fit** *"keeps track of where it is whenever it finds a suitable hole. The next time, it starts searching the list from the place where it left off last time, instead of always at the beginning, as first fit does."* It *"gives slightly worse performance than first fit."*
- **Best fit** *"searches the entire list, from beginning to end, and takes the smallest hole that is adequate."* It *"is slower than first fit because it must search the entire list every time it is called. It tends to fill up memory with tiny, useless holes."*
- **Worst fit** *"takes the largest available hole, so that the new hole will be big enough to be useful."*

Two details decide exam answers:

1. **Holes shrink.** After a 12 MB request takes 12 from a 20 MB hole, that hole is an 8 MB hole for every later request.
2. **Next fit starts at the hole it last used, not the one after it.** If that hole still has enough space left, the next request goes there again.

## Quick fit keeps a list per common size (slide 32)

*"Quick fit maintains separate lists for some of the more common sizes requested."*

![A table of pointers to lists of free 4 KB, 8 KB, 12 KB and 21 KB blocks (slide 32)](courses/comp4736-p10/figures/quick-fit.png)

A request for 8 KB takes the head of the 8 KB list with no search at all. The price, per Tanenbaum, is that merging a freed block with its neighbours is expensive, because the neighbours sit on different lists.

## On slide 20's memory, first fit and best fit disagree (slide 33)

*"If a block of size 2 is needed, first fit will allocate the hole at 5, but best fit will allocate the hole at 18."*

![The holes at 5 (first fit) and 18 (best fit) highlighted (slide 33)](courses/comp4736-p10/figures/first-best.png)

The holes are at 5 (3 units), 18 (2 units) and 29 (3 units). Worst fit wants the largest hole. Two are tied at 3 units, and the scan meets the one at 5 first.

```widget
fit-play
{ "preset": "slide 33: a block of 2", "predict": true }
```

## Three requests through all four algorithms

Holes in memory order: 6, 14, 9, 22, 5, 17 and 11 MB. Requests: 10, 8, then 13 MB. Decide each placement before the stepper shows it. For example, first fit sends 10 MB to the 14 MB hole, which then has 4 MB left.

```widget
fit-play
{ "preset": "seven holes, three requests", "predict": true }
```

The finished table:

| | 10 MB | 8 MB | 13 MB |
|---|---|---|---|
| First fit | 14 | 9 | 22 |
| Next fit | 14 | 9 | 22 |
| Best fit | 11 | 9 | 14 |
| Worst fit | 22 | 17 | 14 |

Worst fit's third answer is not the 22. After the 10 MB request it has only 12 MB left, so the largest hole for 13 MB is the 14.

## Practice with new numbers

Holes in memory order: 13, 5, 25, 8, 16, 30 and 7 MB. Requests: 15, 6, then 12 MB. Fill in the table on paper first, then step through.

```widget
fit-play
{ "predict": true, "data": {
  "name": "13, 5, 25, 8, 16, 30, 7",
  "intro": "Holes in memory order: 13, 5, 25, 8, 16, 30 and 7 MB. Requests arrive for 15, 6 and 12 MB, in that order.",
  "unit": "MB", "holes": [13, 5, 25, 8, 16, 30, 7], "requests": [15, 6, 12]
} }
```

```quiz
[
  {
    "type": "fill",
    "q": "First fit: which hole (by original size) gets each request?",
    "code": "15 MB → ___   6 MB → ___   12 MB → ___",
    "answer": ["25", "13", "16"],
    "explain": "15: 13 and 5 are too small, 25 fits. 6: 13 is the first that fits. 12: 13 has 7 left, 5 no, 25 has 10 left, 8 no, 16 fits."
  },
  {
    "type": "fill",
    "q": "Next fit:",
    "code": "15 MB → ___   6 MB → ___   12 MB → ___",
    "answer": ["25", "25", "16"],
    "explain": "15 goes to 25 (10 left) and the search stays there. 6 fits in those 10. 12: from the 25 (4 left), 8 no, 16 fits."
  },
  {
    "type": "fill",
    "q": "Best fit:",
    "code": "15 MB → ___   6 MB → ___   12 MB → ___",
    "answer": ["16", "7", "13"],
    "explain": "15: candidates 25, 16, 30, so 16. 6: candidates 13, 25, 8, 30, 7, so 7. 12: candidates 13, 25, 30, so 13."
  },
  {
    "type": "fill",
    "q": "Worst fit:",
    "code": "15 MB → ___   6 MB → ___   12 MB → ___",
    "answer": ["30", "25", "25"],
    "explain": "15 → 30 (15 left). 6 → 25 (19 left). 12 → the 25 again, with 19 free against the 30's 15."
  }
]
```

```quiz
[
  {
    "q": "----- searches the entire list, from beginning to end, and takes the smallest hole that is adequate.",
    "options": ["Best fit", "First fit", "Worst fit", "Next fit", "Quick fit"],
    "answer": 0,
    "explain": "Slide 31. A past-final item."
  },
  {
    "q": "What is the advantage of first fit over best fit?",
    "options": ["It is faster", "It wastes less memory", "It leaves no holes", "It keeps lists per size"],
    "answer": 0,
    "explain": "Slide 30: first fit searches as little as possible; best fit must search the entire list."
  },
  {
    "q": "Which algorithm tends to fill memory with tiny, useless holes?",
    "options": ["Best fit", "Worst fit", "First fit", "Quick fit"],
    "answer": 0,
    "explain": "Slide 31. It leaves the smallest possible remainder each time."
  },
  {
    "q": "Next fit starts each search:",
    "options": ["where the last search left off", "at the beginning of the list", "at the largest hole", "at the smallest hole"],
    "answer": 0,
    "explain": "Slide 31."
  },
  {
    "q": "Worst fit takes the largest hole so that:",
    "options": ["the new hole left over will be big enough to be useful", "the search is short", "memory stays sorted", "no hole is ever split"],
    "answer": 0,
    "explain": "Slide 31."
  },
  {
    "q": "On slide 33's memory, a block of size 2 is needed. Best fit allocates the hole at:",
    "type": "numeric",
    "answer": 18,
    "tolerance": 0,
    "explain": "The hole at 18 is exactly 2 units. First fit takes the hole at 5."
  }
]
```
