---
title: Deadlock, and the resources it involves
minutes: 12
---

Part 6 kept two processes out of the same critical region. Part 9 is about what happens when processes need several resources at once and each holds one the other needs: nobody can move, ever.

## Deadlock is a set of processes each waiting for another member (slides 2 and 3)

![Left: four lines of cars, each front car nosed into the intersection and blocking the next line. Right: the same intersection with four-way stop signs and a clear middle (slide 2)](courses/comp4736-p9/figures/intersections.png)

*"A set of processes is deadlocked if each process in the set is waiting for an event, and that event can be caused only by another process"* in the set. Put another way: *"Deadlock occurs when all the members of a set of processes are blocked waiting for an event that only other members of the same set can cause. This situation causes all the processes to wait forever."*

Both halves matter. The processes are **blocked**, not just slow, and the only thing that could unblock any of them is an action by another member, which is blocked too. For example, in the left intersection the yellow car waits for the purple car to move, the purple waits for the blue, the blue for the green and the green for the yellow. No car outside the four can help.

*"Deadlocks can occur on hardware resources or on software resources."*

## A scanner and a Blu-ray recorder, or two database records (slides 4 and 5)

![Process A holds the scanner and wants the Blu-ray recorder; process B holds the Blu-ray recorder and wants the scanner (slide 4)](courses/comp4736-p9/figures/scanner-bluray.png)

The hardware example, slide 4:

1. Process A requests the scanner and is granted it.
2. Process B, programmed differently, requests the Blu-ray recorder first and is also granted it.
3. A asks for the Blu-ray recorder; the request is suspended until B releases it.
4. Instead of releasing the recorder, B asks for the scanner.

Both processes are now blocked and will remain so forever.

![Process A has locked record R1 (row 66) and wants R2 (row 73); process B has locked R2 and wants R1 (slide 5)](courses/comp4736-p9/figures/database-records.png)

The software example, slide 5: *"If process A locks record R1 and process B locks record R2, and then each process tries to lock the other one's record, we also have a deadlock."* A database lock is not a device, but it behaves the same way.

## A resource is anything acquired, used and released (slide 8)

*"A resource is anything that must be acquired, used, and released over the course of time."* It can be a hardware device, such as a Blu-ray drive, or a piece of information, such as a record in a database.

Some resources come in several identical instances, such as three Blu-ray drives. Then *"any one of them can be used to satisfy any request for the resource."* For example, a process that asks for "a Blu-ray drive" does not care which of the three it gets. This matters later: with one instance per type, a cycle means deadlock; with several, it does not have to.

## Preemptable resources can be taken back; nonpreemptable ones cannot (slides 9 to 11)

- A **preemptable** resource *"can be taken away from the process owning it with no ill effects."* Memory is the example: the OS can swap a process out to disk and give its memory to another.
- A **nonpreemptable** resource *"cannot be taken away from its current owner without potentially causing failure."* For example, taking the Blu-ray recorder from a process halfway through a burn gives a garbled disc (slide 11).

Slide 10 shows why memory does not deadlock. With 1 GB of memory and two 1 GB processes that both print, A gets the printer and is then swapped out; B runs and asks for the printer. A has the printer and B has the memory. The fix is to preempt the memory: swap B out and A in, and A finishes printing and releases the printer. *"In general, deadlocks involve nonpreemptable resources."*

## Using a resource is request, use, release (slides 12 and 13)

1. Request the resource.
2. Use the resource.
3. Release the resource.

When a request is denied, the process is put to sleep. One way to build this is a semaphore per resource, initialized to 1: `down` acquires the resource, then the process uses it, and `up` releases it. The next lesson shows what goes wrong when a process needs two.

```quiz
[
  {
    "q": "A process is in a deadlocked state if it is waiting for an event that will never occur, because only another blocked member of the set could cause it.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 3: all the members are blocked waiting for an event only other members can cause, so they wait forever."
  },
  {
    "q": "Which resource is preemptable?",
    "options": ["Memory", "A Blu-ray recorder mid-burn", "A printer mid-page", "A locked database record mid-update"],
    "answer": 0,
    "explain": "Slide 10: memory can be taken back by swapping the process out, with no ill effects. The others fail if taken away partway."
  },
  {
    "q": "It is always possible to temporarily take a resource away from its current owner and give it to another process.",
    "type": "tf",
    "answer": false,
    "explain": "Only for preemptable resources. A nonpreemptable one cannot be taken away without potentially causing failure (slide 9)."
  },
  {
    "q": "In general, deadlocks involve:",
    "options": ["nonpreemptable resources", "preemptable resources", "only memory", "only CPU time"],
    "answer": 0,
    "explain": "Slide 9. Preemptable resources can be taken back to break the wait, as slide 10 does with memory."
  },
  {
    "q": "In slide 5, what are the resources?",
    "options": ["two database records", "a scanner and a Blu-ray recorder", "two printers", "memory and a printer"],
    "answer": 0,
    "explain": "Records R1 and R2: deadlocks can occur on software resources too."
  },
  {
    "q": "Put the three steps for using a resource in order.",
    "type": "reorder",
    "lines": ["Request the resource", "Use the resource", "Release the resource"],
    "explain": "Slide 12. A denied request puts the process to sleep."
  },
  {
    "q": "When several identical instances of a resource exist, any one of them can satisfy any request for that resource.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 8: \"any one of them can be used to satisfy any request for the resource.\""
  }
]
```
