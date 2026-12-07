---
title: "Recall drill: Part 9 (closed book)"
minutes: 25
---

The final gives you no notes, so the Part 9 definitions, lists and procedures have to come out of memory. Produce each answer before you check it; the summary at the end is for the re-read afterwards.

## Definitions

```quiz
[
  {
    "type": "fill",
    "q": "Slide 3: complete the definition.",
    "code": "Deadlock occurs when all the members of a set of processes are ___ waiting for an event that only other members of the same set can cause.",
    "answer": ["blocked"],
    "explain": "See [deadlock and resources](#/comp4736-p9/deadlocks-and-resources)."
  },
  {
    "type": "fill",
    "q": "Slide 9: complete both definitions.",
    "code": "A ___ resource is one that can be taken away from the process owning it with no ill effects.\nA ___ resource cannot be taken away from its current owner without potentially causing failure.",
    "answer": ["preemptable", "nonpreemptable"],
    "explain": "Memory is preemptable; a Blu-ray recorder mid-burn is not."
  },
  {
    "type": "fill",
    "q": "Slide 72: complete the definition.",
    "code": "Safe state: There is some ___ in which every process can run to completion even if all of them suddenly request their ___ number of resources immediately.",
    "answer": ["scheduling order", "maximum"],
    "explain": "See [safe and unsafe states](#/comp4736-p9/safe-and-unsafe-states)."
  },
  {
    "type": "fill",
    "q": "Slide 97: complete the sentence.",
    "code": "Livelock is similar to deadlock in that it can stop all forward progress, but it is technically different since it involves processes that are not actually ___.",
    "answer": ["blocked"],
    "explain": "See [livelock and starvation](#/comp4736-p9/livelock-and-starvation)."
  },
  {
    "type": "text",
    "q": "What is a problem called in which a process never gets service even though it is not deadlocked?",
    "answer": ["starvation"],
    "explain": "Slide 103."
  },
  {
    "type": "text",
    "q": "What is the strategy of ignoring deadlocks called?",
    "answer": ["the ostrich algorithm", "ostrich algorithm", "ostrich"],
    "explain": "Slide 27: stick your head in the sand."
  }
]
```

## Lists in order

```quiz
[
  {
    "type": "reorder",
    "q": "Put slide 19's four conditions in the slide's order.",
    "lines": ["Mutual exclusion", "Hold and wait", "No preemption", "Circular wait"],
    "explain": "All four must hold for a resource deadlock."
  },
  {
    "type": "reorder",
    "q": "Put slide 25's four strategies in the slide's order.",
    "lines": ["Ignore the problem", "Detection and recovery", "Dynamic avoidance by careful resource allocation", "Prevention by negating one of the four conditions"],
    "explain": "Ostrich, detection, avoidance (banker's), prevention."
  },
  {
    "type": "reorder",
    "q": "Put slide 61's methods of recovery in the slide's order.",
    "lines": ["Preemption", "Rollback", "Killing processes"],
    "explain": "See [recovery](#/comp4736-p9/recovery)."
  },
  {
    "type": "reorder",
    "q": "Put the three steps of the detection algorithm (slide 45) in order.",
    "lines": ["Look for an unmarked process whose row of R is ≤ A", "If found, add its row of C to A, mark it, and go back", "If none exists, terminate: unmarked processes are deadlocked"],
    "explain": "See [detection with several resources](#/comp4736-p9/detection-multiple-resources)."
  },
  {
    "type": "reorder",
    "q": "Slide 94's numbering, lowest first.",
    "lines": ["Imagesetter", "Printer", "Plotter", "Tape drive", "CD-ROM drive"],
    "explain": "Requests must be made in increasing order."
  }
]
```

## Matches

```quiz
[
  {
    "type": "match",
    "q": "Match each condition to the prevention approach that attacks it (slide 95).",
    "pairs": [
      ["Mutual exclusion", "Spool everything"],
      ["Hold and wait", "Request all resources initially"],
      ["No preemption", "Take resources away"],
      ["Circular wait", "Order resources numerically"]
    ],
    "explain": "See [prevention](#/comp4736-p9/deadlock-prevention)."
  },
  {
    "type": "match",
    "q": "Match each symbol to its meaning.",
    "pairs": [
      ["E", "Resources in existence"],
      ["A", "Resources available"],
      ["C", "Current allocation matrix"],
      ["R", "Request matrix (or resources still needed)"]
    ],
    "explain": "Slides 42-44 and 85. Sum of column j of C plus Aj equals Ej."
  },
  {
    "type": "match",
    "q": "Match the arc to its meaning in a resource-allocation graph.",
    "pairs": [
      ["Square → circle", "The process holds the resource"],
      ["Circle → square", "The process is blocked waiting for the resource"],
      ["A cycle, one unit per resource", "Deadlock"]
    ],
    "explain": "See [resource-allocation graphs](#/comp4736-p9/resource-allocation-graphs)."
  }
]
```

## Quick calculations

```quiz
[
  {
    "q": "E = (4, 3), column sums of C = (4, 1). A = ?",
    "options": ["(0, 2)", "(8, 4)", "(4, 2)", "(0, 0)"],
    "answer": 0,
    "explain": "A = E − column sums of C = (4 − 4, 3 − 1)."
  },
  {
    "q": "8 units; Has 2, 3, 1 and Max 5, 4, 6. Free and the first process to fit?",
    "options": ["Free 2; the second process (needs 1)", "Free 2; the first process", "Free 6; any", "Free 0; none"],
    "answer": 0,
    "explain": "Free = 8 − 6 = 2. Needs 3, 1, 5. Only the second fits."
  },
  {
    "q": "Arm at 50, requests 45, 70, 10. SSF order?",
    "options": ["45, 70, 10", "45, 10, 70", "70, 45, 10", "10, 45, 70"],
    "answer": 0,
    "explain": "From 50: 45 (5). From 45: 70 is 25, 10 is 35, so 70. Then 10."
  }
]
```

## Part 9 on one page

| Topic | Key facts |
|---|---|
| Deadlock | All members blocked, each waiting for an event only another member can cause |
| Resources | Request, use, release; preemptable (memory) vs nonpreemptable (Blu-ray mid-burn) |
| Lock order | Same order: deadlock-free. Opposite orders: potential deadlock |
| Four conditions | Mutual exclusion, hold and wait, no preemption, circular wait: all must hold |
| Four strategies | Ignore (ostrich), detection and recovery, avoidance, prevention |
| RAG | Circle = process, square = resource; resource → process held, process → resource waiting; with one unit each, a cycle is a deadlock |
| Cycle search | Walk unmarked arcs keeping L; a node twice in L is a cycle; dead ends are removed |
| Matrices | E existing, A available, C allocated, R requests; ΣC + A = E; mark rows with R ≤ A and add C to A |
| Recovery | Preemption, rollback to a checkpoint, killing (a rerunnable process, maybe outside the cycle) |
| Trajectories | Right = A runs, up = B runs; regions where both hold a device are forbidden; the box I1-I2 × I5-I6 is unsafe |
| Safe state | Some order lets every process finish even at maximum demand; unsafe is not deadlocked |
| Banker's | Grant only if the result is safe; needs = Max − Has; rarely used in practice |
| Prevention | Spool; request everything initially; take away; number the resources |
| Other | Livelock: not blocked, no progress. Starvation: never served (priority, SSF); avoid with FCFS |
