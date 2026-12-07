---
title: "Mock final: Part 9"
minutes: 30
---

Part 9 in the final's format: Part 1 is T/F and MCQ, one fact each; Part 2 is written answers and matrix work. Closed book, so answer every item before opening its explanation. The real past-final questions are in the Final module; these are new questions on the same slides.

## Part 1: true/false and multiple choice

```quiz
[
  {
    "q": "Deadlock occurs when all the members of a set of processes are blocked waiting for an event that only other members of the same set can cause.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 3. See [deadlock and resources](#/comp4736-p9/deadlocks-and-resources)."
  },
  {
    "q": "A nonpreemptable resource:",
    "options": ["cannot be taken away from its owner without potentially causing failure", "can be taken away with no ill effects", "is always memory", "can never cause deadlock"],
    "answer": 0,
    "explain": "Slide 9."
  },
  {
    "q": "Which resource did slide 10 preempt to avoid a deadlock?",
    "options": ["memory", "the printer", "the Blu-ray recorder", "the scanner"],
    "answer": 0,
    "explain": "B's memory was taken by swapping B out and A in; A then printed and released the printer."
  },
  {
    "q": "Process A runs down(&r1); down(&r2); and process B runs down(&r2); down(&r1);. This code:",
    "options": ["can deadlock", "never deadlocks", "always deadlocks", "busy waits"],
    "answer": 0,
    "explain": "Fig. 6-2 (b): a potential deadlock, if the scheduler switches between A's two downs. See [lock order](#/comp4736-p9/lock-order)."
  },
  {
    "q": "\"Processes currently holding resources that were granted earlier can request new resources.\" This is:",
    "options": ["Hold and wait", "Mutual exclusion", "No preemption", "Circular wait"],
    "answer": 0,
    "explain": "Slide 19. See [the four conditions](#/comp4736-p9/four-conditions)."
  },
  {
    "q": "If the circular wait condition does not hold, a resource deadlock can still occur.",
    "type": "tf",
    "answer": false,
    "explain": "All four conditions must hold."
  },
  {
    "q": "\"Dynamic avoidance by careful resource allocation\" is which strategy?",
    "options": ["the third", "the first", "the second", "the fourth"],
    "answer": 0,
    "explain": "Slide 25: ignore, detection and recovery, avoidance, prevention."
  },
  {
    "q": "Engineers accept the ostrich algorithm when:",
    "options": ["deadlocks are rare, e.g. once every five years", "deadlocks are frequent", "there is only one CPU", "all resources are preemptable"],
    "answer": 0,
    "explain": "Slide 27."
  },
  {
    "q": "In a resource-allocation graph, an arc from process P to resource X means:",
    "options": ["P is blocked waiting for X", "P holds X", "X is free", "P released X"],
    "answer": 0,
    "explain": "Slide 20. See [resource-allocation graphs](#/comp4736-p9/resource-allocation-graphs)."
  },
  {
    "q": "The arcs are T → A, A → U, U → B, B → T (A, B circles; T, U squares). Which is true?",
    "options": ["A holds T and wants U", "A holds U and wants T", "B holds T and wants U", "T holds A"],
    "answer": 0,
    "explain": "T → A: A holds T. A → U: A wants U. B holds U and wants T. A cycle: deadlock."
  },
  {
    "q": "In slide 29's seven-process system, process B is deadlocked.",
    "type": "tf",
    "answer": false,
    "explain": "B waits for T, held by E, but B is not in the cycle D → T → E → V → G → U → D. Only D, E and G are deadlocked. See [detection with one resource](#/comp4736-p9/detection-one-resource)."
  },
  {
    "q": "In slide 31's algorithm, the graph contains a cycle when:",
    "options": ["a node appears in L two times", "L is empty", "a node has no outgoing arcs", "every arc is marked"],
    "answer": 0,
    "explain": "Step 2."
  },
  {
    "q": "E = (3, 2, 4) and the columns of C sum to (2, 2, 1). What is A?",
    "options": ["(1, 0, 3)", "(5, 4, 5)", "(1, 2, 3)", "(3, 2, 4)"],
    "answer": 0,
    "explain": "A = E − column sums of C. See [detection with several resources](#/comp4736-p9/detection-multiple-resources)."
  },
  {
    "q": "In the detection algorithm, a process is chosen when its row of R is ≤ A in every column.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 45, step 1."
  },
  {
    "q": "Which is a method of recovery from deadlock?",
    "options": ["Rollback", "Spooling", "Numbering the resources", "Requesting all resources initially"],
    "answer": 0,
    "explain": "Slide 61: preemption, rollback, killing processes. The others are prevention. See [recovery](#/comp4736-p9/recovery)."
  },
  {
    "q": "It is best to kill a process that:",
    "options": ["can be rerun from the beginning with no ill effects", "updates a database", "holds the most resources", "started first"],
    "answer": 0,
    "explain": "Slide 64: a compilation, for example."
  },
  {
    "q": "In a resource trajectory on one CPU, the path can move diagonally.",
    "type": "tf",
    "answer": false,
    "explain": "Only one process runs at a time. See [resource trajectories](#/comp4736-p9/resource-trajectories)."
  },
  {
    "q": "In slide 66, the box between I1 and I2 (A) and I5 and I6 (B) is:",
    "options": ["unsafe", "forbidden by mutual exclusion", "safe", "where both processes finish"],
    "answer": 0,
    "explain": "Slide 70: entering it leads to deadlock at the intersection of I2 and I6."
  },
  {
    "q": "An unsafe state is a deadlocked state.",
    "type": "tf",
    "answer": false,
    "explain": "Unsafe only means no guarantee can be given. See [safe and unsafe states](#/comp4736-p9/safe-and-unsafe-states)."
  },
  {
    "q": "10 units: A has 2 of 7, B has 3 of 5, C has 1 of 4. Free is 4. Is the state safe?",
    "options": ["Yes: B can finish first, then the others", "Yes: A can finish first", "No"],
    "answer": 0,
    "explain": "Needs: A 5, B 2, C 3. Only B fits Free 4 → Free 4 + 3 = 7. Then A (5) and C (3) both fit, in either order."
  },
  {
    "q": "In the banker's algorithm, a request that leads to an unsafe state is:",
    "options": ["postponed", "granted", "denied forever", "granted and the process killed later"],
    "answer": 0,
    "explain": "Slide 79. See [the banker's algorithm](#/comp4736-p9/bankers-algorithm)."
  },
  {
    "q": "For the multiple-resource banker's algorithm, R holds:",
    "options": ["the resources each process may still need", "the resources each process holds", "the existing resources", "the available resources"],
    "answer": 0,
    "explain": "Slide 85: \"Resources still needed\", Max − C."
  },
  {
    "q": "Spooling printer output prevents deadlock by attacking:",
    "options": ["Mutual exclusion", "Hold and wait", "No preemption", "Circular wait"],
    "answer": 0,
    "explain": "Slide 89. See [prevention](#/comp4736-p9/deadlock-prevention)."
  },
  {
    "q": "With resources numbered 1 to 5, a process holding resource 3 may request resource 2.",
    "type": "tf",
    "answer": false,
    "explain": "All requests must be made in numerical order."
  },
  {
    "q": "Livelock differs from deadlock because:",
    "options": ["the processes are not actually blocked", "it involves only one process", "it cannot stop progress", "it needs preemptable resources"],
    "answer": 0,
    "explain": "Slide 97. See [livelock and starvation](#/comp4736-p9/livelock-and-starvation)."
  },
  {
    "q": "SSF disk scheduling can lead to:",
    "options": ["starvation", "deadlock", "livelock", "thrashing"],
    "answer": 0,
    "explain": "Slide 103: far requests may never be served while new ones arrive near the arm."
  },
  {
    "q": "Arm at 30; requests 10, 35, 50, 28. Which cylinder does SSF serve first?",
    "options": ["28", "35", "10", "50"],
    "answer": 0,
    "explain": "|30 − 28| = 2 beats |30 − 35| = 5."
  }
]
```

## Part 2: written answers

```quiz
[
  {
    "type": "free",
    "q": "Name and define the four conditions that must hold for a resource deadlock.",
    "model": "Mutual exclusion: each resource is either currently assigned to exactly one process or is available. Hold and wait: processes currently holding resources granted earlier can request new resources. No preemption: resources previously granted cannot be forcibly taken away; they must be explicitly released by the process holding them. Circular wait: there must be a circular list of two or more processes, each waiting for a resource held by the next member of the chain.",
    "points": ["Mutual exclusion, defined", "Hold and wait, defined", "No preemption, defined", "Circular wait, defined"],
    "rows": 5,
    "explain": "Slide 19."
  },
  {
    "type": "free",
    "q": "Resources: R1 has 3 units, R2 has 2, R3 has 2. P1 holds 1 R1 and 1 R2 and requests 1 R3. P2 holds 1 R1 and 2 R3 and requests 1 R2. P3 holds 1 R1 and 1 R2 and requests 1 R1. Write E, C, R and A, and say whether there is a deadlock. If not, give an order.",
    "model": "E = (3, 2, 2). C: P1 (1, 1, 0), P2 (1, 0, 2), P3 (1, 1, 0). R: P1 (0, 0, 1), P2 (0, 1, 0), P3 (1, 0, 0). Column sums of C = (3, 2, 2), so A = (0, 0, 0). No row of R fits A = (0, 0, 0): every process waits for something nobody will release. All three are deadlocked.",
    "points": ["E = (3, 2, 2)", "C and R rows correct", "A = E − column sums = (0, 0, 0)", "No row fits: P1, P2 and P3 are deadlocked"],
    "rows": 6,
    "explain": "Slides 42-45: A = E − sum of C; mark rows that fit; unmarked processes are deadlocked."
  },
  {
    "type": "free",
    "q": "12 units of one resource. P has 4 of a maximum 8, Q has 3 of 5, R has 2 of 9. Is the state safe? Show the free count at each step. Then say whether a request by R for 2 more units should be granted.",
    "model": "Free = 12 − (4 + 3 + 2) = 3. Needs: P 4, Q 2, R 7. Q fits (2 ≤ 3): Free = 3 + 3 = 6. P fits (4 ≤ 6): Free = 6 + 4 = 10. R fits (7 ≤ 10): safe, order Q, P, R. If R gets 2 more: R has 4 of 9, Free = 1, needs P 4, Q 2, R 5: nothing fits, so the state would be unsafe and the request should be postponed.",
    "points": ["Free = 3", "Q, then P, then R, with free 6 and 10", "Safe", "After R's request Free = 1 and nothing fits: unsafe, postpone"],
    "rows": 6,
    "explain": "Slides 72-83."
  },
  {
    "type": "free",
    "q": "In slide 66's trajectory, B reaches I5 (point t) and requests the plotter while A is between I1 and I2. Should the OS grant it? Explain using the regions of the graph.",
    "model": "No. At t, A holds the printer (A is past I1). Granting the plotter would move the path into the box I1-I2 × I5-I6, where A holds the printer and B holds the plotter. From there A will request the plotter at I2 and B the printer at I6, and each holds what the other wants: the system deadlocks at the intersection of I2 and I6. The box is unsafe. The OS should suspend B and run A until it passes I4; after that any path to u is fine.",
    "points": ["A holds the printer at t", "Granting enters the box I1-I2 × I5-I6", "Each would then want the other's device: deadlock at I2, I6", "Unsafe, so no; run A past I4 first"],
    "rows": 5,
    "explain": "Slides 69-71."
  },
  {
    "type": "free",
    "q": "Explain the difference between deadlock, livelock and starvation, with an example of each.",
    "model": "Deadlock: every process in a set is blocked waiting for an event only another member can cause, e.g. A holds the scanner and wants the Blu-ray while B holds the Blu-ray and wants the scanner. Livelock: processes are not blocked and keep acting, but make no progress, e.g. the polite processes that each release their lock, wait the same fixed time and re-acquire it forever. Starvation: a process is never served although it is not deadlocked, because the allocation policy keeps favouring others, e.g. SSF serving requests near the arm while a far cylinder waits.",
    "points": ["Deadlock: all blocked, waiting on each other, with example", "Livelock: not blocked, no progress, with example", "Starvation: never served, not deadlocked, policy-caused, with example"],
    "rows": 6,
    "explain": "Slides 3, 97 and 103."
  }
]
```
