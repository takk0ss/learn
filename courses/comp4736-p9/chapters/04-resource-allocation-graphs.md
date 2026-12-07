---
title: Resource-allocation graphs
minutes: 15
---

A picture makes the four conditions checkable: draw who holds what and who waits for what, and a deadlock shows up as a cycle. The final has asked students to read one of these graphs, so learn which way the arrows point.

## Circles are processes, squares are resources (slide 20)

The graph has two kinds of nodes: **processes, shown as circles**, and **resources, shown as squares**. There are two kinds of arcs:

- **Resource → process**: *"the resource has previously been requested by, granted to, and is currently held by that process."*
- **Process → resource**: *"the process is currently blocked waiting for that resource."*

The arrow points toward whoever has the resource, or toward what the process is waiting for. For example, an arc from square R to circle A reads "A holds R"; an arc from circle B to square S reads "B wants S".

![(a) R → A: A holds R. (b) B → S: B is waiting for S. (c) D → U → C → T → D: deadlock (slide 21, Fig. 6-3)](courses/comp4736-p9/figures/rag-basics.png)

In (c), D waits for U, U is held by C, C waits for T, and T is held by D. That is a cycle, and with one unit of each resource a cycle is a deadlock: it is the circular wait condition drawn out.

## Three processes, three resources, two schedules (slides 22 to 24, Fig. 6-4)

| A | B | C |
|---|---|---|
| Request R | Request S | Request T |
| Request S | Request T | Request R |
| Release R | Release S | Release T |
| Release S | Release T | Release R |

Running A to completion, then B, then C, cannot deadlock, because there is no competition for resources. It also has no parallelism at all. A round-robin scheduler interleaves them instead:

![(d) the six requests in round-robin order; (e) to (j) the graph after each one, ending in the cycle A → S → B → T → C → R → A (slide 23)](courses/comp4736-p9/figures/rag-deadlock.png)

Step through it; predict mode asks what each request does.

```widget
rag-play
{ "preset": "slide 23: round robin, deadlock", "predict": true }
```

The OS knows each process's next request. If it had suspended B instead, the same requests end without deadlock:

![(k) A requests R, C requests T, A requests S, C requests R, A releases R, A releases S; (l) to (q) the graphs: C waits for R only until A releases it (slide 24)](courses/comp4736-p9/figures/rag-avoided.png)

```widget
rag-play
{ "preset": "slide 24: B suspended, no deadlock", "predict": true }
```

At step (o), C waits for R, held by A. But A is not waiting for anything, so there is no cycle, and A soon releases R. Choosing the order of grants to keep the graph cycle-free is the idea behind avoidance, later in the deck.

## Build a new graph

Four events on a new system with processes P and Q and resources X and Y, one unit each. Predict what each event draws.

```widget
rag-play
{ "predict": true, "data": {
  "name": "P, Q, X and Y",
  "intro": "Processes P and Q; resources X and Y, one unit each.",
  "nodes": { "P": ["p", 0, 0], "Q": ["p", 2, 0], "X": ["r", 0, 1], "Y": ["r", 2, 1] },
  "steps": [
    { "add": ["X>P"], "text": "P requests X, which is free: an arc X → P." },
    { "add": ["Y>Q"], "text": "Q requests Y, which is free: an arc Y → Q." },
    { "add": ["P>Y"], "text": "P requests Y. Q holds it, so P blocks: an arc P → Y.",
      "ask": ["P requests Y while Q holds it. Which arc is drawn?", "P → Y", ["Y → P", "That would mean P holds Y. P is waiting for it."], ["Q → Y", "Q already holds Y: that is the arc Y → Q."]] },
    { "add": ["Q>X"], "text": "Q requests X. P holds it, so Q blocks: an arc Q → X. The cycle P → Y → Q → X → P is a deadlock.",
      "ask": ["Q now requests X, which P holds. Is there a deadlock?", "Yes: P → Y → Q → X → P is a cycle", ["No: each process holds only one resource", "Each holds one and waits for the other's; with one unit each, a cycle is a deadlock."]] }
  ] } }
```

```quiz
[
  {
    "q": "A graph has the arcs Y → P, P → X, X → Q and Q → Y, where P and Q are circles and X and Y are squares. Which is true?",
    "options": ["P holds Y and wants X", "P holds X and wants Y", "X holds P", "Q holds X and wants Y"],
    "answer": 0,
    "explain": "Y → P: resource to process, so P holds Y. P → X: process to resource, so P waits for X. Q holds X and wants Y. It is a cycle."
  },
  {
    "q": "A graph has R → A and B → R only, one unit of R. Is there a deadlock?",
    "options": ["No: B waits, but A is not waiting for anything", "Yes"],
    "answer": 0,
    "explain": "No cycle. A will finish and release R, and then B gets it."
  },
  {
    "q": "In Fig. 6-4, after (h) A has requested S. How many arcs does the graph have?",
    "type": "numeric",
    "answer": 4,
    "tolerance": 0,
    "explain": "$\\underbrace{3}_{\\text{R → A, S → B, T → C}} + \\underbrace{1}_{\\text{A → S}} = 4$."
  }
]
```

```quiz
[
  {
    "q": "In a resource-allocation graph, resources are drawn as:",
    "options": ["squares", "circles", "triangles", "arcs"],
    "answer": 0,
    "explain": "Slide 20: processes as circles, resources as squares."
  },
  {
    "q": "An arc from a resource node to a process node means:",
    "options": ["the resource is currently held by that process", "the process is waiting for the resource", "the resource is free", "the process released the resource"],
    "answer": 0,
    "explain": "Slide 20: previously requested by, granted to, and currently held by that process."
  },
  {
    "q": "An arc from a process to a resource means the process is currently blocked waiting for that resource.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 20."
  },
  {
    "q": "In Fig. 6-3 (c), D → U → C → T → D. What does C hold?",
    "options": ["U", "T", "D", "nothing"],
    "answer": 0,
    "explain": "U → C: resource to process, so C holds U. C → T: C waits for T."
  },
  {
    "q": "Running A, then B, then C to completion in Fig. 6-4 has which drawback?",
    "options": ["no parallelism at all", "it deadlocks", "B starves", "it needs preemption"],
    "answer": 0,
    "explain": "Slide 22: no deadlock, because there is no competition for resources, but no parallelism either."
  },
  {
    "q": "In slide 24's ordering, what did the OS do differently?",
    "options": ["it did not run B", "it killed C", "it preempted R from A", "it gave every process all its resources at once"],
    "answer": 0,
    "explain": "With B suspended, A gets both R and S, finishes, and releases them; C then finishes, and B can run."
  }
]
```
