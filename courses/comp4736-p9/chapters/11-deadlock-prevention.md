---
title: "Prevention: attacking each condition"
minutes: 14
---

Avoidance needs to know every process's future needs, which real systems rarely do. Prevention takes another route: design the system so that one of the four conditions can never hold, and then deadlock is impossible by construction. The deck attacks each condition in turn.

## Attack mutual exclusion: spool (slide 89)

*"If no resource were ever assigned exclusively to a single process, we would never have deadlocks."* Read-only data is the easy case: any number of processes can read it at once. But *"allowing two processes to write on the printer at the same time will lead to chaos."*

**Solution**: *"By spooling printer output, several processes can generate output at the same time."* For example, three processes each write their output to a spool file, and only the printer daemon ever uses the printer itself. No process waits for the printer, so none can deadlock over it. The weakness is that not every resource can be spooled, and the spool disk itself is a resource processes can fight over.

## Attack hold and wait: request everything first (slides 90 and 91)

*"Require processes to request all their resources before starting execution. If everything is available, the process will be allocated whatever it needs and can run to completion. If one or more resources are busy, nothing will be allocated and the process will just wait."* A process that waits holds nothing, so it cannot block anyone.

Problems:

- *"Many processes do not know how many resources they will need until they have started running."*
- *"Resources will not be used optimally"*: they are tied up for the whole run, even when other processes could be using them.

For example, a job that reads tapes for an hour and then prints for one minute would hold the printer for the whole hour.

A variant: *"require a process requesting a resource to first temporarily release all the resources it currently holds. Then it tries to get everything it needs all at once."*

## Attack no preemption: take resources away (slide 92)

*"This is not a very attractive option."* Consider a process using a printer: let it go halfway through its job, then forcibly take the printer away, and the results can be unpredictable. Preemption works only for resources like memory that can be saved and restored, which are not the ones that deadlock.

## Attack circular wait: number the resources (slides 93 and 94)

The first idea: *"A process is entitled only to a single resource at any moment. If it needs a second one, it must release the first one."* **Problem**: a process that copies a huge file from a tape to a printer needs both at once, so this restriction is unacceptable.

The idea that works is a **global numbering** of all resources: *"Processes can request resources whenever they want to, but all requests must be made in numerical order. The resulting resource graph is cycle-free."*

![1. Imagesetter, 2. Printer, 3. Plotter, 4. Tape drive, 5. CD-ROM drive. A deadlock would need A holding i to request j while B holding j requests i; either way one of them asks downward, which is forbidden (slide 94)](courses/comp4736-p9/figures/numbered-resources.png)

*"A process may request first a printer (2) and then a tape drive (4), but it may not request first a plotter and then a printer (2)."* The slide writes the plotter as (4); in its own list the plotter is number 3, and either way the request goes downward.

Why no cycle can form: suppose A holds resource i and wants j, while B holds j and wants i. If i < j, B is asking for a lower number than one it holds, which is forbidden. If i > j, A is. Either way the circle cannot close. Lesson 2's fix, both processes taking resource 1 before resource 2, is this rule with two resources.

## The four conditions and their attacks (slide 95)

| Condition | Approach |
|---|---|
| Mutual exclusion | Spool everything |
| Hold and wait | Request all resources initially |
| No preemption | Take resources away |
| Circular wait | Order resources numerically |

## Check four request sequences against the numbering

Slide 94's numbering: 1 imagesetter, 2 printer, 3 plotter, 4 tape drive, 5 CD-ROM drive.

```quiz
[
  {
    "q": "A process requests the plotter, then the CD-ROM drive. Allowed?",
    "options": ["Yes", "No"],
    "answer": 0,
    "explain": "3 then 5: increasing order."
  },
  {
    "q": "A process holds the tape drive (4) and requests the imagesetter (1). Allowed?",
    "options": ["No", "Yes"],
    "answer": 0,
    "explain": "4 then 1 goes downward. It must release the tape drive first, or have requested the imagesetter before it."
  },
  {
    "q": "P takes the printer, then the tape drive. Q takes the plotter, then the tape drive. Can they deadlock?",
    "options": ["No", "Yes"],
    "answer": 0,
    "explain": "Both request upward (2 → 4 and 3 → 4). Whoever gets the tape drive finishes; the other waits holding a lower-numbered resource nobody else wants."
  },
  {
    "q": "A batch job needs the printer for its whole 2-hour run but only prints in the last minute. Under \"request all resources initially\", what is the cost?",
    "options": ["The printer is tied up for 2 hours", "The job may deadlock", "The printer is preempted", "Nothing"],
    "answer": 0,
    "explain": "Slide 90: resources will not be used optimally."
  }
]
```

```quiz
[
  {
    "q": "Which approach attacks the circular wait condition?",
    "options": ["Order resources numerically", "Spool everything", "Request all resources initially", "Take resources away"],
    "answer": 0,
    "explain": "Slide 95."
  },
  {
    "q": "Spooling printer output attacks which condition?",
    "options": ["Mutual exclusion", "Hold and wait", "No preemption", "Circular wait"],
    "answer": 0,
    "explain": "Slide 89: several processes can generate output at the same time; only the daemon uses the printer."
  },
  {
    "q": "Requiring processes to request all their resources before starting attacks:",
    "options": ["Hold and wait", "Mutual exclusion", "No preemption", "Circular wait"],
    "answer": 0,
    "explain": "Slide 90. A waiting process then holds nothing."
  },
  {
    "q": "Which is a problem with requesting all resources initially?",
    "options": ["Many processes do not know what they will need until they run", "It allows cycles", "It needs a global numbering", "It requires spooling"],
    "answer": 0,
    "explain": "Slide 90. The other problem: resources are not used optimally."
  },
  {
    "q": "Attacking the no-preemption condition is not very attractive because:",
    "options": ["forcibly taking a printer away halfway through a job gives unpredictable results", "it needs too much memory", "it causes livelock", "it requires numbering resources"],
    "answer": 0,
    "explain": "Slide 92."
  },
  {
    "q": "With global numbering, the resulting resource graph is cycle-free.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 93. Any cycle would need some process to request a lower number than one it holds."
  },
  {
    "q": "\"A process is entitled only to a single resource at any moment\" is unacceptable for:",
    "options": ["a process that copies a huge file from a tape to a printer", "a compiler", "a process that only reads memory", "a spooler"],
    "answer": 0,
    "explain": "Slide 93: it needs the tape and the printer at the same time."
  }
]
```
