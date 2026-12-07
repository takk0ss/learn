---
title: Resource trajectories
minutes: 18
---

Avoidance means checking each request as it comes and refusing the ones that could lead to deadlock. Resource trajectories show why some free resources must still be refused. A past final's written part drew this graph and asked whether a process may enter one of its boxes.

## Each axis counts one process's instructions (slide 66, Fig. 6-8)

Two processes share a printer and a plotter:

- **Process A** requests the printer at I1 and the plotter at I2, and releases them at I3 and I4. The horizontal axis is the number of instructions A has executed.
- **Process B** needs the plotter from I5 to I7 and the printer from I6 to I8. The vertical axis is the number of instructions B has executed.

![Axes A and B with I1 to I4 on A and I5 to I8 on B; hatched regions; the path p → q → r → s → t; u (both processes finished) at the top right (slide 66)](courses/comp4736-p9/figures/trajectories.png)

A point is a joint state: how far each process has got. On one CPU only one process runs at a time, so the path moves **right** when A runs and **up** when B runs, never diagonally. For example, p → q is A running, q → r is B running, and r → s is A passing I1 and being granted the printer. At t, B reaches I5 and requests the plotter.

## Mutual exclusion forbids two regions (slide 68)

![Red box: both processes have the printer; green box: both have the plotter. The mutual exclusion rule makes it impossible to enter either region (slide 70)](courses/comp4736-p9/figures/trajectory-unsafe-box.png)

- Between I1 and I3, A holds the printer; between I6 and I8, B holds it. Where those overlap (I1-I3 across, I6-I8 up), **both processes have the printer**. The mutual exclusion rule makes it impossible to enter this region.
- Likewise I2-I4 across and I5-I7 up: **both have the plotter**.

The path can touch these regions but never cross into them: a request for a held device blocks the process, so the path cannot move that way.

## The box I1-I2 × I5-I6 is unsafe (slides 69 and 70)

Inside the box bounded by I1 and I2 on the sides and I5 and I6 top and bottom, A holds the printer and B holds the plotter. From there:

- moving right, A reaches I2 and requests the plotter, which B holds;
- moving up, B reaches I6 and requests the printer, which A holds.

*"If the system ever enters the box bounded by I1 and I2 on the sides and I5 and I6 top and bottom, it will eventually deadlock when it gets to the intersection of I2 and I6."* The box is not forbidden, since nobody holds the same device. It is **unsafe**: every path out of it runs into a forbidden region. The circular wait is drawn on the graph.

## At t, B must be refused the free plotter (slide 71)

![From t, the safe path runs right along I5 until past I4, then up to u (slide 71)](courses/comp4736-p9/figures/trajectory-safe-path.png)

*"At point t the only safe thing to do is run process A until it gets to I4. Beyond that, any trajectory to u will do."* So at t the OS refuses B's request for the plotter even though the plotter is free, and suspends B. Granting it would step into the unsafe box.

Step through the slide's safe path, then the same start with B granted the plotter. The widget shades the forbidden regions and works out the unsafe one from the device spans.

```widget
trajectory-play
{ "preset": "slide 71: the safe path", "predict": true }
```

```widget
trajectory-play
{ "preset": "grant B the plotter at t: deadlock", "predict": true }
```

## Swap A's devices and the unsafe box disappears

Suppose A takes the **plotter** first (I1 to I3) and the printer second (I2 to I4), while B is unchanged. The box I1-I2 × I5-I6 now lies inside the forbidden plotter region: at t, A holds the plotter, so B's request simply blocks, and the box cannot be entered at all. Both processes take the plotter first, so no circular wait can form and there is no unsafe region anywhere. Pick "both take the plotter first" in the menu above and step through it.

Reading a trajectory question comes down to three checks:

1. At the point in question, which device does each process hold? A holds a device between its request and release marks on the A axis; B likewise on the B axis.
2. Is the box forbidden (both would hold the same device), unsafe (each holds one device and will want the other's), or safe?
3. Answer with the reason: a forbidden box cannot be entered at all; an unsafe box can be entered but leads to deadlock; neither may be entered by a careful OS.

## Read three new trajectories

```quiz
[
  {
    "q": "Slide 66's processes, A at I3 + 1 (past I3, before I4), B at I5 (requesting the plotter). Which device does A hold?",
    "options": ["the plotter only", "the printer only", "both", "neither"],
    "answer": 0,
    "explain": "A released the printer at I3 and holds the plotter from I2 to I4. B must wait for the plotter until I4."
  },
  {
    "q": "A uses the printer from I1 to I2 and the plotter from I3 to I4 (it never holds both). B uses the plotter from I5 to I7 and the printer from I6 to I8. Is there an unsafe region?",
    "options": ["No: A never holds one device while wanting the other", "Yes, between I1 and I2", "Yes, between I3 and I4"],
    "answer": 0,
    "explain": "A releases the printer before it asks for the plotter, so hold and wait never happens for A. No circular wait can form."
  },
  {
    "q": "In slide 66, the path is at a point where A has passed I1 but not I2, and B has passed I5 but not I6. What will happen?",
    "options": ["Deadlock at the corner of I2 and I6", "A finishes first", "B finishes first", "Nothing: the box is safe"],
    "answer": 0,
    "explain": "That is the unsafe box: A holds the printer, B holds the plotter, and each will request the other's."
  }
]
```

```quiz
[
  {
    "q": "On a single processor, a resource trajectory can move:",
    "options": ["only horizontally or vertically", "diagonally when both run", "only diagonally", "backwards when a process blocks"],
    "answer": 0,
    "explain": "Slide 67: one process runs at a time. Right is A running, up is B running."
  },
  {
    "q": "The region where both processes would have the printer can be entered if the OS allows it.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 68: the mutual exclusion rule makes it impossible to enter this region."
  },
  {
    "q": "If the system enters the box bounded by I1 and I2 on the sides and I5 and I6 top and bottom, it will eventually deadlock at:",
    "options": ["the intersection of I2 and I6", "the intersection of I1 and I5", "u", "the intersection of I4 and I8"],
    "answer": 0,
    "explain": "Slide 70. A then wants the plotter and B wants the printer, and each holds what the other wants."
  },
  {
    "q": "At point t, what is the only safe thing to do?",
    "options": ["Run process A until it gets to I4", "Grant B the plotter", "Run B until I8", "Kill A"],
    "answer": 0,
    "explain": "Slide 71. Beyond I4, any trajectory to u will do."
  },
  {
    "q": "At t, the plotter is free. Why may the OS still refuse it to B?",
    "options": ["Granting it enters an unsafe region", "B already holds the printer", "The plotter is preemptable", "B has finished"],
    "answer": 0,
    "explain": "Avoidance refuses requests that lead to unsafe states, even when the resource is free."
  },
  {
    "q": "In slide 66, what does the point u mean?",
    "options": ["Both processes finished", "Deadlock", "B requests the printer", "A requests the plotter"],
    "answer": 0,
    "explain": "u is at the top right: both have executed all their instructions."
  }
]
```
