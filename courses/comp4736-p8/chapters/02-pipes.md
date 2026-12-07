---
title: "Pipes: pipe(), fork() and one direction"
minutes: 15
---

A pipe is the IPC you already use in every shell pipeline. This lesson builds one with the `pipe()` system call and sends data through it, first inside one process and then from a parent to its child.

## Pipes join related processes, one way (slides 7 and 8)

Slide 7 sets pipes against named pipes:

- **Pipes**: used for communication between **related** processes; are **unidirectional**.
- **Named pipes**: can be used for communication between **unrelated** processes; are **bidirectional**.

*"A pipe is a unidirectional data channel that is used for interprocess communication."* **Unidirectional** means data enters at one end and leaves at the other, never back. For example, in `echo hello world | wc -c` the `|` is the pipe: everything `echo` writes to its standard output becomes what `wc` reads on its standard input, and `wc` prints `12` (11 characters plus the newline).

![cmd1's standard output feeds the pipe, and the pipe feeds cmd2's standard input (slide 8)](courses/comp4736-p8/figures/pipe-echo-wc.png)

**Related** means one process created the other, usually with `fork()`. A pipe has no name, so the only way a second process can hold it is to inherit it.

## pipe() returns two descriptors: [0] reads, [1] writes (slides 9 to 13)

`pipe(fds)` creates the pipe in the kernel and fills an array of two file descriptors. It returns 0 on success and -1 on failure.

![The slide's program prints reading file descriptor 3, writing file descriptor 4 and return status 0; data goes in at pipe_fds[1] and comes out at pipe_fds[0] (slide 10)](courses/comp4736-p8/figures/pipe-fds.png)

The numbers are 3 and 4 because descriptors 0, 1 and 2 are already open as stdin, stdout and stderr, and the kernel always hands out the lowest free number. Slides 11 to 13 then write two messages into the pipe and read each one back in the same process. The program below does the same with one message.

```cpp run pin pipe_fds.cpp
// predict: Write every line printed.
#include <cstdio>
#include <unistd.h>

int main() {
    int fds[2];
    int status = pipe(fds);
    printf("pipe returned %d\n", status);
    printf("read end  fds[0] = %d\n", fds[0]);
    printf("write end fds[1] = %d\n", fds[1]);

    write(fds[1], "hello", 6);   // 5 letters plus the '\0'
    char buf[16];
    ssize_t n = read(fds[0], buf, sizeof buf);
    printf("read %zd bytes: %s\n", n, buf);
    return 0;
}
```

`int status = pipe(fds);` stores 0. `write(fds[1], "hello", 6);` puts six bytes in at the write end, and `ssize_t n = read(fds[0], buf, sizeof buf);` takes those six bytes out at the read end, so `n` is 6. Reading removes data from a pipe: a second `read` here would block, because the pipe is empty and the write end is still open.

## After fork(), each side closes the end it does not use (slides 14 and 15)

A pipe made before `fork()` is shared, because the child is a copy of the parent and gets copies of all its open descriptors. Both processes then hold both ends (slide 14, top). To send data from parent to child, the parent closes its read end and the child closes its write end (slide 14, bottom).

![Top: after fork, parent and child each hold fd[0] and fd[1] of one pipe in the kernel. Bottom: the parent's fd[0] and the child's fd[1] are crossed out, leaving parent fd[1] → pipe → child fd[0] (slide 14)](courses/comp4736-p8/figures/pipe-parent-child.png)

Slide 15's program does exactly this: the parent writes `"Hello from parent!"` with `strlen(message) + 1` bytes so the `'\0'` goes too, and the child prints `Child: Received message from parent: Hello from parent!`. Step through it; the stepper asks what `fork()` copies and what `read()` does on an empty pipe.

```widget
sync-trace-play
{ "preset": "pipe, parent to child", "predict": true }
```

The same pattern, runnable:

```cpp run pin pipe_fork.cpp
// predict: Write every line printed.
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    int fds[2];
    pipe(fds);
    fflush(stdout);
    pid_t pid = fork();
    if (pid == 0) {                      // child: reader
        close(fds[1]);                   // child never writes
        char buf[64];
        ssize_t n;
        while ((n = read(fds[0], buf, sizeof buf - 1)) > 0) {
            buf[n] = '\0';
            printf("child read %zd bytes: %s\n", n, buf);
        }
        printf("child: read returned 0, the pipe is empty and closed\n");
        close(fds[0]);
        return 0;
    }
    close(fds[0]);                       // parent never reads
    const char *msg = "IPC over a pipe";
    write(fds[1], msg, strlen(msg));
    close(fds[1]);                       // end of data for the child
    wait(NULL);
    printf("parent: child finished\n");
    return 0;
}
```

`write(fds[1], msg, strlen(msg));` sends 15 bytes, no `'\0'`, so the child adds one itself with `buf[n] = '\0';`. The child loops until `read` returns 0. That happens only once the pipe is empty **and** every write end is closed, which is why `close(fds[1]);` matters in both processes: if the child kept its own write end open, its `read` would wait forever for data from itself. `wait(NULL);` makes the parent print last.

## Trace three more pipe programs

Each item is a new program. Work out the answer before you open the explanation.

```quiz
[
  {
    "q": "A fresh process calls pipe(a) and then pipe(b), with nothing else opened. What number is b[0]?",
    "type": "numeric",
    "answer": 5,
    "tolerance": 0,
    "explain": "0, 1 and 2 are stdin, stdout and stderr. pipe(a) takes the lowest free numbers: a[0] = 3, a[1] = 4. pipe(b) takes the next two: b[0] = $\\underbrace{5}_{\\text{read end}}$, b[1] = 6."
  },
  {
    "q": "A parent writes \"queue\" with write(fds[1], msg, strlen(msg) + 1). The child calls read(fds[0], buf, 64). What does read return?",
    "type": "numeric",
    "answer": 6,
    "tolerance": 0,
    "explain": "strlen(\"queue\") = 5, plus 1 for the '\\0': $\\underbrace{5}_{\\text{letters}} + \\underbrace{1}_{\\text{terminator}} = 6$ bytes. read returns what is in the pipe, up to 64."
  },
  {
    "q": "A parent makes a pipe, forks, closes its read end, and calls wait(NULL) without writing anything and without closing its write end. The child closes its write end and calls read. What happens?",
    "options": ["Both wait forever: the child for data, the parent for the child", "read returns 0 and the child exits", "read returns -1", "The child reads its own empty message"],
    "answer": 0,
    "explain": "read returns 0 only when the pipe is empty and every write end is closed. The parent still holds fds[1], so the child blocks; the parent blocks in wait for a child that never exits."
  },
  {
    "q": "To send data from a child to its parent through one pipe made before fork(), which end does the parent close?",
    "options": ["fds[1], the write end", "fds[0], the read end", "both ends", "neither end"],
    "answer": 0,
    "explain": "The parent is the reader now, so it keeps fds[0] and closes fds[1]; the child keeps fds[1] and closes fds[0]. Slide 14 shows the opposite direction."
  }
]
```

```quiz
[
  {
    "q": "\"A pipe is a ___ data channel that is used for interprocess communication.\"",
    "options": ["unidirectional", "bidirectional", "connectionless", "shared"],
    "answer": 0,
    "explain": "Slide 8. Named pipes are the bidirectional ones (slide 7)."
  },
  {
    "q": "Pipes are used for communication between related processes.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 7. A pipe has no name, so only a process that inherits it through fork() can use it. Named pipes work between unrelated processes."
  },
  {
    "q": "After pipe(pipe_fds), which descriptor is the reading end?",
    "options": ["pipe_fds[0]", "pipe_fds[1]", "the return value", "pipe_fds[2]"],
    "answer": 0,
    "explain": "Slide 10: reading file descriptor pipe_fds[0], writing file descriptor pipe_fds[1]."
  },
  {
    "q": "Slide 10's program prints reading file descriptor 3. Why 3?",
    "options": ["0, 1 and 2 are already stdin, stdout and stderr", "pipes always use descriptor 3", "3 is the pipe's process id", "the read end is 1 + 2"],
    "answer": 0,
    "explain": "The kernel gives the lowest free descriptor numbers, and 0 to 2 are taken."
  },
  {
    "q": "In slide 15, why is the pipe created before fork()?",
    "options": ["so the child inherits both ends", "so the parent can read its own message", "because fork() deletes pipes", "so the pipe gets a name"],
    "answer": 0,
    "explain": "fork() copies the open descriptors. A pipe made after fork() would belong to one process only."
  },
  {
    "q": "In slide 15, the parent sends \"Hello from parent!\" with strlen(message) + 1 bytes. Why the + 1?",
    "options": ["to send the terminating '\\0' so the child can print buffer as a string", "to leave room for a newline", "because write needs an odd length", "to count the pipe header"],
    "answer": 0,
    "explain": "strlen does not count the '\\0'. Sending it lets the child pass buffer straight to printf with %s."
  }
]
```
