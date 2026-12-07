---
title: "Named pipes: mkfifo and mknod"
minutes: 12
---

An ordinary pipe has no name, so only a process that inherits it can use it. A named pipe gets a name in the file system, so any process that knows the name can open it.

## A named pipe is a FIFO file that unrelated processes open by name (slides 7 and 16)

Slide 7: **named pipes** *"can be used for communication between unrelated processes"* and *"are bidirectional"*. Slide 16: *"Named pipes are used for interprocess communication. They are device files."* The other name for a named pipe is **FIFO**, first in, first out: bytes come out in the order they went in.

**Unrelated** means neither process created the other. For example, two separate terminal windows each run their own shell; neither shell is the other's parent, so they cannot share an ordinary pipe, but both can open `/home/user/FIFO`.

The file holds no data. Its size stays 0, because the bytes pass through the kernel from writer to reader just as in a pipe. The name is only a meeting point.

## mkfifo NAME and mknod NAME p both make one (slides 16 to 20)

Two shell commands create a named pipe:

- `mkfifo NAME`: *"mkfifo - make FIFOs (named pipes)"*.
- `mknod NAME p`: *"mknod - make block or character special files"*. The type letter `p` asks for a named pipe; `b` and `c` would make block and character device files.

![mkfifo FIFO; ls -al shows prw-r--r-- with size 0, the leading p marking a named pipe. Terminal 1 runs pstree -p -T > FIFO and terminal 2 runs cat < FIFO, which prints the process tree (slide 18)](courses/comp4736-p8/figures/mkfifo.png)

In `prw-r--r--` the first letter is the file type: `p` for a pipe, where a regular file shows `-` and a directory `d`. In slide 18, terminal 1 sends `pstree`'s output into the FIFO and terminal 2 reads it with `cat`. The tree that `cat` prints shows the two shells, `bash(575)` and `bash(928)`, as siblings: unrelated processes talking through a name.

![mknod FIFO_NOD p makes the same kind of file. Terminal 1 runs ls -al > FIFO_NOD and terminal 2 runs wc -w < FIFO_NOD, which prints 123 (slide 20)](courses/comp4736-p8/figures/mknod.png)

Both commands have system calls of the same name (slides 19, 21, 22):

```cpp pin fifo_calls.h
#include <sys/stat.h>

int mkfifo(const char *pathname, mode_t mode);
int mknod(const char *pathname, mode_t mode, dev_t dev);
```

`int mkfifo(const char *pathname, mode_t mode);` takes the name and the permission bits, such as `0644`. With `mknod`, the type goes into `mode` as `S_IFIFO`. Both have `...at` versions (`mkfifoat`, `mknodat`) that take a directory descriptor first.

:::warn mknod needs the type
A past final asks what `mknod FIFO` creates and expects "a named pipe called FIFO". The real command needs the `p`: `mknod FIFO p`. Pick "named pipe" on the exam.
:::

## open() on a FIFO blocks until the other end is opened

A writer and a reader each `open()` the FIFO by name. Opening for reading blocks until some process opens it for writing, and the reverse. That is why `pstree > FIFO` in slide 18 sits waiting until `cat < FIFO` starts in the other terminal. The program below makes a FIFO, forks a writer that opens it by name, and reads from it.

```cpp run pin fifo.cpp
// predict: Write every line printed.
#include <cstdio>
#include <cstring>
#include <fcntl.h>
#include <unistd.h>
#include <sys/stat.h>
#include <sys/wait.h>

int main() {
    const char *name = "myfifo";
    mkfifo(name, 0644);
    struct stat st;
    stat(name, &st);
    printf("is a FIFO: %s\n", S_ISFIFO(st.st_mode) ? "yes" : "no");
    fflush(stdout);

    if (fork() == 0) {                   // writer: opens by name
        int fd = open(name, O_WRONLY);
        write(fd, "42 apples", 9);
        close(fd);
        return 0;
    }
    int fd = open(name, O_RDONLY);       // reader: blocks until a writer opens
    char buf[32] = {0};
    read(fd, buf, sizeof buf - 1);
    close(fd);
    wait(NULL);
    printf("reader got: %s\n", buf);
    unlink(name);
    return 0;
}
```

`mkfifo(name, 0644);` makes the file and `S_ISFIFO(st.st_mode)` confirms its type is FIFO. The child is used here only to get a second process quickly; it does not inherit the pipe, it calls `open(name, O_WRONLY)` like any stranger would. `unlink(name);` deletes the name at the end, the way `rm FIFO` would.

## Answer three FIFO questions

New situations, the same rules.

```quiz
[
  {
    "q": "ls -l prints drwxr-xr-x for notes, -rw-r--r-- for list.txt and prw-r----- for chan. Which one is a named pipe?",
    "options": ["chan", "notes", "list.txt", "none of them"],
    "answer": 0,
    "explain": "The first letter is the file type: p pipe, d directory, - regular file."
  },
  {
    "q": "Terminal 1 runs date > chan, where chan is a FIFO, and nothing else has it open. What does terminal 1 do?",
    "options": ["Waits until a reader opens chan", "Writes the date into chan and returns", "Fails because chan is empty", "Deletes chan"],
    "answer": 0,
    "explain": "Opening a FIFO for writing blocks until a reader opens it. A cat < chan in another terminal releases both."
  },
  {
    "q": "Which command makes a named pipe called link2?",
    "options": ["mknod link2 p", "mknod link2 c", "mkdir link2", "pipe link2"],
    "answer": 0,
    "explain": "mknod NAME TYPE: p is a named pipe, c a character device, b a block device. mkfifo link2 would also work."
  }
]
```

```quiz
[
  {
    "q": "Named pipes can be used for communication between unrelated processes.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 7. Ordinary pipes need related processes; a named pipe is opened by its file-system name."
  },
  {
    "q": "According to slide 7, named pipes are:",
    "options": ["bidirectional", "unidirectional", "connectionless", "memory based"],
    "answer": 0,
    "explain": "Slide 7: pipes are unidirectional, named pipes are bidirectional."
  },
  {
    "q": "The Linux command mknod FIFO p creates:",
    "options": ["a named pipe called FIFO", "a character device called FIFO", "a block device called FIFO", "a directory called FIFO"],
    "answer": 0,
    "explain": "The type p means named pipe. A past final asks the same about mknod FIFO; the answer is still a named pipe."
  },
  {
    "q": "In slide 18, ls -al shows the FIFO with size 0 even while data passes through it. Why?",
    "options": ["the data goes through the kernel, not into the file", "the file is read-only", "ls cannot see pipes", "the data was already deleted"],
    "answer": 0,
    "explain": "The name is a meeting point. The bytes pass from writer to reader in the kernel."
  },
  {
    "q": "Slide 16 says named pipes are:",
    "options": ["device files", "regular files", "directories", "sockets"],
    "answer": 0,
    "explain": "\"Named pipes are used for interprocess communication. They are device files.\""
  },
  {
    "q": "Which system call creates a FIFO special file given a path and a mode?",
    "options": ["mkfifo", "pipe", "shmget", "socket"],
    "answer": 0,
    "explain": "int mkfifo(const char *pathname, mode_t mode); pipe() makes an unnamed pipe and takes no path."
  }
]
```
