---
title: Livelock and starvation
minutes: 15
---

The deck ends with two problems that look like deadlock but are not. In livelock nobody is blocked, yet nothing gets done; in starvation the system makes progress, but one process never gets its turn. Slide 96 strikes out two-phase locking and communication deadlocks, so they are not covered.

## Livelock: busy, but going nowhere (slides 97 and 98)

*"Two people trying to pass each other on the street when both of them politely step aside, and yet no progress is possible, because they keep stepping the same way at the same time."*

*"Livelock is similar to deadlock in that it can stop all forward progress, but it is technically different since it involves processes that are not actually blocked."* The threads *"may look to be active and making progress"*, while *"the overall system is not making meaningful progress towards a desired outcome."*

![Cars approach an intersection, then all four nose into the middle and keep adjusting without getting through (slide 98)](courses/comp4736-p9/figures/livelock-intersection.png)

## Polite processes can livelock (slides 99 to 102, Fig. 6-16)

Two lock calls:

- **try_lock**: *"the calling process tests a mutex and either grabs it or returns failure. In other words, it never blocks."*
- **acquire_lock**: *"also tries to grab the lock, but blocks if the lock is not available."*

```cpp pin fig6-16.c
void process_A(void) {
    acquire_lock(&resource_1);
    while (try_lock(&resource_2) == FAIL) {
        release_lock(&resource_1);
        wait_fixed_time();
        acquire_lock(&resource_1);
    }
    use_both_resources( );
    release_lock(&resource_2);
    release_lock(&resource_1);
}
```

The second process is the mirror image, starting with resource 2. Each one avoids deadlock politely: if `try_lock(&resource_2)` fails, it gives back what it holds with `release_lock(&resource_1);` and tries again later. On two CPUs in lock-step, though:

1. each acquires its first lock;
2. each `try_lock` on the other's resource fails;
3. each releases its own lock;
4. each waits the same fixed time;
5. each re-acquires its own lock, and the loop repeats forever.

```widget
sync-trace-play
{ "preset": "livelock, polite processes", "predict": true }
```

Neither process is ever asleep: the stepper shows both running the whole time. A random wait instead of `wait_fixed_time()` would usually break the symmetry, because one process would come back first and find both locks free.

## Starvation: a reasonable policy that never serves someone (slides 103 and 104)

*"In a dynamic system, requests for resources happen all the time. Some policy is needed to make a decision about who gets which resource when. This policy, although seemingly reasonable, may lead to some processes never getting service even though they are not deadlocked."* The slide's examples are priority scheduling in interactive systems and SSF disk-arm scheduling.

![If green cars yield the right of way to yellow cars, green cars cannot make any progress unless all yellow cars have passed (slide 104)](courses/comp4736-p9/figures/starvation-cars.png)

A starved process is not blocked by a cycle, and the rest of the system works fine. For example, under strict priority a low-priority batch job waits for as long as high-priority interactive jobs keep arriving, which may be forever. *"Starvation can be avoided by using a first-come, first-served resource allocation policy."*

## Shortest seek first serves the nearest request (slides 105 and 106)

The arm is at cylinder 11. While it seeks there, requests arrive for cylinders 1, 36, 16, 34, 9 and 12, in that order. **SSF** always goes to the pending cylinder closest to the arm:

![Cylinders 0 to 39 with requests at 1, 9, 12, 16, 34 and 36; the sequence of seeks zig-zags 11 → 12 → 9 → 16 → 1 → 34 → 36 (slide 106)](courses/comp4736-p9/figures/ssf-seeks.png)

From 11 the distances are 1 (to 12), 2 (to 9), 5, 10, 23 and 25, so 12 is next. The order is **11, 12, 9, 16, 1, 34, 36**, and the arm moves 1 + 3 + 7 + 15 + 33 + 2 = 61 cylinders, against 111 for first-come, first-served in arrival order. The cost is fairness: the far requests at 1, 34 and 36 wait while the arm works near the middle. If new requests kept arriving near cylinders 10 to 16, they might never be served. That is starvation.

```widget
ssf-play
{ "preset": "slides 105-106", "predict": true }
```

## Schedule a new set of requests

The arm is at cylinder 20; requests are pending for 5, 28, 22, 40, 14 and 31 on a disk with cylinders 0 to 49.

```widget
ssf-play
{ "predict": true, "data": { "name": "arm at 20", "intro": "The arm is at cylinder 20. Pending: 5, 28, 22, 40, 14 and 31.", "start": 20, "requests": [5, 28, 22, 40, 14, 31], "max": 49 } }
```

```quiz
[
  {
    "q": "Arm at 20, pending 5, 28, 22, 40, 14, 31. In what order does SSF serve them?",
    "options": ["22, 28, 31, 40, 14, 5", "22, 14, 5, 28, 31, 40", "5, 28, 22, 40, 14, 31", "22, 28, 31, 14, 5, 40"],
    "answer": 0,
    "explain": "20 → 22 (2). From 22: 28 is 6 away, 14 is 8. From 28: 31 (3). From 31: 40 is 9, 14 is 17. From 40: 14 (26). Then 5 (9)."
  },
  {
    "q": "How many cylinders does the arm move in total?",
    "type": "numeric",
    "answer": 55,
    "tolerance": 0,
    "explain": "$\\underbrace{2}_{20 \\to 22} + \\underbrace{6}_{22 \\to 28} + \\underbrace{3}_{28 \\to 31} + \\underbrace{9}_{31 \\to 40} + \\underbrace{26}_{40 \\to 14} + \\underbrace{9}_{14 \\to 5} = 55$."
  },
  {
    "q": "Which request waits longest?",
    "options": ["5", "40", "22", "14"],
    "answer": 0,
    "explain": "Cylinder 5 is farthest from where the arm works, so it is served last."
  }
]
```

```quiz
[
  {
    "q": "A problem in which a process is constantly denied the resources it needs is called:",
    "options": ["starvation", "deadlock", "livelock", "aging"],
    "answer": 0,
    "explain": "Slide 103: some processes never get service even though they are not deadlocked. A past-final item."
  },
  {
    "q": "Livelock involves processes that are blocked.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 97: it is technically different from deadlock since the processes are not actually blocked."
  },
  {
    "q": "What does try_lock do when the mutex is held?",
    "options": ["returns failure without blocking", "blocks until it is free", "takes it anyway", "kills the holder"],
    "answer": 0,
    "explain": "Slide 99. acquire_lock is the one that blocks."
  },
  {
    "q": "In Fig. 6-16, why do the polite processes loop forever?",
    "options": ["They release, wait the same fixed time and re-acquire in lock-step", "They are deadlocked", "try_lock blocks", "They use different resources"],
    "answer": 0,
    "explain": "Slides 100-102: every round repeats the same five steps on both CPUs."
  },
  {
    "q": "How can starvation be avoided, according to slide 103?",
    "options": ["a first-come, first-served allocation policy", "SSF", "priority scheduling", "numbering the resources"],
    "answer": 0,
    "explain": "Slide 103. SSF and priority scheduling are the slide's examples of policies that can starve."
  },
  {
    "q": "Arm at 11, requests 1, 36, 16, 34, 9, 12. Which cylinder does SSF serve right after 9?",
    "options": ["16", "1", "12", "34"],
    "answer": 0,
    "explain": "Order 11, 12, 9, 16, 1, 34, 36. From 9: 16 is 7 away, 1 is 8."
  }
]
```
