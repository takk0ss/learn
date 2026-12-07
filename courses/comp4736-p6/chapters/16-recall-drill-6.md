---
title: "Recall drill: Parts 6 and 7 (closed book)"
minutes: 25
---

The final gives you no notes, so every Parts 6 and 7 definition, list and code line has to come out of memory. Produce each answer before you check it; the summary at the end is for the re-read afterwards.

## Definitions and the four conditions

```quiz
[
  {
    "type": "fill",
    "q": "Slide 2: complete the definition.",
    "code": "Situations where two or more processes are reading or writing some shared data and the final result depends on who runs precisely when, are called ___.",
    "answer": ["race conditions", "race condition"],
    "explain": "See [race conditions](#/comp4736-p6/race-conditions)."
  },
  {
    "type": "fill",
    "q": "Slide 6: name the part of the program where the shared memory is accessed.",
    "code": "That part of the program where the shared memory is accessed is called the ___ or critical section.",
    "answer": ["critical region"],
    "explain": "See [critical regions](#/comp4736-p6/critical-regions)."
  },
  {
    "type": "reorder",
    "q": "Put slide 9's four conditions in the slide's order.",
    "lines": ["No two processes may be simultaneously inside their critical regions.", "No assumptions may be made about speeds or the number of CPUs.", "No process running outside its critical region may block other processes.", "No process should have to wait forever to enter its critical region."],
    "explain": "Mutual exclusion; independence from hardware and timing; non-interference; avoidance of starvation."
  },
  {
    "type": "text",
    "q": "Continuously testing a variable until some value appears is called what?",
    "answer": ["busy waiting", "busy-waiting"],
    "explain": "Slide 14. A lock that uses it is a spin lock."
  },
  {
    "type": "text",
    "q": "What is a lock that uses busy waiting called?",
    "answer": ["spin lock", "a spin lock", "spinlock"],
    "explain": "Slide 14."
  },
  {
    "type": "reorder",
    "q": "Put slide 15's five busy-waiting proposals in the slide's order.",
    "lines": ["Disabling Interrupts", "Lock Variables", "Strict Alternation", "Peterson's Solution", "The TSL Instruction"],
    "explain": "Only the last two are correct, and both still busy wait."
  },
  {
    "type": "match",
    "q": "Match each proposal to why it is rejected.",
    "pairs": [
      ["Disabling interrupts", "Unsafe for user processes; affects only one CPU"],
      ["Lock variables", "Two processes can be in their critical regions at once"],
      ["Strict alternation", "A process outside its critical region blocks the other"],
      ["Peterson and TSL", "Correct, but they busy wait"]
    ],
    "explain": "Slides 17, 19, 21 and 31."
  }
]
```

## Code from memory

```quiz
[
  {
    "type": "fill",
    "q": "Peterson's enter_region (slide 24): fill the blanks.",
    "code": "other = ___;\ninterested[process] = TRUE;\nturn = process;\nwhile (turn == process && interested[___] == TRUE) ;",
    "answer": ["1 - process", "other"],
    "explain": "See [Peterson's solution](#/comp4736-p6/peterson). leave_region sets interested[process] = FALSE."
  },
  {
    "type": "fill",
    "q": "TSL enter_region (slide 28): fill the blanks.",
    "code": "enter_region:\n    TSL REGISTER,LOCK\n    CMP REGISTER,#___\n    ___ enter_region\n    RET",
    "answer": ["0", "JNE"],
    "explain": "If the old lock value was nonzero, the lock was set, so loop. leave_region is MOVE LOCK,#0 then RET. See [TSL and XCHG](#/comp4736-p6/tsl-and-xchg)."
  },
  {
    "type": "fill",
    "q": "Slide 37: the two semaphore operations.",
    "code": "P(s) :\n If (s == 0)\n    ___\n else\n    s = s - 1\nV(s):\n    s = ___",
    "answer": ["sleep", "s + 1"],
    "explain": "P is down, V is up. See [semaphores](#/comp4736-p6/semaphores)."
  },
  {
    "type": "fill",
    "q": "Slide 39: the initial values of the three semaphores (N slots).",
    "code": "semaphore mutex = ___;\nsemaphore empty = ___;\nsemaphore full = ___;",
    "answer": ["1", "N", "0"],
    "explain": "mutex for mutual exclusion; empty and full count slots."
  },
  {
    "type": "reorder",
    "q": "Put the producer's loop body (slide 39) in order.",
    "lines": ["item = produce_item();", "down(&empty);", "down(&mutex);", "insert_item(item);", "up(&mutex);", "up(&full);"],
    "explain": "down(&empty) must come before down(&mutex), or a producer could sleep holding mutex."
  },
  {
    "type": "fill",
    "q": "Readers and writers (slide 71): which reader locks and which unlocks db?",
    "code": "if (rc == ___) down(&db);   /* first reader */\n...\nif (rc == ___) up(&db);     /* last reader */",
    "answer": ["1", "0"],
    "explain": "See [readers and writers](#/comp4736-p6/readers-and-writers)."
  },
  {
    "type": "fill",
    "q": "Dining philosophers (slide 80): the neighbour macros.",
    "code": "#define LEFT      (i+N-___)%N\n#define RIGHT     (i+___)%N",
    "answer": ["1", "1"],
    "explain": "LEFT is (i + N − 1) % N and RIGHT is (i + 1) % N. See [the dining philosophers](#/comp4736-p6/dining-philosophers)."
  }
]
```

## Facts the multiple choice uses

```quiz
[
  {
    "type": "text",
    "q": "What does TSL stand for?",
    "answer": ["test and set lock", "test-and-set lock", "test and set"],
    "explain": "Slide 27: provided by the hardware, and indivisible."
  },
  {
    "type": "text",
    "q": "Which x86 instruction plays the role of TSL?",
    "answer": ["XCHG", "xchg"],
    "explain": "Slide 29, with the lock prefix."
  },
  {
    "type": "text",
    "q": "Who introduced semaphores, and in what year? (name and year)",
    "answer": ["Dijkstra 1965", "Dijkstra, 1965", "Dijkstra in 1965", "1965 Dijkstra"],
    "explain": "Slide 37."
  },
  {
    "type": "text",
    "q": "A binary semaphore, taking values 0 and 1, is often called what?",
    "answer": ["mutex", "a mutex"],
    "explain": "Slide 38."
  },
  {
    "type": "text",
    "q": "What happens to a signal sent to a condition variable on which no thread is waiting?",
    "answer": ["it is lost", "lost", "the signal is lost"],
    "explain": "Slide 45: condition variables have no memory."
  },
  {
    "type": "text",
    "q": "What does mutex_lock call when the mutex is busy, instead of spinning?",
    "answer": ["thread_yield", "thread yield", "thread_yield()"],
    "explain": "Slide 42."
  },
  {
    "type": "text",
    "q": "How many processes can be active in a monitor at any instant?",
    "answer": ["one", "1", "only one"],
    "explain": "Slide 54."
  },
  {
    "type": "text",
    "q": "Name the well-known message-passing system from slide 60 (the abbreviation).",
    "answer": ["MPI", "mpi"],
    "explain": "Message-Passing Interface, widely used for scientific computing."
  },
  {
    "type": "text",
    "q": "In the N-message producer-consumer, who sends the first messages, and how many?",
    "answer": ["the consumer sends N empties", "consumer, N", "consumer N", "the consumer, N empty messages", "consumer sends N empty messages"],
    "explain": "Slide 61: the consumer starts out by sending N empty messages to the producer."
  },
  {
    "type": "text",
    "q": "Which Pthreads call blocks a thread until count threads have reached the barrier?",
    "answer": ["pthread_barrier_wait", "pthread_barrier_wait()"],
    "explain": "Slide 69."
  }
]
```

## The summary for the re-read

| Mechanism | Busy waits? | Correct? | Key fact |
|---|---|---|---|
| Disabling interrupts | no | not for user processes | affects only the CPU that ran the instruction |
| Lock variable | yes | no | test and set are two steps |
| Strict alternation | yes | breaks condition 3 | slow process outside blocks a fast one |
| Peterson's solution | yes | yes | the process that sets turn last waits |
| TSL / XCHG | yes | yes | indivisible; TSL locks the memory bus |
| sleep / wakeup | no | no | a wakeup to an awake process is lost |
| Semaphore | no | yes | P and V are atomic; an up is remembered |
| Mutex | no (thread_yield) | yes | two states, unlocked or locked |
| Condition variable | no | with a mutex | a signal with nobody waiting is lost |
| Monitor | no | yes | one process active inside at any instant |
