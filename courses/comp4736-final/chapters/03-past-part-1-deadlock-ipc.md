---
title: "Past Part 1: deadlock, synchronization and IPC (23 questions)"
minutes: 20
---

The rest of the previous final's surviving Part 1 questions, word for word and grouped by deck. Question numbers are the exam's. Question 34 is missing from the screenshots. There is no answer key, so each answer is worked from the slides. Two questions, 19 and 22, have answers that could be read either way. Their explanations show the reasoning, so you can defend your choice.

## Deadlocks (Part 9)

Question 14's figure (circles are processes, squares are resources):

![A cycle: U to A, A to T, T to B, B to U (past final, question 14)](courses/comp4736-final/figures/q14-rag.png)

```quiz
[
  {
    "q": "Question 7. it is always possible to temporarily take a resource away from its current owner and give it to another process.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 9: a nonpreemptable resource cannot be taken away from its current owner without potentially causing failure (a Blu-ray recorder mid-burn). See [deadlocks and resources](#/comp4736-p9/deadlocks-and-resources)."
  },
  {
    "q": "Question 8. A problem encountered in multitasking when a process is constantly denied necessary resources is called ____.",
    "options": ["deadlock", "starvation", "inversion", "aging"],
    "answer": 1,
    "explain": "Slide 103: the process never gets service although it is not deadlocked. Aging is a cure for it. See [livelock and starvation](#/comp4736-p9/livelock-and-starvation)."
  },
  {
    "q": "Question 14. According to the following figure",
    "options": ["Process A holds T and wants U", "Process A holds U and wants T", "Process T holds B and wants A", "Process T holds A and wants B", "Process U holds A and wants B", "Process U holds B and wants A"],
    "answer": 1,
    "explain": "An arc from a resource to a process means held; from a process to a resource means requested. U → A: A holds U. A → T: A wants T. T and U are squares, so options calling them processes are wrong by type. B holds T and wants U, so this is a cycle: deadlock. See [resource-allocation graphs](#/comp4736-p9/resource-allocation-graphs)."
  },
  {
    "q": "Question 20. According to ------, resources previously granted cannot be forcibly taken away from a process. They must be explicitly released by the process holding them.",
    "options": ["Circular wait condition", "No preemption", "Hold and wait", "Mutual exclusion"],
    "answer": 1,
    "explain": "Slide 19, word for word. See [the four conditions](#/comp4736-p9/four-conditions)."
  },
  {
    "q": "Question 37. Only one process at a time can use the resource. This condition for deadlock is refered to as :",
    "options": ["Hold and wait", "Mutual exclusion", "Circular wait condition", "No preemption"],
    "answer": 1,
    "explain": "Slide 19: each resource is either assigned to exactly one process or available."
  },
  {
    "q": "Question 22. The crudest but simplest way to break a deadlock is ______",
    "options": ["abort all deadlocked processes", "abort one process at a time until the deadlock cycle is eliminated", "abort all processes", "All of the mentioned"],
    "answer": 0,
    "explain": "Slide 63: \"The crudest but simplest way to break a deadlock is to kill one or more processes.\" Neither option is that sentence. The usual textbook pairing calls aborting all deadlocked processes the crude, simple method, and one at a time the careful, costlier one. \"Abort all processes\" kills processes outside the deadlock. See [recovery](#/comp4736-p9/recovery)."
  },
  {
    "q": "Question 23. A process said to be in ______ state, if it was waiting for an event that will never occur.",
    "options": ["deadlock", "safe", "unsafe", "starvation"],
    "answer": 0,
    "explain": "Slide 3: each member waits for an event that only another blocked member can cause, so the event never occurs."
  },
  {
    "q": "Question 33. When two or more transactions are stuck in a ___, they cannot complete any further transactions until one of them releases the lock.",
    "options": ["Deadstate", "Deadlock", "Lock", "Lockdead"],
    "answer": 1,
    "explain": "Slide 3's definition applied to database locks; slide 5 uses locked database records."
  },
  {
    "q": "Question 39. What is the drawback of banker's algorithm?",
    "options": ["in advance processes rarely know how much resource they will need.", "the number of processes changes as time progresses.", "all of the mentioned.", "resource once available can disappear."],
    "answer": 2,
    "explain": "All three are why the banker's algorithm is rarely used in practice (Tanenbaum 6.5.4). See [the banker's algorithm](#/comp4736-p9/bankers-algorithm)."
  },
  {
    "q": "Question 40. Which one of following statements is FALSE?",
    "options": ["A safe state is not a deadlocked state", "Deadlocked state is an unsafe state", "An unsafe state may lead to a deadlock", "All unsafe states lead to deadlocks"],
    "answer": 3,
    "explain": "Slide 72: an unsafe state is not a deadlocked state; it only removes the guarantee. A process may release a unit before asking for more. See [safe and unsafe states](#/comp4736-p9/safe-and-unsafe-states)."
  }
]
```

## Synchronization (Parts 6-7)

Question 16's code, as shown on the exam:

```text
#define FALSE 0
#define TRUE  1
#define N     2

int turn;
int interested[N];

void enter_region(int process);
{
    int other;

    other = 1 - process;
    interested[process] = TRUE;
    turn = process;
    while (turn == process && interested[other] == TRUE) /* null statement */ ;
}

void leave_region(int process)
{
    interested[process] = FALSE;
}
```

Question 19's code:

```text
enter_region:
    TSL REGISTER, LOCK
    CMP REGISTER, #1
    JNE enter_region
    RET
```

```quiz
[
  {
    "q": "Question 6. Which of the following statements about monitors is true?",
    "options": ["Monitors are less efficient than semaphores for synchronization.", "Monitors are only used in single-threaded applications.", "Monitors allow multiple threads to access shared resources simultaneously.", "Monitors provide mutual exclusion to ensure only one thread accesses the monitor at a time."],
    "answer": 3,
    "explain": "Slide 54: only one process can be active in a monitor at any instant. See [monitors](#/comp4736-p6/monitors)."
  },
  {
    "q": "Question 16. If we assume that \"interested\" is set to [TRUE, FALSE] and \"process\" is equal to 1, it has been asserted that process 1 enters the critical region after executing the code. Is this statement accurate?",
    "options": ["No", "Yes"],
    "answer": 0,
    "explain": "other = 0. interested[1] = TRUE, turn = 1. The loop test is turn == 1 (true) && interested[0] == TRUE (true), so process 1 spins until process 0 calls leave_region. See [Peterson's solution](#/comp4736-p6/peterson)."
  },
  {
    "q": "Question 17. Which of the following is NOT a potential issue when using monitors for synchronization?",
    "options": ["Starvation", "Deadlock", "Data Race", "Priority Inversion"],
    "answer": 2,
    "explain": "The monitor's mutual exclusion prevents races on its data. Starvation, deadlock (nested monitor calls) and priority inversion can still happen."
  },
  {
    "q": "Question 18. The TSL instruction is executed -----.",
    "options": ["atomically", "after a particular process", "periodically", "None of these"],
    "answer": 0,
    "explain": "Slide 27: reading the word and storing into it are indivisible; the CPU locks the memory bus. See [TSL and XCHG](#/comp4736-p6/tsl-and-xchg)."
  },
  {
    "q": "Question 19. If we assume that LOCK=0, it has been asserted that the process enters the critical region after executing the code. Is this statement accurate?",
    "options": ["No", "Yes"],
    "answer": 1,
    "explain": "The slide's code compares with #0; this one compares with #1. Trace it: TSL loads REGISTER = 0 and sets LOCK = 1. CMP 0, #1 is not equal, so JNE jumps back. The second TSL loads REGISTER = 1, the value just written. CMP 1, #1 is equal, so it falls through to RET: the process enters, after one extra loop. The code is still wrong, since it would also enter while another process holds the lock. If you read it as \"the jump is taken, so it never enters\", the answer is No. On the exam, trace it the same way."
  },
  {
    "q": "Question 26. Peterson's algorithm is the solution of which of the following problem.",
    "options": ["Trashing", "paging", "Deadlock", "Mutual exclusion"],
    "answer": 3,
    "explain": "Slide 23: a software solution to mutual exclusion for two processes."
  },
  {
    "q": "Question 30. In mutex-based synchronization, what is the purpose of a condition variable?",
    "options": ["To allocate memory for threads.", "To store the shared data.", "To signal other threads that a condition has been met.", "To prevent deadlock."],
    "answer": 2,
    "explain": "A thread waits on a condition variable, releasing the mutex, until another thread signals it. See [mutexes and condition variables](#/comp4736-p6/mutexes-and-condition-variables)."
  }
]
```

## Pipes, signals and semaphores (Part 8)

```quiz
[
  {
    "q": "Question 2. In Unix-like operating systems, what is the default action when a process receives certain signals such as SIGTERM or SIGINT?",
    "options": ["Ignore the signal.", "Block the signal indefinitely.", "Terminate the process.", "Suspend the process."],
    "answer": 2,
    "explain": "Slide 52: with SIG_DFL, Ctrl+C (SIGINT) ends the process. See [signals](#/comp4736-p8/signals)."
  },
  {
    "q": "Question 10. The linux command mknod FIFO creates",
    "options": ["None of the mentioned", "a pipe called FIFO", "a character device called FIFO", "a named pipe called FIFO", "a block device called FIFO"],
    "answer": 3,
    "explain": "mknod with type p creates a named pipe (the full command is mknod FIFO p). See [named pipes](#/comp4736-p8/named-pipes)."
  },
  {
    "q": "Question 12. A ------- is a software interrupt generated by the system or generated by the user programmatically in response to an action or a condition.",
    "options": ["clock intrupt", "signal", "system call"],
    "answer": 1,
    "explain": "The Part 8 signal definition, word for word."
  },
  {
    "q": "Question 24. Pipe is",
    "options": ["a bidirectional data channel in which data can be moved in only one direction at a time.", "a unidirectional data channel in which data can be moved in only one direction at a time.", "a bidirectional data channel in which data can be moved in both directions at a time.", "a unidirectional data channel in which data can be moved in both directions at a time."],
    "answer": 1,
    "explain": "Part 8: a pipe is a unidirectional data channel. Named pipes are the bidirectional ones. See [pipes](#/comp4736-p8/pipes)."
  },
  {
    "q": "Question 29. Which of the following is NOT a characteristic of signals?",
    "options": ["Signals are asynchronous in nature.", "Signals can be sent from one process to another process.", "Signals can only be generated by the operating system", "Signals can be used to handle various events such as errors, interrupts, and user-defined actions"],
    "answer": 2,
    "explain": "Signals are generated by the system or by the user programmatically (kill, raise)."
  },
  {
    "q": "Question 31. ---- used to synchronize threads within the same process.",
    "options": ["Pipes", "Named semaphores", "Named pipes", "Unnamed semaphores"],
    "answer": 3,
    "explain": "Slide 41: unnamed semaphores (sem_init) synchronize threads of one process; named ones (sem_open) work between processes. See [POSIX semaphores](#/comp4736-p8/posix-semaphores)."
  }
]
```
