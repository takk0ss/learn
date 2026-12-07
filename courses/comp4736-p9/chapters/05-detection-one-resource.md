---
title: Detection with one resource of each type
minutes: 15
---

Detection and recovery lets deadlocks happen and then finds them. When there is only one resource of each type, finding them means finding a cycle in the resource-allocation graph, and slide 31 gives a step-by-step way to do it.

## With one unit per type, a cycle is a deadlock (slides 29 and 30)

*"There is only one resource of each type,"* for example one printer, one scanner, one Blu-ray recorder, one plotter and one tape drive. The system on slide 29:

1. Process A holds R and wants S.
2. Process B holds nothing but wants T.
3. Process C holds nothing but wants S.
4. Process D holds U and wants S and T.
5. Process E holds T and wants V.
6. Process F holds W and wants S.
7. Process G holds V and wants U.

**Is it deadlocked?** Build the graph one process at a time:

```widget
rag-play
{ "preset": "slides 29-30: is it deadlocked?", "predict": true }
```

![(a) the resource graph of the seven processes; (b) the cycle extracted from it: D → T → E → V → G → U → D (slide 30, Fig. 6-5)](courses/comp4736-p9/figures/rag-cycle.png)

The cycle D → T → E → V → G → U → D means **D, E and G are deadlocked**. The others are not. S has no outgoing arc, so nobody holds it: it can be given to A, C or F, which then finish and release what they hold. B waits for T, which E holds, so B is stuck behind the deadlock but is not part of the cycle; killing one of D, E or G would free it.

## The algorithm follows arcs and keeps the path in L (slide 31)

*"For each node, N in the graph, perform following five steps with N as starting node."*

1. Initialize L to the empty list, and designate all arcs as unmarked.
2. Add the current node to the end of L, and check whether it now appears in L two times. If so, the graph contains a cycle (listed in L) and the algorithm terminates.
3. From the given node, see whether there are any unmarked outgoing arcs. If so, go to step 4; if not, go to step 5.
4. Pick an unmarked outgoing arc at random and mark it. Then follow it to the new current node and go to step 2.
5. If this is the initial node, the graph does not contain cycles (from it) and the algorithm terminates. Otherwise it is a dead end: remove it and go back to the previous node.

L is the path walked so far, and a marked arc is one already tried from this start node. For example, from R the walk goes R, A, S, and S has no outgoing arcs, so it is a dead end. The walk backs up to A, which has no other arcs, then to R, and the search from R ends with no cycle.

## Slides 32 to 41 trace it from R, A, then B

The arcs are tried in the order the slide picks them; at D, the arc to S comes before the arc to T. Step through the trace; predict mode asks what to do at each dead end and at the repeat.

```widget
rag-play
{ "preset": "slides 31-41: the detection algorithm", "predict": true }
```

From B the path runs B, T, E, V, G, U, D, then S. S is a dead end, so the walk backs up to D and takes D's other arc, to T. T is already in L, so L = [B, **T, E, V, G, U, D, T**] and the algorithm stops. The cycle is the part of L from the first T onward. B is in L only because the walk started there.

## Search a new graph

A smaller graph: R → A, A → S, S → B, B → T, B → U, U → C, C → S, with arcs tried in that order, starting from R. Predict each dead end and the repeat.

```widget
rag-play
{ "predict": true, "data": {
  "name": "seven arcs from R",
  "intro": "A new graph. Start at R and follow slide 31's steps; arcs are tried in the order listed.",
  "mode": "dfs",
  "nodes": { "R": ["r", 0, 0], "A": ["p", 1, 0], "S": ["r", 2, 0], "B": ["p", 3, 0], "T": ["r", 4, 0], "U": ["r", 3, 1], "C": ["p", 2, 1] },
  "arcs": ["R>A", "A>S", "S>B", "B>T", "B>U", "U>C", "C>S"],
  "starts": ["R"]
} }
```

```quiz
[
  {
    "q": "In that graph, which processes are deadlocked?",
    "options": ["B and C", "A, B and C", "A only", "none"],
    "answer": 0,
    "explain": "The cycle is S → B → U → C → S: B holds S and wants U; C holds U and wants S. A waits for S, held by B, so it is stuck but not in the cycle."
  },
  {
    "q": "Starting from R in that graph, how many nodes does L hold when the repeat is found (counting the repeat)?",
    "type": "numeric",
    "answer": 7,
    "tolerance": 0,
    "explain": "L = [R, A, S, B, U, C, S]: $\\underbrace{6}_{\\text{distinct}} + \\underbrace{1}_{\\text{repeated S}} = 7$. T was added and then removed as a dead end."
  },
  {
    "q": "A graph's only arcs are R → A, A → S, S → B. Starting from R, what does the algorithm report?",
    "options": ["No cycle from R", "A cycle R → A → S → B", "A dead end at R"],
    "answer": 0,
    "explain": "B has no outgoing arcs: dead end, back up to S, then A, then R. R is the start node with nothing left, so no cycle starts from R."
  }
]
```

```quiz
[
  {
    "q": "In slide 29's system, which processes are deadlocked?",
    "options": ["D, E and G", "All seven", "A, C and F", "B only"],
    "answer": 0,
    "explain": "They form the cycle D → T → E → V → G → U → D. S is free, so A, C or F can get it and finish."
  },
  {
    "q": "In slide 31's algorithm, what does it mean when a node appears in L two times?",
    "options": ["The graph contains a cycle", "The node is a dead end", "The node is free", "The algorithm must restart"],
    "answer": 0,
    "explain": "Step 2: the graph contains a cycle, listed in L, and the algorithm terminates."
  },
  {
    "q": "What does step 5 do at a node that is not the start node and has no unmarked outgoing arcs?",
    "options": ["Removes it from L and goes back to the previous node", "Reports no cycle", "Marks every arc", "Adds it to L again"],
    "answer": 0,
    "explain": "It is a dead end: remove it and go back."
  },
  {
    "q": "In the trace from B (slide 40), L ends as [B, T, E, V, G, U, D, T]. Which node is the repeat?",
    "options": ["T", "B", "D", "S"],
    "answer": 0,
    "explain": "T appears twice. The cycle is T → E → V → G → U → D → T."
  },
  {
    "q": "With one resource of each type, a cycle in the resource-allocation graph means a deadlock.",
    "type": "tf",
    "answer": true,
    "explain": "Each resource in the cycle is held by one process that waits for the next. With several units of a type, a cycle is not enough: the next lesson uses matrices."
  }
]
```
