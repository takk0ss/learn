---
title: "Shared memory: shmget, shmat, shmdt, shmctl"
minutes: 12
---

Shared memory is the fastest IPC: once it is set up, processes exchange data with ordinary loads and stores, and the kernel is not involved at all. The price is that nothing stops two processes writing at once, so a semaphore from Part 6 usually guards it.

## Shared memory is memory two or more processes can address (slides 30 and 31)

*"A memory shared between two or more processes is called shared memory."*

![Process 1 and Process 2 both point to one Shared memory box (slide 30)](courses/comp4736-p8/figures/shared-memory.png)

For example, a sensor process writes the latest temperature into a shared segment and a display process reads it from the same address range a moment later; no message is sent, the display simply looks.

Each process normally has its own private address space (the Part 5 `fork` lesson showed a child's change to a variable never reaching the parent). Shared memory is a deliberate exception: the kernel maps the same physical pages into both address spaces.

## System V uses four calls plus ftok (slides 31 to 33)

From the man page: *"System V shared memory allows processes to share a region of memory (a 'segment')."*

| Call | Slide wording |
|---|---|
| `shmget` | Create a new segment or obtain the ID of an existing segment. Returns an identifier used in the remaining APIs. |
| `shmat` | Attach the shared memory segment to the address space of the calling process. |
| `shmdt` | Detach the segment from the address space of the calling process. |
| `shmctl` | Perform control operations on a segment, including deletion. |
| `ftok` | Convert a pathname and a project identifier to a System V IPC key. |

```cpp pin sys/shm.h
key_t ftok(const char *pathname, int proj_id);
int   shmget(key_t key, size_t size, int shmflg);
void *shmat(int shmid, const void *shmaddr, int shmflg);
int   shmdt(const void *shmaddr);
int   shmctl(int shmid, int cmd, struct shmid_ds *buf);
```

The order of use is fixed:

1. `ftok` turns a path both programs know, such as `"/tmp"`, and a project letter into a `key_t`. Two unrelated programs that call `ftok("/tmp", 'A')` get the same key.
2. `shmget(key, size, IPC_CREAT | 0600)` creates the segment of `size` bytes, or finds it if it exists, and returns its id, the `shmid` column of `ipcs -m`.
3. `shmat(shmid, NULL, 0)` attaches it and returns a pointer. `nattch` in `ipcs` goes up by one.
4. The process reads and writes through the pointer.
5. `shmdt(pointer)` detaches it. `nattch` goes down by one.
6. `shmctl(shmid, IPC_RMID, NULL)` deletes the segment. Until then it stays in `ipcs -m` even with no process attached.

Related processes can skip `ftok` and pass `IPC_PRIVATE` as the key: the segment is new and unnamed, and the child learns its id by inheriting the variable.

```cpp run pin shm.cpp
// predict: Write both lines printed.
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/ipc.h>
#include <sys/shm.h>
#include <sys/wait.h>

int main() {
    int shmid = shmget(IPC_PRIVATE, 64, IPC_CREAT | 0600);
    if (shmid == -1) { perror("shmget"); return 1; }
    fflush(stdout);
    if (fork() == 0) {                         // child: writer
        char *mem = (char *) shmat(shmid, NULL, 0);
        strcpy(mem, "written by the child");
        shmdt(mem);
        return 0;
    }
    wait(NULL);
    char *mem = (char *) shmat(shmid, NULL, 0);  // parent: reader
    printf("parent reads: %s\n", mem);
    shmdt(mem);
    shmctl(shmid, IPC_RMID, NULL);             // remove the segment
    printf("segment removed\n");
    return 0;
}
```

`shmget(IPC_PRIVATE, 64, IPC_CREAT | 0600)` makes a 64-byte segment. The child attaches it, copies a string in with `strcpy(mem, "written by the child");`, and detaches. The parent attaches the **same** segment after `wait(NULL);` and reads the child's string. Compare `mmap_anon.cpp` in the previous lesson: there the sharing came from mapping before `fork()`; here the child attaches after `fork()` by id. Delete `shmctl(shmid, IPC_RMID, NULL);` on a Linux machine and `ipcs -m` keeps listing a 64-byte segment with `nattch` 0 after the program ends.

## POSIX shared memory goes through shm_open and mmap (slide 34)

| Call | What it does |
|---|---|
| `shm_open` | create and open a new object, or open an existing object |
| `ftruncate` | set the size of the object (a new object has length zero) |
| `mmap` | map the object into the virtual address space of the calling process |
| `shm_unlink` | remove the object (the slide says "unmap"; `munmap` unmaps, `shm_unlink` removes the name) |
| `close` | close the descriptor from `shm_open` when it is no longer needed |
| `fstat` | get a stat structure describing the object |
| `fchown`, `fchmod` | change its owner or permissions |

The POSIX object behaves like a file: `shm_open("/scores", O_CREAT | O_RDWR, 0600)` returns a descriptor, `ftruncate` gives it a size, and `mmap` with `MAP_SHARED` turns it into memory. On Linux it appears under `/dev/shm/`.

## Put the calls in order

New programs, same calls.

```quiz
[
  {
    "type": "reorder",
    "q": "Two unrelated programs share a segment through System V. Put one program's calls in order.",
    "lines": ["ftok(\"/srv/data\", 'S')", "shmget(key, 4096, IPC_CREAT | 0600)", "shmat(shmid, NULL, 0)", "use the pointer", "shmdt(ptr)", "shmctl(shmid, IPC_RMID, NULL)"],
    "explain": "Key, then id, then pointer; detach when done; the last user deletes the segment."
  },
  {
    "q": "Three processes have attached a segment and one has called shmdt. What does ipcs -m show under nattch?",
    "type": "numeric",
    "answer": 2,
    "tolerance": 0,
    "explain": "$\\underbrace{3}_{\\text{attached}} - \\underbrace{1}_{\\text{detached}} = 2$. The segment stays until shmctl IPC_RMID."
  },
  {
    "q": "A POSIX program calls shm_open and then mmap with length 4096, but forgets ftruncate. Why does writing through the pointer fail?",
    "options": ["a new shared memory object has length zero", "shm_open returns a pointer, not a descriptor", "mmap cannot map shared memory", "POSIX objects are read-only"],
    "answer": 0,
    "explain": "Slide 34: ftruncate sets the size; a newly created object has a length of zero, so no page of it exists to write."
  }
]
```

```quiz
[
  {
    "q": "\"A memory shared between two or more processes is called ___.\"",
    "options": ["shared memory", "a pipe", "a message queue", "a semaphore"],
    "answer": 0,
    "explain": "Slide 30, word for word."
  },
  {
    "q": "Which call attaches a System V shared memory segment to the address space of the calling process?",
    "options": ["shmat", "shmget", "shmdt", "shmctl"],
    "answer": 0,
    "explain": "Slide 33. shmget creates or finds it, shmdt detaches, shmctl controls and deletes."
  },
  {
    "q": "Which call deletes a System V shared memory segment?",
    "options": ["shmctl", "shmdt", "shm_unlink", "munmap"],
    "answer": 0,
    "explain": "shmctl with IPC_RMID. shmdt only detaches the caller; shm_unlink and munmap are POSIX."
  },
  {
    "q": "What does ftok do?",
    "options": ["converts a pathname and a project identifier to a System V IPC key", "creates a shared memory segment", "returns a file descriptor", "locks a segment"],
    "answer": 0,
    "explain": "Slide 32, word for word: \"convert a pathname and a project identifier to a System V IPC key\"."
  },
  {
    "q": "In POSIX shared memory, which call sets the size of the object?",
    "options": ["ftruncate", "shm_open", "fstat", "mmap"],
    "answer": 0,
    "explain": "Slide 34: \"set the size of the shared memory object. (A newly created shared memory object has a length of zero.)\""
  },
  {
    "q": "shmget returns a pointer to the shared memory.",
    "type": "tf",
    "answer": false,
    "explain": "shmget returns an integer id. shmat takes that id and returns the pointer."
  }
]
```
