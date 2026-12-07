---
title: System V vs POSIX, and ipcs
minutes: 10
---

Part 6 described semaphores, shared memory and message passing as ideas. Part 8 is the Linux calls that implement them. Linux has two complete sets of these calls, and the exam's distractors mix their names, so this lesson sorts them first.

## Part 8 covers seven mechanisms (slide 1)

The deck's agenda, in order:

0. SYSTEM V IPC vs POSIX IPC
1. PIPES and NAMED PIPES
2. SHARED MEMORY and MEMORY MAPPING
3. MESSAGE QUEUES
4. SEMAPHORES and NAMED SEMAPHORES
5. SIGNALS
6. SOCKET

Each item is one or two lessons of this module.

## Two families: System V from AT&T, POSIX from IEEE (slide 3)

**System V IPC** is the older set, from AT&T's System V Unix. **POSIX** (*Portable Operating System Interface*) is the IEEE standard. Both offer the same three mechanisms:

| | System V | POSIX |
|---|---|---|
| From | AT & T | IEEE |
| Message Queue | msgrcv, msgsnd, msgget | mq_open, mq_send, mq_receive, mq_close, mq_unlink, mq_notify, mq_getattr, mq_setattr, ... (`man mq_overview`) |
| Semaphore | semop, semctl, semget | sem_open, sem_init, sem_wait, sem_post, sem_getvalue, sem_close, sem_unlink, sem_destroy, ... (`man sem_overview`) |
| Shared Memory | shmat, shmdt, shmget | shm_open, ftruncate, mmap, munmap, shm_unlink, ... (`man shm_overview`) |

The names follow a pattern you can use to sort any call:

- **System V**: a three-letter prefix glued to the verb, `msg`, `sem` or `shm` plus `get`, `ctl`, `op`, `snd`, `rcv`, `at` or `dt`. For example, `shmget` gets a shared memory segment and `msgsnd` sends a message.
- **POSIX**: the prefix, an underscore, then file-like verbs: `mq_open`, `sem_close`, `shm_unlink`. For example, `mq_unlink` removes a POSIX message queue by name, the way `unlink` removes a file.

A System V object is found through a numeric **key** and an id the kernel hands back. A POSIX object is found through a **name** that starts with a slash, such as `/mySem`.

:::tip Sorting a call name
Underscore after the prefix: POSIX. No underscore: System V. `semop` is System V; `sem_wait` is POSIX.
:::

## ipcs lists the System V objects that exist (slides 4 and 5)

`ipcs` is the shell command that shows them. The man page: *"ipcs shows information on System V inter-process communication facilities. By default it shows information about all three resources: shared memory segments, message queues, and semaphore arrays."*

Options pick one resource:

| Option | Shows |
|---|---|
| `-q`, `--queues` | active message queues |
| `-m`, `--shmems` | active shared memory segments |
| `-s`, `--semaphores` | active semaphore sets |
| `-a`, `--all` | all three (the default) |
| `-i id` | one resource in full; needs `-q`, `-m` or `-s` too |

![ipcs with no options: no message queues, two shared memory segments of 3208 and 8 bytes with one attached process each, and three semaphore arrays of one semaphore each (slide 5)](courses/comp4736-p8/figures/ipcs-output.png)

Reading slide 5 column by column:

- **key**: the number processes use to find the object, such as `0x51011ceb`.
- **shmid / semid / msqid**: the id the kernel returned for it.
- **owner** and **perms**: user `asp`, permission `600` (owner may read and write).
- **bytes** and **nattch** for shared memory: the segment's size and how many processes have it attached. Both segments here have `nattch` 1.
- **nsems** for semaphores: how many semaphores are in the set. System V allocates semaphores in sets; every set here holds 1.
- **used-bytes** and **messages** for queues. The message queue section is empty.

These objects belong to the kernel, not to a process. A segment stays listed after the program that made it exits, until something deletes it. The message queue lesson shows this with `ipcs -q`.

```quiz
[
  {
    "q": "Which organisation is the source of POSIX IPC?",
    "options": ["IEEE", "AT & T", "Linux Foundation", "Microsoft"],
    "answer": 0,
    "explain": "Slide 3: System V is from AT & T; POSIX (Portable Operating System Interface) is from IEEE."
  },
  {
    "q": "Which of these calls belongs to System V IPC?",
    "options": ["semop", "sem_wait", "mq_send", "shm_open"],
    "answer": 0,
    "explain": "System V names have no underscore: semop, semget, semctl. The other three are POSIX."
  },
  {
    "q": "Which call sends a message on a POSIX message queue?",
    "options": ["mq_send", "msgsnd", "semop", "shmat"],
    "answer": 0,
    "explain": "msgsnd is the System V equivalent. POSIX queue calls all start with mq_."
  },
  {
    "q": "By default, ipcs shows information about which three resources?",
    "options": ["shared memory segments, message queues and semaphore arrays", "pipes, named pipes and sockets", "processes, threads and signals", "files, directories and links"],
    "answer": 0,
    "explain": "Slide 4, the man page: \"By default it shows information about all three resources: shared memory segments, message queues, and semaphore arrays.\""
  },
  {
    "q": "Which ipcs option lists only the message queues?",
    "options": ["-q", "-m", "-s", "-i"],
    "answer": 0,
    "explain": "-q queues, -m shared memory, -s semaphores. -i needs an id and one of the other three."
  },
  {
    "q": "In slide 5, the shared memory segment with key 0x51011ceb has nattch 1. What does nattch count?",
    "options": ["processes attached to the segment", "bytes in the segment", "semaphores in the set", "messages waiting"],
    "answer": 0,
    "explain": "nattch = number attached. bytes is 3208 for that segment."
  },
  {
    "q": "In System V, semaphores are allocated in groups called sets.",
    "type": "tf",
    "answer": true,
    "explain": "That is why ipcs prints \"Semaphore Arrays\" with an nsems column. Each set in slide 5 holds 1 semaphore."
  }
]
```
