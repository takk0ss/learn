---
title: Safe and unsafe states
minutes: 15
---

The trajectory picture works for two processes and two devices. For any number of processes, avoidance uses a test on the current state: is there still some order in which everyone can finish? If yes, the state is safe.

## A safe state guarantees every process can finish (slide 72)

- **State**: the E, A, C and R matrices.
- **Safe state**: *"There is some scheduling order in which every process can run to completion even if all of them suddenly request their maximum number of resources immediately."*

*"When a process requests a resource the system must decide if resource should be granted."* From a safe state, *"the system can guarantee that all processes will finish. From an unsafe state, no such guarantee can be given."*

An **unsafe state is not a deadlock**. Nobody is blocked yet, and processes may release resources early or never ask for their maximum, in which case all of them still finish. Unsafe means only that the OS can no longer promise it.

:::warn A past-final trap
"Which statement is FALSE?" with options such as "a safe state is not deadlocked", "a deadlocked state is unsafe", "an unsafe state may lead to deadlock" and **"all unsafe states lead to deadlocks"**. The last one is false.
:::

## Each process has, may need up to a maximum, and needs the difference

With a single resource type, each process is a pair **Has / Max**, and what it still needs is **Max − Has**. Free is the total minus everything held. For example, slide 74's state (a) with 10 units:

$$\text{Free} = \underbrace{10}_{\text{total}} - (\underbrace{3}_{A} + \underbrace{2}_{B} + \underbrace{2}_{C}) = 3$$

and the needs are A 9 − 3 = 6, B 4 − 2 = 2, C 7 − 2 = 5.

To test safety, look for a process whose need fits in Free, pretend it gets the need, runs to its maximum, finishes and returns everything, and repeat. If every process can be finished this way, the state is safe, and the order found is a safe sequence.

## State (a) is safe (slides 73 to 75, Fig. 6-9)

![(a) Free 3: B runs. (b) B has 4/4, Free 1. (c) B done, Free 5: C runs. (d) C has 7/7, Free 0. (e) C done, Free 7: A can run (slide 75)](courses/comp4736-p9/figures/safe-state-a.png)

Only B's need, 2, fits in 3. B finishes and returns 4, so Free = 1 + 4 = 5. C needs 5: it fits, finishes and returns 7. A needs 6 ≤ 7. The safe sequence is **B, C, A**.

```widget
safety-play
{ "preset": "slides 73-75: state (a) is safe", "predict": true }
```

## Granting A one more unit makes it unsafe (slides 76 to 78, Fig. 6-10)

Now A requests and gets one more unit: A has 4 of 9, and Free = 10 − (4 + 2 + 2) = 2. B can still finish (it needs 2), which brings Free to 4. But then A needs 9 − 4 = 5 and C needs 7 − 2 = 5, and 4 is not enough for either. *"Demonstration that the state in (b) is not safe. A's request should not have been granted."*

```widget
safety-play
{ "preset": "slides 76-78: A got one more, unsafe", "predict": true }
```

The single unit given to A was enough to remove every safe order. Avoidance would have made A wait, even though a unit was free, exactly as the trajectory OS made B wait at t.

## Test two new states

12 units in total. P has 5 of a maximum 10, Q has 2 of 4, R has 2 of 9. Decide whether the state is safe, then step through.

```widget
safety-play
{ "predict": true, "data": {
  "name": "P, Q, R with 12 units",
  "mode": "banker", "source": "12 units: P has 5 of 10, Q 2 of 4, R 2 of 9",
  "procs": ["P", "Q", "R"], "total": 12, "has": [5, 2, 2], "max": [10, 4, 9]
} }
```

```quiz
[
  {
    "q": "In the state above (P 5/10, Q 2/4, R 2/9, 12 units), what is Free?",
    "type": "numeric",
    "answer": 3,
    "tolerance": 0,
    "explain": "$\\underbrace{12}_{\\text{total}} - (5 + 2 + 2) = 3$."
  },
  {
    "q": "From that state, R asks for 2 more units. If they were granted (R 4/9, Free 1), would the state be safe?",
    "options": ["No: no process's need fits in 1", "Yes: Q, P, R"],
    "answer": 0,
    "explain": "Needs would be P 5, Q 2, R 5, and Free 1. Nothing fits, so the request must wait."
  },
  {
    "q": "8 units: X has 2 of 6, Y has 3 of 4, Z has 1 of 5. Is it safe, and in what order?",
    "options": ["Safe: Y, X, Z", "Safe: X, Y, Z", "Unsafe"],
    "answer": 0,
    "explain": "Free = 8 − 6 = 2. Y needs 1: finishes, Free = 2 + 3 = 5. X needs 4: Free = 5 + 2 = 7. Z needs 4: fits."
  }
]
```

```quiz
[
  {
    "q": "A safe state is one in which:",
    "options": ["there is some order in which every process can run to completion even if all request their maximum immediately", "no process holds any resource", "every process can run at once", "no process has requested anything"],
    "answer": 0,
    "explain": "Slide 72, word for word."
  },
  {
    "q": "Which statement is FALSE?",
    "options": ["All unsafe states lead to deadlocks", "A safe state is not deadlocked", "A deadlocked state is unsafe", "An unsafe state may lead to a deadlock"],
    "answer": 0,
    "explain": "From an unsafe state, no guarantee can be given; that is not the same as a certain deadlock. A past-final item."
  },
  {
    "q": "In slide 74's state (a), how many units does C still need?",
    "type": "numeric",
    "answer": 5,
    "tolerance": 0,
    "explain": "Max − Has = 7 − 2 = 5."
  },
  {
    "q": "What is the safe sequence for state (a)?",
    "options": ["B, C, A", "A, B, C", "C, B, A", "none: it is unsafe"],
    "answer": 0,
    "explain": "Slide 75: B (2 ≤ 3), then C (5 ≤ 5), then A (6 ≤ 7)."
  },
  {
    "q": "After A gets one more unit (slide 77), Free is 2. After B finishes, Free is:",
    "type": "numeric",
    "answer": 4,
    "tolerance": 0,
    "explain": "Slide 78: 10 − (4 + 2) = 4. A and C both need 5, so neither can be guaranteed to finish."
  },
  {
    "q": "In slides 76-78, what should the OS have done with A's request?",
    "options": ["Not granted it", "Granted it", "Killed A", "Preempted B"],
    "answer": 0,
    "explain": "\"A's request should not have been granted.\" It led from a safe to an unsafe state."
  }
]
```
