---
title: "Mock final: Parts 6 and 7"
minutes: 30
---

Parts 6 and 7 in the final's format: Part 1 is T/F and MCQ, one fact each; Part 2 is written answers and traces. Closed book, so answer every item before opening its explanation. The real past-final questions are in the Final module; these are new questions on the same slides.

## Part 1: true/false and multiple choice

```quiz
[
  {
    "q": "Two processes read and write a shared variable, and the result depends on the exact order in which they run. This is:",
    "options": ["a race condition", "a critical region", "mutual exclusion", "a barrier"],
    "answer": 0,
    "explain": "Slide 2's definition. The critical region is the code that touches the shared data; mutual exclusion is the cure."
  },
  {
    "q": "Mutual exclusion makes sure that if one process is using a shared variable or file, the other processes will be excluded from doing the same thing.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 6, word for word."
  },
  {
    "q": "Which is NOT one of the four conditions for a good solution to race conditions?",
    "options": ["Processes must enter their critical regions in strict alternation", "No two processes may be simultaneously inside their critical regions", "No assumptions may be made about speeds or the number of CPUs", "No process should have to wait forever to enter its critical region"],
    "answer": 0,
    "explain": "The four are: mutual exclusion, no speed or CPU assumptions, no blocking from outside the critical region, no waiting forever. Strict alternation is a proposal, and it breaks the third."
  },
  {
    "q": "A spin lock is a lock that uses busy waiting.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 14."
  },
  {
    "q": "Busy waiting is acceptable when:",
    "options": ["there is a reasonable expectation that the wait will be short", "the wait is expected to be long", "there is only one CPU", "the process holds a semaphore"],
    "answer": 0,
    "explain": "Slide 14: it wastes CPU time, so it is used only when the wait is expected to be short."
  },
  {
    "q": "Disabling interrupts works on a multiprocessor because every CPU stops switching processes.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 17: disabling interrupts affects only the CPU that executed the disable instruction. The others keep running and can access the shared memory."
  },
  {
    "q": "The lock-variable proposal fails because:",
    "options": ["a process can be interrupted after reading lock = 0 and before setting it to 1", "it busy waits", "a process outside its critical region blocks another", "it needs hardware support"],
    "answer": 0,
    "explain": "Slide 19: the test and the set are two steps, so two processes can both see 0 and both enter."
  },
  {
    "q": "In strict alternation, two processes can be inside their critical regions at the same time.",
    "type": "tf",
    "answer": false,
    "explain": "turn holds one number, and each process enters only on its own number. Strict alternation fails condition 3, not mutual exclusion."
  },
  {
    "q": "Peterson's solution: interested = [FALSE, FALSE] and process 0 calls enter_region(0). Nothing else runs. Does process 0 enter its critical region?",
    "options": ["Yes", "No"],
    "answer": 0,
    "shuffle": false,
    "explain": "other = 1, interested[0] = TRUE, turn = 0. The test turn == 0 && interested[1] == TRUE is false because process 1 is not interested."
  },
  {
    "q": "Peterson's solution: both processes are interested, and process 0 is the last one to store into turn. Which one waits?",
    "options": ["Process 0", "Process 1"],
    "answer": 0,
    "shuffle": false,
    "explain": "turn is 0. Process 0 tests turn == 0 && interested[1]: both true, so it waits. The process that sets turn last waits."
  },
  {
    "q": "TSL REGISTER,LOCK with LOCK = 0 leaves:",
    "options": ["REGISTER = 0 and LOCK = 1", "REGISTER = 1 and LOCK = 0", "REGISTER = 0 and LOCK = 0", "REGISTER = 1 and LOCK = 1"],
    "answer": 0,
    "explain": "TSL copies the old lock value, 0, into the register and sets the lock to 1, in one indivisible instruction."
  },
  {
    "q": "The CPU executing a TSL instruction locks the memory bus so that no other CPU can access memory until it is done.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 27, bold on the slide."
  },
  {
    "q": "On x86, which instruction swaps a register with the lock variable atomically?",
    "options": ["XCHG", "TSL", "CMP", "JNE"],
    "answer": 0,
    "explain": "Slide 29. The `lock` instruction prefix ensures its atomicity."
  },
  {
    "q": "Peterson's solution and the TSL solution are both correct, but both require busy waiting.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 31, which leads into sleep and wakeup."
  },
  {
    "q": "In the sleep/wakeup producer-consumer, the wakeup signal is lost when:",
    "options": ["the producer wakes the consumer after the consumer has read count = 0 but before it has called sleep()", "the consumer is already asleep", "the buffer is full", "the producer sleeps first"],
    "answer": 0,
    "explain": "Slide 35: the consumer is not yet logically asleep, so the wakeup is lost; it then sleeps on its stale 0."
  },
  {
    "q": "A semaphore's down operation, when the value is 0:",
    "options": ["puts the caller to sleep", "makes the value negative", "returns immediately", "wakes another process"],
    "answer": 0,
    "explain": "P(s): if s == 0, sleep; else s = s − 1 (slide 37)."
  },
  {
    "q": "Counting semaphores are used to implement bounded concurrency.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 38. Binary semaphores (0 or 1, often called mutex) are for mutual exclusion."
  },
  {
    "q": "In slide 39's producer-consumer, empty starts at:",
    "options": ["N, the number of slots", "0", "1", "N − 1"],
    "answer": 0,
    "explain": "empty counts empty slots, and at the start all N are empty. full starts at 0 and mutex at 1."
  },
  {
    "q": "Unlike enter_region, mutex_lock calls thread_yield when the lock is busy.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 42: it gives the CPU to another thread instead of spinning, then tries again."
  },
  {
    "q": "Which Pthreads call blocks the caller until another thread signals?",
    "options": ["Pthread_cond_wait", "Pthread_mutex_trylock", "Pthread_cond_broadcast", "Pthread_mutex_destroy"],
    "answer": 0,
    "explain": "Slide 46: Pthread_cond_wait is *Block waiting for a signal*."
  },
  {
    "q": "Condition variables, like semaphores, remember a signal sent when no thread is waiting.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 45: condition variables (unlike semaphores) have no memory. The signal is lost."
  },
  {
    "q": "In Java, what makes only one thread at a time run a method?",
    "options": ["Declaring it synchronized", "Declaring it static", "Calling it from run()", "Extending Thread"],
    "answer": 0,
    "explain": "Slides 52-53: the only change between the two runs is the keyword synchronized on func."
  },
  {
    "q": "Only one process can be active in a monitor at any instant.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 54, underlined on the slide."
  },
  {
    "q": "Message passing is preferred over semaphores and monitors when:",
    "options": ["processes on different machines must exchange information", "processes share memory", "only one CPU is available", "the critical region is short"],
    "answer": 0,
    "explain": "Slide 60: none of the shared-memory primitives allow information exchange between machines."
  },
  {
    "q": "In a barrier, the last process to arrive is the only one let through.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 68 (c): when the last process arrives at the barrier, all of them are let through."
  },
  {
    "q": "In the readers and writers solution, which process unlocks db?",
    "options": ["The last reader to leave, or the writer when it finishes", "Every reader that leaves", "The first reader to arrive", "Only the writer"],
    "answer": 0,
    "explain": "if (rc == 0) up(&db) runs only for the last reader. The writer does its own up(&db) after writing."
  },
  {
    "q": "In the dining philosophers' nonsolution, if every philosopher takes the left fork at the same time, the result is a deadlock.",
    "type": "tf",
    "answer": true,
    "explain": "Each one waits forever for a right fork that its neighbour holds as a left fork."
  }
]
```

## Part 2: written answers

```quiz
[
  {
    "type": "free",
    "q": "Explain why the lock-variable solution (one shared variable lock, initially 0) does not provide mutual exclusion. Give the sequence of events.",
    "model": "Testing lock and setting it to 1 are two separate steps. Process A reads lock = 0 but, before it sets lock = 1, a clock interrupt occurs. Process B reads lock = 0, sets lock = 1 and enters its critical region. When A runs again it has already passed the test, so it sets lock = 1 and enters too. Two processes are in their critical regions at the same time.",
    "points": ["Test and set are two separate steps (not atomic)", "A reads lock = 0 and is interrupted before setting it", "B reads 0, sets 1 and enters", "A resumes, sets 1 and enters too", "Two processes in their critical regions at once"],
    "rows": 5,
    "explain": "Slide 19. TSL fixes it by doing the test and the set in one indivisible instruction."
  },
  {
    "type": "free",
    "q": "Process 1 calls enter_region(1) of Peterson's solution while interested = [TRUE, FALSE] (process 0 is in its critical region). Trace the four lines of enter_region and say whether process 1 enters.",
    "model": "other = 1 − 1 = 0. interested[1] = TRUE, so interested = [TRUE, TRUE]. turn = 1. The loop condition turn == 1 && interested[0] == TRUE is true and true, so process 1 busy waits. It does not enter until process 0 calls leave_region(0) and sets interested[0] = FALSE.",
    "points": ["other = 0", "interested[1] = TRUE", "turn = 1", "Condition turn == 1 && interested[0] == TRUE is true, so it spins", "Enters only after process 0's leave_region sets interested[0] = FALSE"],
    "rows": 5,
    "explain": "Slide 25 traces exactly this case. The process that sets turn last is the one that waits."
  },
  {
    "type": "free",
    "q": "Describe the sleep/wakeup race in the producer-consumer problem and its final outcome.",
    "model": "The buffer is empty and the consumer reads count = 0, but it is switched out before calling sleep(). The producer inserts an item, count becomes 1, and it calls wakeup(consumer). The consumer is not asleep yet, so the wakeup is lost. When the consumer runs again it acts on the 0 it read and sleeps. The producer fills the buffer to N and sleeps too. Both sleep forever.",
    "points": ["Consumer reads count = 0 and is switched out before sleep()", "Producer inserts, count = 1, calls wakeup(consumer)", "Consumer not yet asleep, so the wakeup is lost", "Consumer then sleeps on its stale 0", "Producer fills the buffer and sleeps: both sleep forever"],
    "rows": 6,
    "explain": "Slides 35 and 36. Semaphores fix it because an up is remembered and the test and sleep in down are atomic."
  },
  {
    "type": "free",
    "q": "Name the three semaphores in the semaphore solution to the producer-consumer problem, give each one's initial value, and say what each is for.",
    "model": "mutex = 1, a binary semaphore that gives mutual exclusion on the buffer. empty = N, a counting semaphore that counts empty slots; the producer downs it and sleeps when the buffer is full. full = 0, a counting semaphore that counts full slots; the consumer downs it and sleeps when the buffer is empty.",
    "points": ["mutex = 1, mutual exclusion (binary)", "empty = N, counts empty slots", "full = 0, counts full slots", "Producer sleeps on empty when full; consumer sleeps on full when empty"],
    "rows": 5,
    "explain": "Slide 39. mutex is for mutual exclusion; empty and full are for synchronization."
  },
  {
    "type": "free",
    "q": "Why does the dining philosophers' nonsolution deadlock, and how does the solution on slides 80 to 82 prevent it?",
    "model": "In the nonsolution each philosopher takes the left fork, then the right fork. If all five take their left fork at once, each waits forever for a right fork held by its neighbour: deadlock. The solution keeps a state per philosopher. Inside a mutex-protected critical region, test(i) lets philosopher i eat only if it is HUNGRY and neither neighbour is EATING, so both forks are taken together or not at all. A philosopher that cannot eat blocks on its own semaphore s[i], and a neighbour's put_forks wakes it with test.",
    "points": ["Nonsolution: all take the left fork, all wait for the right: deadlock", "Solution tracks THINKING, HUNGRY, EATING per philosopher", "Eats only if neither neighbour is eating: both forks or none", "Checks run inside a mutex", "Blocked philosopher waits on s[i]; a neighbour's put_forks wakes it"],
    "rows": 6,
    "explain": "Slides 79 to 82."
  }
]
```
