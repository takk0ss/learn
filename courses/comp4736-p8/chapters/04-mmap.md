---
title: Pointer arithmetic and mmap
minutes: 15
---

`mmap` hands a program a pointer to a block of memory that is really a file, or memory another process can see. Working with it is pointer arithmetic, so the deck first reviews arrays in C.

## An array name is the address of element 0 (slides 24 and 25)

In C, an array's name used in an expression is a pointer to its first element. Adding `i` to that pointer moves forward `i` **elements**, not `i` bytes, and `*` reads the element there.

![int myArray[3] = {100, 200, 300}: *myArray is 100, *(myArray + 1) is 200, *(myArray + 2) is 300 (slide 24)](courses/comp4736-p8/figures/array-pointers.png)

So `myArray[i]` and `*(myArray + i)` are the same element, and `&myArray[i]` and `myArray + i` are the same address. For example, slide 25 prints the addresses `0x7fff822ae07c`, `...080` and `...084`: each step is 4 bytes, the size of one `int`.

![Slide 25's program prints each element by pointer and by index; lines 7 and 11 both show 0x7fff822ae07c 100](courses/comp4736-p8/figures/array-addresses.png)

```cpp run pin arrays.cpp
// predict: Write every line printed.
#include <cstdio>

int main() {
    int a[4] = {7, 14, 21, 28};
    printf("*a       = %d\n", *a);
    printf("*(a + 2) = %d\n", *(a + 2));
    printf("a[3]     = %d\n", a[3]);
    printf("bytes from a to a + 3: %ld\n", (long)((char *)(a + 3) - (char *)a));
    return 0;
}
```

`*(a + 2)` is element 2, which is 21. The last line measures the distance in bytes: `a + 3` is $\underbrace{3}_{\text{elements}} \times \underbrace{4}_{\text{bytes per int}} = 12$ bytes past `a`. Addresses themselves change from run to run, so this program prints a difference instead.

## mmap maps a file or anonymous memory into the address space (slides 26 to 28)

*"mmap() creates a new mapping in the virtual address space of the calling process."* There are two kinds:

- **File mapping**: *"reading or writing to those areas of memory causes the file to be read or written."* For example, setting `p[0] = 'X'` changes the first byte of the file, with no `write()` call.
- **Anonymous mapping**: *"it is like dynamic memory allocation (malloc) and the contents are initialized to zero."* No file is involved.

```cpp pin sys/mman.h
void *mmap(void *addr, size_t length, int prot, int flags,
           int fd, off_t offset);
int munmap(void *addr, size_t length);
```

| Parameter | Meaning (slide 28) |
|---|---|
| return | the starting address of the mapping, or `MAP_FAILED` on error |
| `addr` | the virtual address: user specified, or chosen by the kernel when `NULL` |
| `length` | the size of the mapping in bytes |
| `prot` | `PROT_NONE`, or an OR of `PROT_READ`, `PROT_WRITE`, `PROT_EXEC` |
| `flags` | the mapping type, `MAP_SHARED` or `MAP_PRIVATE` |
| `fd` | the file descriptor of the file to map |
| `offset` | where in the file to start; 0 maps from the beginning |

`MAP_SHARED` means writes go to the shared object: to the file, and to every process that maps it. `MAP_PRIVATE` gives the caller a private copy that the file never sees. `munmap` removes the mapping.

## Slide 29 uppercases a file with no write() (slide 29)

Slide 29 opens `myfile.txt`, gets its size with `fstat`, maps it with `PROT_READ | PROT_WRITE` and `MAP_SHARED`, and runs `toupper` over every byte through the pointer. The file on disk changes.

![myfile.txt before: "An operating system (OS) is system software..."; after the program: "AN OPERATING SYSTEM (OS) IS SYSTEM SOFTWARE..." (slide 29)](courses/comp4736-p8/figures/mmap-uppercase.png)

This version creates its own file first, then reads it back with ordinary `read()` to prove the file itself changed.

```cpp run pin mmap_file.cpp
// predict: Write the line printed.
#include <cstdio>
#include <cctype>
#include <fcntl.h>
#include <unistd.h>
#include <sys/mman.h>
#include <sys/stat.h>

int main() {
    int fd = open("notes.txt", O_RDWR | O_CREAT | O_TRUNC, 0644);
    write(fd, "pipes and queues\n", 17);

    struct stat info;
    fstat(fd, &info);
    char *p = (char *) mmap(NULL, info.st_size, PROT_READ | PROT_WRITE,
                            MAP_SHARED, fd, 0);
    if (p == MAP_FAILED) { perror("mmap"); return 1; }

    for (off_t i = 0; i < info.st_size; i++)
        p[i] = toupper(p[i]);            // plain memory writes
    munmap(p, info.st_size);
    close(fd);

    char buf[32] = {0};                  // read the file back with read()
    fd = open("notes.txt", O_RDONLY);
    read(fd, buf, sizeof buf - 1);
    close(fd);
    printf("file now holds: %s", buf);
    return 0;
}
```

`fstat(fd, &info);` gives `info.st_size` = 17. `p[i] = toupper(p[i]);` is pointer indexing into the mapped file, and because of `MAP_SHARED` those writes land in `notes.txt`. Change `MAP_SHARED` to `MAP_PRIVATE` and run it again: the file keeps its lowercase text.

## A shared anonymous mapping survives fork() as one copy

After `fork()`, ordinary variables are copied, so a child's change is invisible to the parent. Memory mapped with `MAP_SHARED | MAP_ANONYMOUS` before the fork is the same physical memory in both processes. That makes it the simplest shared memory between related processes.

```cpp run pin mmap_anon.cpp
// predict: Write both lines printed.
#include <cstdio>
#include <unistd.h>
#include <sys/mman.h>
#include <sys/wait.h>

int main() {
    int *shared = (int *) mmap(NULL, sizeof(int), PROT_READ | PROT_WRITE,
                               MAP_SHARED | MAP_ANONYMOUS, -1, 0);
    int normal = 5;
    *shared = 5;
    fflush(stdout);
    if (fork() == 0) {
        *shared = 99;
        normal = 99;
        return 0;
    }
    wait(NULL);
    printf("shared = %d\n", *shared);
    printf("normal = %d\n", normal);
    munmap(shared, sizeof(int));
    return 0;
}
```

The child sets both to 99. `*shared = 99;` writes the shared page, so the parent reads 99. `normal = 99;` writes the child's own copy, so the parent still has 5. An anonymous mapping has no file, which is why `fd` is `-1`. On Linux, `/proc/<pid>/maps` lists such a mapping with permissions `rw-s`, the `s` meaning shared.

## Work out three mappings

New programs; the explanation shows the working.

```quiz
[
  {
    "q": "double d[5]; a double is 8 bytes. How many bytes past d is d + 3?",
    "type": "numeric",
    "answer": 24,
    "tolerance": 0,
    "explain": "Pointer arithmetic counts elements: $\\underbrace{3}_{\\text{elements}} \\times \\underbrace{8}_{\\text{bytes per double}} = 24$ bytes."
  },
  {
    "q": "A program maps a 40-byte file with MAP_PRIVATE and PROT_READ | PROT_WRITE, sets every byte to 'z' through the pointer, and exits. What does the file hold afterwards?",
    "options": ["its original 40 bytes", "40 'z' characters", "nothing: it is truncated", "the program fails to compile"],
    "answer": 0,
    "explain": "MAP_PRIVATE gives the process its own copy; the changes never reach the file. MAP_SHARED would have written them."
  },
  {
    "q": "int *n = mmap(..., MAP_SHARED | MAP_ANONYMOUS, -1, 0); *n = 1; then fork(). The child does *n = *n + 10 and exits; the parent waits, then does *n = *n * 2. What is *n in the parent at the end?",
    "type": "numeric",
    "answer": 22,
    "tolerance": 0,
    "explain": "The page is shared, so the parent sees the child's change: $(\\underbrace{1}_{\\text{start}} + \\underbrace{10}_{\\text{child}}) \\times 2 = 22$."
  },
  {
    "q": "Which prot value maps pages that may not be accessed at all?",
    "options": ["PROT_NONE", "PROT_READ", "PROT_EXEC", "MAP_PRIVATE"],
    "answer": 0,
    "explain": "Slide 28: PROT_NONE \"Pages may not be accessed\". MAP_PRIVATE is a flag, not a prot value."
  }
]
```

```quiz
[
  {
    "q": "mmap() creates a new mapping in the ___ of the calling process.",
    "options": ["virtual address space", "file system", "page table of the kernel only", "stack"],
    "answer": 0,
    "explain": "Slide 26, word for word."
  },
  {
    "q": "In a file mapping, reading or writing the mapped memory causes the file to be read or written.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 26. Slide 29's program uppercases myfile.txt without calling write()."
  },
  {
    "q": "An anonymous mapping is like:",
    "options": ["malloc, with the contents initialized to zero", "a named pipe", "a file opened read-only", "a message queue"],
    "answer": 0,
    "explain": "Slide 26: \"it is like dynamic memory allocation (malloc) and the contents are initialized to zero.\""
  },
  {
    "q": "What does mmap return on error?",
    "options": ["MAP_FAILED", "NULL", "0", "-1 as an int"],
    "answer": 0,
    "explain": "Slide 28: \"the starting address of the mapping on success or MAP_FAILED on error\"."
  },
  {
    "q": "mmap is called with addr = NULL. Who chooses the address?",
    "options": ["the kernel", "the file system", "the compiler", "the other process"],
    "answer": 0,
    "explain": "Slide 28: addr is user specified or generated by the kernel (addr = NULL)."
  },
  {
    "q": "With MAP_SHARED, changes to the mapped memory are visible to other processes that map the same object.",
    "type": "tf",
    "answer": true,
    "explain": "MAP_SHARED writes go to the shared object: the file, and every process mapping it. MAP_PRIVATE keeps them to the caller."
  },
  {
    "q": "In slide 25, myArray is at 0x7fff822ae07c. Where is myArray + 2?",
    "options": ["0x7fff822ae084", "0x7fff822ae07e", "0x7fff822ae080", "0x7fff822ae07c"],
    "answer": 0,
    "explain": "Two ints of 4 bytes: 0x07c + 8 = 0x084. 0x080 is myArray + 1."
  }
]
```
