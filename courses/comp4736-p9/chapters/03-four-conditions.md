---
title: The four conditions and the four strategies
minutes: 12
---

A resource deadlock can only happen when four conditions hold at once. The final asks which condition a sentence describes, so learn each one word for word; every prevention method later in the deck removes one of them.

## The model: everyone waits, nobody can wake anyone (slide 18)

*"All the processes are waiting, none of them will ever cause any event that could wake up any of the other members of the set, and all the processes continue to wait forever."* The model assumes processes are single threaded and that no interrupts can wake a blocked process. A deadlocked process therefore stays blocked until something outside the set steps in.

## Four conditions must all hold (slide 19)

*"Four conditions must hold for there to be a resource deadlock:"*

1. **Mutual exclusion**: *"Each resource is either currently assigned to exactly one process or is available."*
2. **Hold and wait**: *"Processes currently holding resources that were granted earlier can request new resources."*
3. **No preemption**: *"Resources previously granted cannot be forcibly taken away from a process. They must be explicitly released by the process holding them."*
4. **Circular wait**: *"There must be a circular list of two or more processes, each of which is waiting for a resource held by the next member of the chain."*

Each condition is in the scanner and Blu-ray example from the first lesson. For example:

- The scanner serves one process at a time: mutual exclusion.
- A keeps the scanner while asking for the recorder: hold and wait.
- The OS cannot pull the recorder away from B mid-burn: no preemption.
- A waits for B and B waits for A: a circular wait of two.

The conditions are **necessary**: if any one is missing, a resource deadlock cannot occur. For example, if the scanner could be shared by both processes at once, A would never wait for it, and there is no cycle.

:::tip Matching the wording
"Only one process at a time can use the resource" is **mutual exclusion**. "Cannot be forcibly taken away ... must be explicitly released" is **no preemption**. "Holding resources ... can request new resources" is **hold and wait**. "A circular list ... waiting for a resource held by the next member" is **circular wait**. All four have appeared as past-final items.
:::

## Four strategies for dealing with deadlock (slide 25)

1. **Ignore the problem**, maybe it will go away.
2. **Detection and recovery**: let deadlocks occur, detect them, and take action.
3. **Dynamic avoidance** by careful resource allocation.
4. **Prevention**, by structurally negating one of the four required conditions.

They differ in **when** the OS acts. Ignoring acts never. Detection acts after the deadlock has happened. Avoidance acts at each request, before granting it. Prevention acts when the system is designed, so that one condition can never hold. The deck takes them in this order: the ostrich algorithm next, then detection and recovery, then avoidance with resource trajectories and the banker's algorithm, then prevention.

## The ostrich algorithm ignores deadlock (slide 27)

*"Stick your head in the sand and pretend there is no problem."*

- *"Mathematicians find it unacceptable and say that deadlocks must be prevented at all costs."*
- *"Engineers ask how often the problem is expected. If deadlocks occur on the average once every five years, just ignore it."*

The engineers' point is cost. Every other strategy slows the system or restricts programs all the time to handle an event that may almost never happen. For example, if the system already crashes about once a month for other reasons, a deadlock once every five years is not worth extra work on every request. General-purpose systems such as UNIX and Windows largely take this approach for user processes.

```quiz
[
  {
    "q": "\"Only one process at a time can use the resource.\" This condition for deadlock is:",
    "options": ["Mutual exclusion", "Hold and wait", "No preemption", "Circular wait"],
    "answer": 0,
    "explain": "Slide 19: each resource is either assigned to exactly one process or is available. A past-final item."
  },
  {
    "q": "According to ___, resources previously granted cannot be forcibly taken away from a process. They must be explicitly released by the process holding them.",
    "options": ["No preemption", "Circular wait", "Hold and wait", "Mutual exclusion"],
    "answer": 0,
    "explain": "Slide 19, word for word. A past-final item."
  },
  {
    "q": "Processes currently holding resources that were granted earlier can request new resources. This is:",
    "options": ["Hold and wait", "No preemption", "Mutual exclusion", "Circular wait"],
    "answer": 0,
    "explain": "Slide 19, condition 2."
  },
  {
    "q": "There must be a circular list of two or more processes, each waiting for a resource held by the next member of the chain. This is:",
    "options": ["Circular wait", "Hold and wait", "Starvation", "Livelock"],
    "answer": 0,
    "explain": "Slide 19, condition 4."
  },
  {
    "q": "A resource deadlock can occur when three of the four conditions hold.",
    "type": "tf",
    "answer": false,
    "explain": "All four must hold. Remove any one and resource deadlock is impossible; prevention relies on this."
  },
  {
    "q": "Which strategy lets deadlocks occur and then takes action?",
    "options": ["Detection and recovery", "The ostrich algorithm", "Dynamic avoidance", "Prevention"],
    "answer": 0,
    "explain": "Slide 25, strategy 2."
  },
  {
    "q": "Which strategy structurally negates one of the four required conditions?",
    "options": ["Prevention", "Avoidance", "Detection and recovery", "The ostrich algorithm"],
    "answer": 0,
    "explain": "Slide 25, strategy 4."
  },
  {
    "q": "The ostrich algorithm:",
    "options": ["ignores the problem and pretends there is none", "kills one process in every cycle", "grants only requests that lead to safe states", "numbers the resources"],
    "answer": 0,
    "explain": "Slide 27: stick your head in the sand. Engineers accept it when deadlocks are rare, e.g. once every five years."
  },
  {
    "q": "When two or more transactions are stuck in a ___, they cannot complete any further transactions until one of them releases the lock.",
    "options": ["Deadlock", "Deadstate", "Lockdead", "Lock"],
    "answer": 0,
    "explain": "Slide 5's database example: each holds a record lock the other wants. A past-final item."
  }
]
```
