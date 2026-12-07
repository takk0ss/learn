---
title: "Mock final: Part 8"
minutes: 20
---

Part 8 in the final's format: Part 1 is T/F and MCQ, one fact each; Part 2 is written answers. Closed book, so answer every item before opening its explanation. The real past-final questions are in the Final module; these are new questions on the same slides.

## Part 1: true/false and multiple choice

```quiz
[
  {
    "q": "System V IPC comes from AT & T and POSIX IPC from IEEE.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 3. See [System V vs POSIX](#/comp4736-p8/system-v-vs-posix)."
  },
  {
    "q": "Which of these is a POSIX semaphore call?",
    "options": ["sem_post", "semop", "semget", "semctl"],
    "answer": 0,
    "explain": "POSIX names have an underscore after the prefix. semop, semget and semctl are System V."
  },
  {
    "q": "The command ipcs shows information on:",
    "options": ["System V inter-process communication facilities", "open sockets", "named pipes in the current directory", "running processes"],
    "answer": 0,
    "explain": "Slide 4: shared memory segments, message queues and semaphore arrays."
  },
  {
    "q": "Pipes are bidirectional.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 7: pipes are unidirectional; named pipes are bidirectional. See [pipes](#/comp4736-p8/pipes)."
  },
  {
    "q": "A pipe can be used between:",
    "options": ["related processes", "unrelated processes only", "processes on different machines", "threads only"],
    "answer": 0,
    "explain": "Slide 7. It has no name, so a process gets it by inheritance through fork()."
  },
  {
    "q": "After pipe(fd), data written to fd[1] is read from:",
    "options": ["fd[0]", "fd[1]", "fd[2]", "stdin"],
    "answer": 0,
    "explain": "Slide 10: pipe_fds[1] writes, pipe_fds[0] reads."
  },
  {
    "q": "The parent writes and the child reads through one pipe made before fork(). Which end does the child close?",
    "options": ["the write end, fd[1]", "the read end, fd[0]", "both", "neither"],
    "answer": 0,
    "explain": "Slide 14: the parent's fd[0] and the child's fd[1] are crossed out."
  },
  {
    "q": "Named pipes are device files.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 16. See [named pipes](#/comp4736-p8/named-pipes)."
  },
  {
    "q": "Which command creates a FIFO called chan?",
    "options": ["mkfifo chan", "mknod chan c", "pipe chan", "mkdir chan"],
    "answer": 0,
    "explain": "mkfifo NAME, or mknod NAME p. The type c makes a character device."
  },
  {
    "q": "In ls -l output, the file type letter of a named pipe is:",
    "options": ["p", "d", "-", "s"],
    "answer": 0,
    "explain": "Slide 18: prw-r--r--."
  },
  {
    "q": "int x[4]; an int is 4 bytes. x + 2 is how many bytes past x?",
    "type": "numeric",
    "answer": 8,
    "tolerance": 0,
    "explain": "$\\underbrace{2}_{\\text{elements}} \\times \\underbrace{4}_{\\text{bytes}} = 8$. See [mmap](#/comp4736-p8/mmap)."
  },
  {
    "q": "An anonymous mapping created by mmap is:",
    "options": ["like malloc, with contents initialized to zero", "backed by a file", "read-only", "visible only after munmap"],
    "answer": 0,
    "explain": "Slide 26."
  },
  {
    "q": "What does mmap return on success?",
    "options": ["the starting address of the mapping", "0", "a file descriptor", "the length mapped"],
    "answer": 0,
    "explain": "Slide 28. On error it returns MAP_FAILED."
  },
  {
    "q": "In slide 29, the file is uppercased without any write() call because the mapping is MAP_SHARED.",
    "type": "tf",
    "answer": true,
    "explain": "Writing the mapped memory writes the file."
  },
  {
    "q": "Which System V call detaches a shared memory segment from the calling process?",
    "options": ["shmdt", "shmat", "shmctl", "shm_unlink"],
    "answer": 0,
    "explain": "Slide 33. See [shared memory](#/comp4736-p8/shared-memory)."
  },
  {
    "q": "A newly created POSIX shared memory object has a length of zero.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 34. ftruncate sets its size."
  },
  {
    "q": "Which System V call adds a message to a queue?",
    "options": ["msgsnd", "msgrcv", "msgget", "mq_send"],
    "answer": 0,
    "explain": "Slide 36. mq_send is POSIX. See [message queues](#/comp4736-p8/message-queues)."
  },
  {
    "q": "A message queue holds 5 messages. The sender exits. How many messages does ipcs -q show?",
    "type": "numeric",
    "answer": 5,
    "tolerance": 0,
    "explain": "The queue lives in the kernel until msgctl IPC_RMID; only msgrcv removes messages (slides 38 and 39)."
  },
  {
    "q": "Named semaphores are used to synchronize threads within the same process only.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 41: named semaphores can synchronize multiple processes; unnamed ones are for threads within one process. See [semaphores](#/comp4736-p8/posix-semaphores)."
  },
  {
    "q": "In POSIX, up(s) is:",
    "options": ["sem_post", "sem_wait", "sem_trywait", "sem_init"],
    "answer": 0,
    "explain": "Slide 42."
  },
  {
    "q": "sem_post increments the semaphore; if the value becomes greater than zero, a process or thread blocked in sem_wait is woken.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 45."
  },
  {
    "q": "Which statement about signals is true?",
    "options": ["They can be generated by the system or by the user programmatically", "Only the kernel can send them", "They carry large blocks of data", "They need a pipe between the processes"],
    "answer": 0,
    "explain": "Slide 47's definition. See [signals](#/comp4736-p8/signals)."
  },
  {
    "q": "What number is SIGINT?",
    "type": "numeric",
    "answer": 2,
    "tolerance": 0,
    "explain": "kill -l: 2) SIGINT. Slide 50 prints \"The caught signal number is 2.\""
  },
  {
    "q": "Which signal can be neither caught nor ignored?",
    "options": ["SIGKILL", "SIGINT", "SIGUSR1", "SIGTERM"],
    "answer": 0,
    "explain": "Slide 51: kill -9 ends the program that ignores SIGINT. SIGSTOP cannot be caught or ignored either."
  },
  {
    "q": "signal(SIGINT, SIG_DFL) followed by Ctrl+C:",
    "options": ["terminates the process", "runs a user handler", "is ignored", "stops the process until SIGCONT"],
    "answer": 0,
    "explain": "Slide 52: the default action for SIGINT terminates the process."
  },
  {
    "q": "Which socket type is connectionless?",
    "options": ["SOCK_DGRAM", "SOCK_STREAM", "AF_UNIX", "AF_INET"],
    "answer": 0,
    "explain": "Slide 55: SOCK_DGRAM supports datagrams, connectionless. AF_ values are domains. See [sockets](#/comp4736-p8/sockets)."
  },
  {
    "q": "Which call does only the TCP client make?",
    "options": ["connect()", "accept()", "listen()", "bind()"],
    "answer": 0,
    "explain": "Slide 57. The other three belong to the server."
  },
  {
    "q": "socketpair() creates an unnamed pair of connected sockets.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 59, the man page."
  }
]
```

## Part 2: written answers

```quiz
[
  {
    "type": "free",
    "q": "Compare pipes and named pipes: who can use each, which direction data flows, and how each is created.",
    "model": "A pipe is unidirectional and is used between related processes. It is created with the pipe() system call, has no name, and a second process gets it only by inheriting the descriptors through fork(). A named pipe (FIFO) is bidirectional and can be used between unrelated processes, because it has a name in the file system. It is created with mkfifo NAME or mknod NAME p (or the mkfifo() and mknod() calls), and processes open it by that name.",
    "points": ["Pipe: unidirectional", "Pipe: related processes, inherited through fork()", "Pipe: created with pipe()", "Named pipe: bidirectional, unrelated processes", "Named pipe: mkfifo or mknod ... p, opened by name"],
    "rows": 5,
    "explain": "Slides 7, 8, 16 and 17."
  },
  {
    "type": "free",
    "q": "A parent creates a pipe, forks, and wants to send one string to the child. List the steps each process takes, with the calls, and say why each process closes one end.",
    "model": "The parent calls pipe(fd) before fork(), so the child inherits both ends. The parent closes fd[0] (it never reads), writes the string with write(fd[1], msg, strlen(msg) + 1), closes fd[1] and calls wait(NULL). The child closes fd[1] (it never writes), reads with read(fd[0], buffer, size), prints it and closes fd[0]. Each closes its unused end so data flows one way only, and so the reader's read returns 0 at the end instead of waiting forever on a write end that is still open.",
    "points": ["pipe() before fork() so both inherit it", "Parent closes fd[0], writes on fd[1], closes it, waits", "Child closes fd[1], reads on fd[0]", "Closing unused ends: one direction, and read sees end of file"],
    "rows": 6,
    "explain": "Slides 14 and 15."
  },
  {
    "type": "free",
    "q": "Name the four System V shared memory calls and say what each does, in the order a program uses them.",
    "model": "shmget creates a new segment or obtains the id of an existing one (from a key, often made by ftok). shmat attaches the segment to the calling process's address space and returns a pointer. shmdt detaches it. shmctl performs control operations on the segment, including deletion with IPC_RMID.",
    "points": ["shmget: create or get the segment, returns an id", "shmat: attach, returns a pointer", "shmdt: detach", "shmctl: control, including deletion"],
    "rows": 4,
    "explain": "Slides 31 to 33."
  },
  {
    "type": "free",
    "q": "Explain the difference between named and unnamed POSIX semaphores, and give the calls that create each.",
    "model": "A named semaphore is identified by a name such as /mySem and can synchronize multiple processes; it is created or opened with sem_open(name, O_CREAT, mode, value), and on Linux it is a file in /dev/shm, removed with sem_unlink. An unnamed (memory-based) semaphore is a sem_t variable used to synchronize threads within the same process; it is set up with sem_init(&s, 0, value). Both use sem_wait (down) and sem_post (up).",
    "points": ["Named: identified by a name, synchronizes processes", "Named: sem_open (and sem_unlink)", "Unnamed: memory based, threads within one process", "Unnamed: sem_init", "Both: sem_wait = down, sem_post = up"],
    "rows": 5,
    "explain": "Slides 41 to 43."
  },
  {
    "type": "free",
    "q": "Give the call sequence of a TCP server and a TCP client, and say which client call pairs with which server call.",
    "model": "Server: socket, bind, listen, accept, read, write, close. Client: socket, connect, write, read, close. The client's connect is matched by the server's accept; the client's write is read by the server's read; the server's write is read by the client's read.",
    "points": ["Server: socket, bind, listen, accept, read, write, close", "Client: socket, connect, write, read, close", "connect pairs with accept", "client write → server read, server write → client read"],
    "rows": 4,
    "explain": "Slide 57."
  }
]
```
