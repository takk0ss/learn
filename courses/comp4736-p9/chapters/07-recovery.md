---
title: "Recovery: preemption, rollback, killing"
minutes: 10
---

Detection only reports a deadlock. Something must then break it, and each way of doing that costs a process some work. This lesson covers the three methods on slide 61, and how to pick which process pays.

## Three ways to recover (slide 61)

*"Suppose that our deadlock detection algorithm has succeeded and detected a deadlock. What next? Some way is needed to recover and get the system going again."* The possible methods of recovery:

1. **Preemption**
2. **Rollback** (simply means abort the process and restart it)
3. **Killing processes**

All three break the same condition: they take a resource away from a process that holds it, by force. The difference is how much of the process's work is lost.

## Preemption takes a resource away, if the resource allows it (slide 62)

*"Take a resource from some other process. In some cases it may be possible to temporarily take a resource away from its current owner and give it to another process."* This *"depends on nature of the resource."*

For example, an operator could take a laser printer from a process between pages: collect the printed sheets, suspend the process, let another process print, then put the sheets back and resume the first one. A Blu-ray recorder in the middle of a burn cannot be treated this way; that is the nonpreemptable case from the first lesson.

## Rollback restarts a process from a checkpoint (slide 62)

- **Checkpoint** a process periodically. *"Checkpointing a process means that its state (e.g. the memory image and the resource state) is written to a file so that it can be restarted later."* New checkpoints are written to new files rather than overwriting old ones, so the system keeps a history.
- **Recovery**: *"a process that owns a needed resource is rolled back to a point in time before it acquired that resource by starting at one of its earlier checkpoints."*

For example, if process D took the tape drive at 10:05, and checkpoints exist from 10:00 and 10:10, D is restarted from the 10:00 checkpoint. At that point D does not hold the tape drive yet, so the drive can go to a process in the cycle. The work D did between 10:00 and the deadlock is lost and has to be done again.

## Killing a process is the crudest way (slides 63 and 64)

*"The crudest but simplest way to break a deadlock is to kill one or more processes (e.g., a process in the cycle). With a little luck, the other processes will be able to continue. If this does not help, it can be repeated until the cycle is broken."*

The victim does not have to be in the cycle:

![D → U → C → T → D is a deadlock between C and D; below it, process B holds another T and another U (slide 63)](courses/comp4736-p9/figures/kill-third-process.png)

*"A third process (B) may hold another identical T and another identical U and be happily running. Killing the third process will release these resources and break the deadlock involving the first two (D and C)."* C gets B's T and D gets B's U, so both can finish, and B's work is the only work lost.

**Which process to kill** (slide 64): *"It is best to kill a process that can be rerun from the beginning with no ill effects."*

- A **compilation** can always be rerun: it reads a source file and produces an object file, so a run killed partway has no influence on the next run.
- A process that **updates a database** cannot always be run a second time safely. For example, a process that adds \$50 to an account and is killed after the update but before it finishes would add another \$50 when rerun.

## Pick the recovery

Four new situations.

```quiz
[
  {
    "q": "P1 and P2 are deadlocked over two tape drives. P3, not in the cycle, holds a third and a fourth drive and is compressing logs it can redo. What is the cheapest fix?",
    "options": ["Kill P3", "Kill P1 and P2", "Roll back P1 and P2", "Do nothing"],
    "answer": 0,
    "explain": "Like slide 63's process B: killing a process outside the cycle that holds identical resources frees them. P3's work is easy to redo."
  },
  {
    "q": "Two processes are deadlocked: one compiles a program, the other posts payments to a ledger. Which should be killed?",
    "options": ["The compilation", "The payment process", "Both"],
    "answer": 0,
    "explain": "Slide 64: a compilation can be rerun with no ill effects; a database update may not be safe to repeat."
  },
  {
    "q": "A process was checkpointed at 2:00, 2:15 and 2:30. It acquired the plotter at 2:20, and the plotter is needed to break a deadlock at 2:40. Which checkpoint is it restarted from?",
    "options": ["2:15", "2:30", "2:00", "none: it must be killed"],
    "answer": 0,
    "explain": "It must go back to a point before it acquired the plotter. 2:15 is the latest checkpoint before 2:20, so it loses the least work."
  },
  {
    "q": "A deadlock involves a printer that has printed half of a long report. Can the OS simply preempt the printer?",
    "options": ["Only if it can be taken away and given back without ruining the output", "Always", "Never: printers are never preemptable"],
    "answer": 0,
    "explain": "Slide 62: preemption depends on the nature of the resource."
  }
]
```

```quiz
[
  {
    "q": "Which is NOT one of slide 61's methods of recovery?",
    "options": ["Ordering the resources numerically", "Preemption", "Rollback", "Killing processes"],
    "answer": 0,
    "explain": "Numbering resources is prevention (attacking circular wait), not recovery."
  },
  {
    "q": "\"The crudest but simplest way to break a deadlock is to ___.\"",
    "options": ["kill one or more processes", "preempt the CPU", "add more resources", "restart the operating system"],
    "answer": 0,
    "explain": "Slide 63, e.g. a process in the cycle, repeated until the cycle is broken. A past final words its options as \"abort all deadlocked processes\" versus \"abort one process at a time until the cycle is eliminated\"; the Final module covers that item."
  },
  {
    "q": "Checkpointing a process means:",
    "options": ["writing its state to a file so it can be restarted later", "killing it", "taking its resources", "numbering its resources"],
    "answer": 0,
    "explain": "Slide 62: the memory image and the resource state are written to a file."
  },
  {
    "q": "New checkpoints should overwrite old ones.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 62: new checkpoints should be written to new files, so a process can be rolled back to a point before it acquired the needed resource."
  },
  {
    "q": "To break a deadlock, the process killed must always be one of the processes in the cycle.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 63: a process not in the cycle can be chosen if it holds resources that some process in the cycle needs."
  },
  {
    "q": "Rollback means:",
    "options": ["restarting a process from an earlier checkpoint, before it acquired the resource", "releasing all resources and continuing", "running the process backwards", "waiting for the deadlock to clear"],
    "answer": 0,
    "explain": "Slide 61 calls it \"abort the process and restart it\"; slide 62 restarts it from an earlier checkpoint."
  }
]
```
