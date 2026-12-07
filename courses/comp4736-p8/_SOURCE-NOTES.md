# COMP 4736 Part 8 (IPC 2, IPC on Linux): facts, figures and worked answers transcribed from the instructor's deck

Source file: `COMP4736FinalPrep/Part_8_IPC_2.pdf` (61 slides; no title slide, slide 1 is the "IPC - Linux" agenda). Kept outside git; the repo is public.
Every page image was viewed: code, terminal output, tables and figure labels below come from the page images, not a text dump.
Slide footer: "Tanenbaum & Bo, Modern Operating Systems: 4th ed., (c) 2013 Prentice-Hall, Inc." (some slides have no footer). The deck itself is Linux system programming, not textbook material.
Final exam (posted Nov 18, 2026) covers this deck: see `courses/comp4736-p6/_SOURCE-NOTES.md` header for the exam format.
Slide numbers are PDF pages; progressive builds are transcribed once.
Slide images: `slides/NNN.png`, rendered from the PDF at 1080 px and linked under each heading. They are gitignored like the PDF, so they exist only on this machine.

## Agenda (slides 1 and 2)

![slide 1](slides/001.png) ![slide 2](slides/002.png)
- Slide 1, "IPC - Linux":
  0. SYSTEM V IPC vs POSIX IPC
  1. PIPES and NAMED PIPES
  2. SHARED MEMORY and MEMORY MAPPING
  3. MESSAGE QUEUES
  4. SEMAPHORES and NAMED SEMAPHORES
  5. SIGNALS
  6. SOCKET
- Slide 2 repeats it with item 0 highlighted and a different numbering: 0 SYSTEM V IPC vs POSIX IPC, 1 PIPES and NAMED PIPES, 2 SHARED MEMORY and MEMORY MAPPING, 3 MESSAGE QUEUES, 4 SEMAPHORES and NAMED SEMAPHORES, 5 SIGNALS, 6 MEMORY MAPPING, 7 SOCKET.

## System V IPC vs POSIX IPC (slide 3)

![slide 3](slides/003.png)

| | System V | POSIX (Portable Operating System Interface) |
|---|---|---|
| From | AT & T | IEEE |
| Message Queue | msgrcv, msgsnd, msgget | mq_close, mq_getsetattr, mq_open, mq_receive, mq_setattr, mq_timedsend, mq_getattr, mq_notify, mq_overview, mq_send, mq_timedreceive, mq_unlink. linux manual: `man mq_overview` |
| Semaphore | semop, semctl, semget | sem_close, sem_getvalue, sem_open, sem_post, sem_trywait, sem_wait, sem_destroy, sem_init, sem_overview, sem_timedwait, sem_unlink. linux manual: `man sem_overview` |
| Shared Memory | shmat, shmdt, shmget | shm_open, ftruncate, mmap, munmap, shm_unlink, fstat, close, fchown, fchmod. linux manual: `man shm_overview` |

- Naming pattern: System V calls are `msg*`, `sem*`, `shm*` with `get`/`ctl`/`op`/`at`/`dt`; POSIX calls are `mq_*`, `sem_*`, `shm_*` with `open`/`close`/`unlink`.

## ipcs: the man page (slide 4)

![slide 4](slides/004.png)
- Man-page screenshot "IPCS(1) User Commands":
- NAME (yellow box): "ipcs - show information on IPC facilities"
- SYNOPSIS: `ipcs [options]`
- DESCRIPTION (red box): "**ipcs** shows information on System V inter-process communication facilities. By default it shows information about all three resources: shared memory segments, message queues, and semaphore arrays."
- OPTIONS (yellow box):
  - `-i, --id id` "Show full details on just the one resource element identified by id. This option needs to be combined with one of the three resource options: -m, -q or -s."
  - `-h, --help` "Display help text and exit."
  - `-V, --version` "Display version information and exit."
  - Resource options: `-m, --shmems` "Write information about active shared memory segments."; `-q, --queues` "Write information about active message queues."; `-s, --semaphores` "Write information about active semaphore sets."; `-a, --all` "Write information about all three resources (default)."

## ipcs: sample output (slide 5)

![slide 5](slides/005.png)
```text
------ Message Queues --------
key        msqid      owner      perms      used-bytes   messages

------ Shared Memory Segments --------
key        shmid      owner      perms      bytes      nattch     status
0x51011ceb 15         asp        600        3208       1
0x51011d38 19         asp        600        8          1

------ Semaphore Arrays --------
key        semid      owner      perms      nsems
0x51010879 0          asp        600        1
0x51011ce9 2          asp        600        1
0x51011d03 3          asp        600        1
```
- The three section headers are highlighted. No message queues; two shared memory segments (3208 and 8 bytes, 1 attached process each); three semaphore sets of 1 semaphore each.

## Agenda: pipes (slide 6)

![slide 6](slides/006.png)
- Agenda with item 0 renamed "IPCS"; item 1 "PIPES and NAMED PIPES" highlighted.

## Pipes vs named pipes (slide 7)

![slide 7](slides/007.png)
- "**Pipes :** Used for communication between related processes; Are unidirectional"
- "**Named pipes :** Can be used for communication between unrelated processes; Are bidirectional"

## What a pipe is (slide 8)

![slide 8](slides/008.png)
- "A pipe is a unidirectional data channel that is used for interprocess communication."
- "e.g." `echo hello world | wc -c` (highlighted; a callout labels the `|` as "pipe").
- Figure: `cmd1` → pipe → `cmd2`, arrows in at the left and out at the right. Red dashed lines from a "standard input" box, blue dashed lines from a "standard output" box: cmd1's standard output feeds the pipe, and the pipe feeds cmd2's standard input.

## pipe(): creating a pipe (slides 9 and 10)

![slide 9](slides/009.png) ![slide 10](slides/010.png)
- Man-page box: "PIPE(2) ... NAME pipe, pipe2 - create pipe"
```c
#include<stdio.h>
#include<unistd.h>

int main() {
    int pipe_fds[2];
    int return_status;
    return_status = pipe(pipe_fds);
    printf("reading file descriptor : %d\n", pipe_fds[0]);
    printf("writing file descriptor : %d\n", pipe_fds[1]);
    printf("return status           : %d\n", return_status);

    if (return_status == -1) {
        printf(" Pipe creation is failed.\n");
        return 1;
    }
    return 0;
}
```
- Slide 10 callouts: `int pipe_fds[2];` "two file descriptors: read and write"; `pipe(pipe_fds)` "pipe system call"; figure of a pipe with "writing file descriptor: pipe_fds[1]" at the input end and "reading file descriptor: pipe_fds[0]" at the output end.
- Output:
```text
reading file descriptor : 3
writing file descriptor : 4
return status           : 0
```
- Why 3 and 4: descriptors 0, 1, 2 are already stdin, stdout, stderr, so the pipe gets the next two free numbers `[unverified, standard Unix behaviour; the slide does not say]`. `pipe` returns 0 on success, -1 on failure.

## Writing and reading two messages through one pipe (slides 11 to 13)

![slide 11](slides/011.png) ![slide 12](slides/012.png) ![slide 13](slides/013.png)
- Same process writes then reads. Slide 11 callouts: `write(...)` "write system call", `read(...)` "read system call"; pipe figure with "writing file descriptor: pipe_fds[1]" and "reading file descriptor: pipe_fds[0]".
```c
#include<stdio.h>
#include<unistd.h>

int main() {
    int pipe_fds[2];
    int return_status;
    char write_messages[2][30] = {
        "Hello from user 1",
        "Hello from user 2"
    };
    char read_message[30];
    return_status = pipe(pipe_fds);
    if (return_status == -1) {
        printf(" Pipe creation is failed.\n");
        return 1;
    }

    printf("Writing to pipe   : Msg 1 is %s\n", write_messages[0]);
    // Writing to pipe Msg 1
    write(pipe_fds[1], write_messages[0], sizeof(write_messages[0]));
    // Reading from pipe Msg 1
    read(pipe_fds[0], read_message, sizeof(read_message));
    printf("Reading from pipe : Msg 1 is %s\n", read_message);
    printf("\n");

    printf("Writing to pipe   : Msg 2 is %s\n", write_messages[1]);
    // Writing to pipe, Msg 2
    write(pipe_fds[1], write_messages[1], sizeof(write_messages[1]));
    // Reading from pipe, Msg 2
    read(pipe_fds[0], read_message, sizeof(read_message));
    printf("Reading from pipe : Msg 2 is %s\n", read_message);

    return 0;
}
```
- Output (slide 12):
```text
Writing to pipe   : Msg 1 is Hello from user 1
Reading from pipe : Msg 1 is Hello from user 1

Writing to pipe   : Msg 2 is Hello from user 2
Reading from pipe : Msg 2 is Hello from user 2
```
- Slide 13 boxes lines 18-24 green "MSG 1" and lines 26-31 blue "MSG 2".

## Pipe between parent and child: the descriptor picture (slide 14)

![slide 14](slides/014.png)
- Top figure: Parent (purple) with `fd[0] fd[1]`, Child (green) with `fd[0] fd[1]`, both connected to one `pipe` inside a dashed "kernel" box. After `fork()` both processes hold both ends: each `fd[1]` arrow goes into the pipe and each `fd[0]` arrow comes out.
- Bottom figure, labelled `close(fd[0])`: the parent's `fd[0]` and the child's `fd[1]` are crossed out with red X. Remaining (red) path: parent `fd[1]` → pipe → child `fd[0]`. Data flows parent to child only.

## Parent writes, child reads (slide 15)

![slide 15](slides/015.png)
```c
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <string.h>
#include <wait.h>

#define BUFFER_SIZE 256

int main() {
    int pipefd[2];
    char buffer[BUFFER_SIZE];
    pid_t pid;

    if (pipe(pipefd) == -1) {
        perror("Pipe creation failed");
        exit(EXIT_FAILURE);
    }
    pid = fork();
    if (pid < 0) {
        perror("Fork failed");
        exit(EXIT_FAILURE);
    }
    if (pid == 0) {
        close(pipefd[1]);
        int num_bytes = read(pipefd[0], buffer, BUFFER_SIZE);
        if (num_bytes > 0) {
            printf("Child: Received message from parent: %s\n", buffer);
        }
        close(pipefd[0]);
        exit(EXIT_SUCCESS);
    } else {
        close(pipefd[0]);
        const char* message = "Hello from parent!";
        size_t num_bytes = write(pipefd[1], message, strlen(message) + 1);
        close(pipefd[1]);
        wait(NULL);
        exit(EXIT_SUCCESS);
    }
    return 0;
}
```
- The child branch (lines 23-28, green box) is linked by an arrow to the child's crossed-out `fd[1]`; the parent branch (lines 31-37, blue box) to the parent's crossed-out `fd[0]`. Each side closes the end it does not use. The pipe is created before `fork()` so both processes inherit it.
- Output: `Child: Received message from parent: Hello from parent!`
- `strlen(message) + 1` sends the terminating `'\0'` too, so the child can print `buffer` as a string.

## Named pipes (FIFO): mkfifo (slide 16)

![slide 16](slides/016.png)
- "Named pipes are used for interprocess communication. They are device files."
- `mkfifo` (highlighted). Man page "MKFIFO(1) User Commands": NAME "mkfifo - make FIFOs (named pipes)"; SYNOPSIS `mkfifo [OPTION]... NAME...`; DESCRIPTION "Create named pipes (FIFOs) with the given NAMEs."

## Named pipes: mknod (slide 17)

![slide 17](slides/017.png)
- `mknod` (highlighted). Man page "MKNOD(1) User Commands": NAME "mknod - make block or character special files"; SYNOPSIS `mknod [OPTION]... NAME TYPE [MAJOR MINOR]`; DESCRIPTION "Create the special file NAME of the given TYPE."

## mkfifo in a shell (slide 18)

![slide 18](slides/018.png)
```text
~$ mkfifo FIFO
~$ ls -al | grep FIFO
prw-r--r-- 1 user user    0 Jun 12 03:41 FIFO
```
- Callouts: "name" on `FIFO`; "named pipe" on the leading `p` of `prw-r--r--` (file type p = pipe). Size 0.
- Two terminals: (1) `~$ pstree -p -T > FIFO` (writer, blocks until a reader opens); (2) `~$ cat < FIFO` prints:
```text
tini(1)---sh(7)---node(8)-+-bash(575)---pstree(960)
                          |-bash(928)---cat(972)
                          `-sshd(23)
```
- Two unrelated shells (bash 575 and bash 928) communicate through the FIFO's name.

## mknod(2) (slide 19)

![slide 19](slides/019.png)
- Man page "MKNOD(2) Linux Programmer's Manual": NAME "mknod, mknodat - create a special or ordinary file"
```c
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>

int mknod(const char *pathname, mode_t mode, dev_t dev);
```

## mknod in a shell (slide 20)

![slide 20](slides/020.png)
```text
~$ mknod FIFO_NOD  p
~$ ls -al | grep FIFO_NOD
prw-r--r-- 1 user user    0 Jun 12 03:52 FIFO_NOD
```
- Callouts: "name" on `FIFO_NOD`; "type (named pipe)" on `p`; "named pipe" on the leading `p`.
- Two terminals: (1) `~$ ls -al > FIFO_NOD`; (2) `~$ wc -w < FIFO_NOD` prints `123`.

## mknod and mknodat (slide 21)

![slide 21](slides/021.png)
- Man page "MKNOD(2) Linux Programmer's Manual", heading "Mknod":
```c
#include <sys/types.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>

int mknod(const char *pathname, mode_t mode, dev_t dev);

#include <fcntl.h>           /* Definition of AT_* constants */
#include <sys/stat.h>

int mknodat(int dirfd, const char *pathname, mode_t mode, dev_t dev);
```

## mkfifo(3) and mkfifoat (slide 22)

![slide 22](slides/022.png)
- Man page "MKFIFO(3) Linux Programmer's Manual": NAME "mkfifo, mkfifoat - make a FIFO special file (a named pipe)"
```c
#include <sys/types.h>
#include <sys/stat.h>

int mkfifo(const char *pathname, mode_t mode);

#include <fcntl.h>           /* Definition of AT_* constants */
#include <sys/stat.h>

int mkfifoat(int dirfd, const char *pathname, mode_t mode);
```
- Note the two levels: `mkfifo`/`mknod` are shell commands (section 1) and library/system calls (sections 3/2) with the same names.

## Agenda: shared memory (slide 23)

![slide 23](slides/023.png)
- Agenda (0 IPCS ... 7 SOCKET) with "2. SHARED MEMORY and MEMORY MAPPING" highlighted.

## Arrays in C (slides 24 and 25)

![slide 24](slides/024.png) ![slide 25](slides/025.png)
- Slide 24: `int myArray[3]={100, 200, 300}` with `myArray + 0` → `*myArray` = 100 (red), `myArray + 1` → `*(myArray + 1)` = 200 (green), `myArray + 2` → `*(myArray + 2)` = 300 (blue).
- Slide 25 program:
```c
#include <stdio.h>
int main()
{
    int myArray[3] = {100, 200, 300};

    printf("\n");
    printf("\t %d] %p %d \n", __LINE__, myArray, *myArray);
    printf("\t %d] %p %d \n", __LINE__, myArray+1, *(myArray+1));
    printf("\t %d] %p %d \n", __LINE__, myArray+2, *(myArray+2));
    printf("\n");
    printf("\t %d] %p %d \n", __LINE__, &myArray[0], myArray[0]);
    printf("\t %d] %p %d \n", __LINE__, &myArray[1], myArray[1]);
    printf("\t %d] %p %d \n", __LINE__, &myArray[2], myArray[2]);

    return 0;
}
```
- Output (arrows link line 7 to "7]" and line 13 to "13]"):
```text
7] 0x7fff822ae07c 100
8] 0x7fff822ae080 200
9] 0x7fff822ae084 300

11] 0x7fff822ae07c 100
12] 0x7fff822ae080 200
13] 0x7fff822ae084 300
```
- `myArray + i` and `&myArray[i]` are the same address; addresses step by 4 bytes (one `int`). This is the pointer arithmetic used on `mmap`'d memory next.

## Memory mapping: mmap (slide 26)

![slide 26](slides/026.png)
- "mmap() creates a new mapping in the virtual address space of the calling process."
- "**File mapping:** reading or writing to those areas of memory causes the file to be read or written."
- "**Anonymous mapping:** it is like dynamic memory allocation(malloc) and the contents are initialized to zero."

## mmap(2) man page (slide 27)

![slide 27](slides/027.png)
- "MMAP(2) Linux Programmer's Manual"; NAME (highlighted) "mmap, munmap - map or unmap files or devices into memory"
```c
#include <sys/mman.h>

void *mmap(void *addr, size_t length, int prot, int flags,
           int fd, off_t offset);
int munmap(void *addr, size_t length);
```

## mmap parameters (slide 28)

![slide 28](slides/028.png)
- **return**: "the starting address of the mapping on success or MAP_FAILED on error"
- **addr (virtual address)**: "user specified or generated by the kernel (addr = NULL)"
- **length**: "the size of mapping in bytes"
- **prot**: "it is either PROT_NONE or the bitwise OR of one or more of the following flags:" PROT_EXEC "Pages may be executed"; PROT_READ "Pages may be read"; PROT_WRITE "Pages may be written"; PROT_NONE "Pages may not be accessed"
- **flags**: "mapping type (MAP_SHARED or MAP_PRIVATE)"
- **fd**: "the file descriptor identifying the file to be mapped"
- **offset**: "the starting point of the file, e.g. offset is 0 if the entire file is mapped"

## mmap example: uppercase a file in place (slide 29)

![slide 29](slides/029.png)
```c
#include <stdio.h>
#include <stdlib.h>
#include <sys/mman.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <unistd.h>
#include <ctype.h>

int main() {
    int fd;
    struct stat file_info;
    char *mapped_file;

    fd = open("myfile.txt", O_RDWR); // Open the file
    if (fd == -1) {
        perror("open");
        exit(EXIT_FAILURE);
    }
    if (fstat(fd, &file_info) == -1) {      // Get the file size
        perror("fstat");
        exit(EXIT_FAILURE);
    }
    off_t file_size = file_info.st_size;
    mapped_file = mmap(NULL, file_size, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
    if (mapped_file == MAP_FAILED) {
        perror("mmap");
        exit(EXIT_FAILURE);
    }

    for (off_t i = 0; i < file_size; i++) {
        mapped_file[i] = toupper(mapped_file[i]);
    }

    if (munmap(mapped_file, file_size) == -1) {
        perror("munmap");
        exit(EXIT_FAILURE);
    }

    if (close(fd) == -1) {
        perror("close");
        exit(EXIT_FAILURE);
    }
    return 0;
}
```
- `myfile.txt` before: "An operating system (OS) is system software that manages computer hardware and software resources, and provides common services for computer programs."
- After (arrow down): "AN OPERATING SYSTEM (OS) IS SYSTEM SOFTWARE THAT MANAGES COMPUTER HARDWARE AND SOFTWARE RESOURCES, AND PROVIDES COMMON SERVICES FOR COMPUTER PROGRAMS."
- No `write()` call: with `MAP_SHARED`, writing to the mapped memory changes the file.

## Shared memory (slide 30)

![slide 30](slides/030.png)
- "A memory shared between two or more processes is called shared memory."
- Figure: "Process 1" and "Process 2", dashed arrows from each down to one "Shared memory" box.

## System V shared memory: the calls (slide 31)

![slide 31](slides/031.png)
- "A memory shared between two or more processes is called shared memory."
- Man-page excerpt "Shared memory segments": "System V shared memory allows processes to share a region a memory (a "segment"). POSIX shared memory is an alternative API for achieving the same result; see **shm_overview**(7)."
- "The System V shared memory API consists of the following system calls:"
  - `shmget(2)` "Create a new segment or obtain the ID of an existing segment. This call returns an identifier that is used in the remaining APIs."
  - `shmat(2)` "Attach an existing shared memory object into the calling process's address space."
  - `shmdt(2)` "Detach a segment from the calling process's address space."
  - `shmctl(2)` "Perform various control operations on a segment, including deletion."

## ftok and shmget (slide 32)

![slide 32](slides/032.png)
- Headers: `#include <sys/ipc.h>` and `#include <sys/shm.h>`
- "**ftok** : convert a pathname and a project identifier to a System V IPC key" — `key_t ftok(const char *pathname, int proj_id);`
- "**shmget** : allocates a System V shared memory segment" — `int shmget(key_t key, size_t size, int shmflg);`

## shmat, shmdt, shmctl (slide 33)

![slide 33](slides/033.png)
- "**shmat** : attaches the shared memory segment to the address space of the calling process." — `void *shmat(int shmid, const void *shmaddr, int shmflg);`
- "**Shmdt** : detaches the shared memory segment from the address space of the calling process." — `int shmdt(const void *shmaddr);`
- "**Shmctl** : performs the control operations on the shared memory segment" — `int shmctl(int shmid, int cmd, struct shmid_ds *buf);`
- Order of use: `ftok` → `shmget` → `shmat` → use the pointer → `shmdt` → `shmctl` (to delete).

## POSIX shared memory calls (slide 34)

![slide 34](slides/034.png)

| Call | What it does |
|---|---|
| shm_open | create and open a new object, or open an existing object. |
| ftruncate | set the size of the shared memory object. (A newly created shared memory object has a length of zero.) |
| mmap | map the shared memory object into the virtual address space of the calling process. |
| shm_unlink | unmap the shared memory object from the virtual address space of the calling process. |
| close | close the file descriptor allocated by shm_open when it is no longer needed. |
| fstat | obtain a stat structure that describes the shared memory object. |
| fchown | to change the ownership of a shared memory object. |
| fchmod | to change the permissions of a shared memory object. |

- (The slide's `shm_unlink` row says "unmap ... from the virtual address space"; in the Linux manual `shm_unlink` removes the object's name and `munmap` unmaps `[unverified, from the Linux man pages; the slide text is transcribed as shown]`.)

## Agenda: message queues (slide 35)

![slide 35](slides/035.png)
- Agenda with "3. MESSAGE QUEUES" highlighted.

## System V message queues (slide 36)

![slide 36](slides/036.png)
- Man-page excerpt "Message queues": "System V message queues allow data to be exchanged in units called messages. Each messages can have an associated priority, POSIX message queues provide an alternative API for achieving the same result; see **mq_overview**(7)."
- Figure, labelled "Massage Queue" (sic): "Process A" → a row of 12 cells → "Process B".
- "The System V message queue API consists of the following system calls:"
  - `msgget(2)` "Create a new message queue or obtain the ID of an existing message queue. This call returns an identifier that is used in the remaining APIs."
  - `msgsnd(2)` "Add a message to a queue."
  - `msgrcv(2)` "Remove a message from a queue."
  - `msgctl(2)` "Perform various control operations on a queue, including deletion."

## POSIX message queue calls (slide 37)

![slide 37](slides/037.png)

| Call | What it does |
|---|---|
| mq_open | creates a new POSIX message queue or opens an existing queue. |
| mq_close | close a message queue descriptor |
| mq_unlink | remove a message queue |
| mq_send | send a message to a message queue |
| mq_receive | receive a message from a message queue |
| mq_notify | register for notification when a message is available |
| mq_getattr, mq_setattr | get/set message queue attributes |

## Message queue demo: sending (slide 38)

![slide 38](slides/038.png)
- Two terminals (`asp@asp-VirtualBox:~/Desktop/OS/temp`). Sender:
```text
~/Desktop/OS/temp$ ./ww
Message Queue is ready to send messages.
Enter lines of text, enter 'end' to quit:
MSG 1
MSG 2
MSG 3
MSG 4
MSG 5
```
- Other terminal:
```text
~/Desktop/OS/temp$ ipcs -q

------ Message Queues --------
key        msqid      owner      perms      used-bytes   messages
0x42051a1a 1          asp        777        35           5
```
- Yellow brace and arrow link the five typed lines to `messages 5`. The queue holds them until someone reads; 35 used bytes = 5 messages × 7 bytes ("MSG n" + newline + `'\0'`) `[unverified: inferred from the numbers]`.

## Message queue demo: receiving (slide 39)

![slide 39](slides/039.png)
```text
~/Desktop/OS/temp$ ./rr
Message Queue is ready to receive messages.
received: "MSG 1"
received: "MSG 2"
received: "MSG 3"
received: "MSG 4"
received: "MSG 5"
```
- `ipcs -q` before: `0x42051a1a 1 asp 777 35 5`; after: `0x42051a1a 1 asp 777 0 0`. Arrows show used-bytes 35 → 0 and messages 5 → 0. Messages come out in the order they went in, and reading removes them.
- The queue (msqid 1) still exists after it is emptied; it lives until deleted with `msgctl`.

## Agenda: semaphores (slide 40)

![slide 40](slides/040.png)
- Agenda with "4. SEMAPHORES and NAMED SEMAPHORES" highlighted.

## Named vs unnamed semaphores (slide 41)

![slide 41](slides/041.png)
- "**Named semaphores:** Identified by a name (e.g /my_semaphore), and can be used to synchronize multiple processes"
- "**Unnamed semaphores (memory based) :** Used to synchronize threads within the same process"

## Unnamed semaphore example (slide 42)

![slide 42](slides/042.png)
- Box: `down(s) ---> sem_wait(&s)` and `up(s) ---> sem_post(&s)` (maps Part 6-7's P/V to POSIX names).
```c
#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>
#include <stdlib.h>

sem_t s;
int sem_value;

void critical_region(){
  printf("Inside critical region.\n");
}

int main(){
    sem_init(&s, 0, 1);

    sem_getvalue(&s, &sem_value);
    printf("Line %d, Semaphore value before sem_wait: %d \n", __LINE__, sem_value);
    sem_wait(&s);
    sem_getvalue(&s, &sem_value);
    printf("Line %d, Semaphore value after  sem_wait: %d \n", __LINE__, sem_value);
    critical_region();
    sem_post(&s);
    sem_getvalue(&s, &sem_value);
    printf("Line %d, Semaphore value after sem_post : %d \n", __LINE__, sem_value);
}
```
- Output:
```text
Line 17, Semaphore value before sem_wait: 1
Line 20, Semaphore value after  sem_wait: 0
Inside critical region.
Line 24, Semaphore value after sem_post : 1
```
- `sem_init(&s, 0, 1)`: second argument 0 = shared between threads of this process (not processes), third = initial value 1 `[unverified, from the sem_init man page; the slide does not explain the arguments]`.

## Named semaphore example (slide 43)

![slide 43](slides/043.png)
```c
#include <stdio.h>
#include <fcntl.h>
#include <unistd.h>
#include <semaphore.h>

int main()
{
    sem_t* semaphore = sem_open("/mySem", O_CREAT, 0644, 1);  // create named semaphore
    if (semaphore == SEM_FAILED)
    {
        perror("Error creating semaphore.\n");
        return 1;
    }
    sem_wait(semaphore);  // down(s)
    printf("Entered critical section.\n");
    sleep(100);
    sem_post(semaphore);  // up(s)
    sem_close(semaphore);  // close semaphore
    sem_unlink("/mySem");  // remove named semaphore
    return 0;
}
```
- Terminal (annotated "location" and "removed"):
```text
asp@asp-VB:/$ ls  /dev/shm/
sem.mySem
asp@asp-VB:/$ hexdump /dev/shm/sem.mySem
0000000 0000 0000 0000 0000 0080 0000 0000 0000
0000010 0000 0000 0000 0000 0000 0000 0000 0000
0000020
asp@asp-VB:/$ ls  /dev/shm/
asp@asp-VB:/$
```
- An orange arrow links `"/mySem"` in `sem_open` to the file `sem.mySem` in `/dev/shm/` (named semaphores live there as files). A blue arrow links `sem_unlink` to the second `ls`, which shows the file gone. The value bytes are 0 in the hexdump because the program is inside `sleep(100)` after `sem_wait` `[inferred]`.

## System V semaphores (slide 44)

![slide 44](slides/044.png)
- Man-page excerpt "Semaphore sets": "System V semaphores allow processes to synchronize their actions System V semaphores are allocated in groups called sets; each semaphore in a set is a counting semaphore. The System V semaphore API consists of the following system calls:"
  - `semget(2)` "Create a new set or obtain the ID of an existing set. This call returns an identifier that is used in the remaining APIs."
  - `semop(2)` "Perform operations on the semaphores in a set."
  - `semctl(2)` "Perform various control operations on a set, including deletion."

## POSIX semaphores: sem_wait and sem_post (slide 45)

![slide 45](slides/045.png)
- "sem_wait, sem_timedwait, sem_trywait - lock a semaphore"
```c
#include <semaphore.h>
int sem_wait(sem_t *sem);
int sem_trywait(sem_t *sem);
int sem_timedwait(sem_t *sem, const struct timespec *abs_timeout);
```
- "**sem_wait**() decrements (locks) the semaphore pointed to by sem. If the semaphore's value is greater than zero, then the decrement proceeds, and the function returns, immediately. If the semaphore currently has the value zero, then the call blocks until either it becomes possible to perform the decrement (i.e., the semaphore value rises above zero), or a signal handler interrupts the call."
- "sem_post - unlock a semaphore" — `int sem_post(sem_t *sem);`
- "**sem_post**() increments (unlocks) the semaphore pointed to by sem. If the semaphore's value consequently becomes greater than zero, then another process or thread blocked in a **sem_wait**(3) call will be woken up and proceed to lock the semaphore."

## Agenda: signals (slide 46)

![slide 46](slides/046.png)
- Agenda with "5. SIGNALS" highlighted.

## Signals and kill -l (slide 47)

![slide 47](slides/047.png)
- "A signal is a software interrupt (or an event) generated by the system (e.g. divide by zero and so on) or generated by the user programmatically in response to an action or a condition."
- `kill -l` output; callouts "signal number(3)" and "signal (SIGQUIT)" on `3) SIGQUIT`:
```text
 1) SIGHUP       2) SIGINT       3) SIGQUIT      4) SIGILL       5) SIGTRAP
 6) SIGABRT      7) SIGBUS       8) SIGFPE       9) SIGKILL     10) SIGUSR1
11) SIGSEGV     12) SIGUSR2     13) SIGPIPE     14) SIGALRM     15) SIGTERM
16) SIGSTKFLT   17) SIGCHLD     18) SIGCONT     19) SIGSTOP     20) SIGTSTP
21) SIGTTIN     22) SIGTTOU     23) SIGURG      24) SIGXCPU     25) SIGXFSZ
26) SIGVTALRM   27) SIGPROF     28) SIGWINCH    29) SIGIO       30) SIGPWR
31) SIGSYS      34) SIGRTMIN    35) SIGRTMIN+1  36) SIGRTMIN+2  37) SIGRTMIN+3
38) SIGRTMIN+4  39) SIGRTMIN+5  40) SIGRTMIN+6  41) SIGRTMIN+7  42) SIGRTMIN+8
43) SIGRTMIN+9  44) SIGRTMIN+10 45) SIGRTMIN+11 46) SIGRTMIN+12 47) SIGRTMIN+13
48) SIGRTMIN+14 49) SIGRTMIN+15 50) SIGRTMAX-14 51) SIGRTMAX-13 52) SIGRTMAX-12
53) SIGRTMAX-11 54) SIGRTMAX-10 55) SIGRTMAX-9  56) SIGRTMAX-8  57) SIGRTMAX-7
58) SIGRTMAX-6  59) SIGRTMAX-5  60) SIGRTMAX-4  61) SIGRTMAX-3  62) SIGRTMAX-2
63) SIGRTMAX-1  64) SIGRTMAX
```
- (No 32 or 33 in the list.)

## Keyboard signals and kill -s (slide 48)

![slide 48](slides/048.png)
- Slide header: "ctrl+Z **SIGSTOP(19)**" and "ctrl+c **SIGINT(2)**".
  - Trap: in Linux, Ctrl+Z sends SIGTSTP (20), which can be caught; SIGSTOP (19) cannot be caught or ignored `[unverified, from standard Linux behaviour; the slide says SIGSTOP(19)]`. Answer with the slide's pairing if an exam item quotes it.
```text
~$ kill -l | grep SIGSTOP
16) SIGSTKFLT   17) SIGCHLD   18) SIGCONT   19) SIGSTOP   20) SIGTSTP
~$ kill -l | grep SIGINT
 1) SIGHUP       2) SIGINT     3) SIGQUIT    4) SIGILL     5) SIGTRAP
```
```text
~$ sleep 300000 &
[1] 491
~$ jobs
[1]+  Running                 sleep 300000 &
~$ kill -s SIGSTOP 491

[1]+  Stopped                 sleep 300000
~$ kill -s SIGCONT  491
~$ jobs
[1]+  Running                 sleep 300000 &
~$ kill -s SIGKILL   491
~$ jobs
[1]+  Killed                  sleep 300000
```

## What can happen to a signal (slide 49)

![slide 49](slides/049.png)
- "A raised signal: Can be handled by user; Can be ignored (**SIG_IGN**); Can be handled by default action (**SIG_DFL**)"
- Man page "SIGNAL(2) Linux Programmer's Manual": NAME "signal - ANSI C signal handling"
```c
#include <signal.h>

typedef void (*sighandler_t)(int);

sighandler_t signal(int signum, sighandler_t handler);
```
- DESCRIPTION: "**signal**() sets the disposition of the signal signum to handler, which is either **SIG_IGN**, **SIG_DFL**, or the address of a programmer-defined function (a "signal handler")."

## Catching SIGINT (slide 50)

![slide 50](slides/050.png)
```c
#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <signal.h>

void user_proc(int);
int main()
{
    pid_t pid;
    pid = getpid();
    signal(SIGINT, user_proc);
    while (1)
    {
        printf("pid = %d\n", pid);
        printf("First example!\n");
        sleep(1);
    }
    return 0;
}

void user_proc(int signum)
{

    printf("\nThe caught signal number is %d. \n", signum);
    exit(1);
}
```
- Run 1 (stopped from another terminal with `kill -s SIGINT  1121`):
```text
First example!
pid = 1121
First example!
pid = 1121
First example!

The caught signal number is 2.
```
- Run 2 (`./a.out`, stopped with Ctrl+C; callout "ctrl+c" on `^C`):
```text
pid = 1275
First example!
pid = 1275
First example!
^C
The caught signal number is 2.
```
- Both ways deliver signal 2 (SIGINT); the handler prints it and calls `exit(1)`.

## Ignoring SIGINT: SIG_IGN (slide 51)

![slide 51](slides/051.png)
- Same program as slide 50 except line 11 is `signal(SIGINT, SIG_IGN);` (highlighted). `user_proc` is still defined but never installed.
- Terminal: `~$ kill -2   1680` (SIGINT, ignored: the program keeps printing), then `~$ kill -9   1680` (highlighted; SIGKILL). The program's window shows:
```text
pid = 1680
First example!
Killed
```
- A red arrow ties `kill -9` to "Killed". SIGKILL (9) cannot be ignored or caught.

## Default action: SIG_DFL (slide 52)

![slide 52](slides/052.png)
- Same program with `signal(SIGINT, SIG_DFL);` (highlighted).
- Run 1: `~$ kill -2   1813` (highlighted). Output just stops after `pid = 1813` / `First example!` and returns to `~$`: the default action for SIGINT terminates the process, and no "caught signal" line prints.
- Run 2: `./a.out`, `pid = 1877`, Ctrl+C (`^C` highlighted, callout "ctrl+c"), back to `~$`, no handler output.
- Summary of slides 50-52: handler → prints "The caught signal number is 2." then `exit(1)`; `SIG_IGN` → SIGINT has no effect (needs `kill -9`); `SIG_DFL` → process terminates silently.

## Agenda: socket (slide 53)

![slide 53](slides/053.png)
- Agenda with "6. SOCKET" highlighted.

## socket(2) (slide 54)

![slide 54](slides/054.png)
- "SOCKET(2) Linux Programmer's Manual" (SOCKET(2) highlighted). NAME: "socket - create an endpoint for communication / returns a file descriptor that refers to that endpoint."
```c
#include <sys/types.h>          /* See NOTES */
#include <sys/socket.h>

int socket(int domain, int type, int protocol);
```

## socket() parameters (slide 55)

![slide 55](slides/055.png)

| Parameter | Value | Description |
|---|---|---|
| Domain | AF_UNIX | Local communication |
| | AF_LOCAL | Synonym for AF_UNIX |
| | AF_INET | IPv4 Internet protocols |
| | AF_INET6 | v6 Internet protocols |
| Type | SOCK_STREAM | Provides sequenced, reliable, two-way, connection-based byte streams. (callout **TCP**) |
| | SOCK_DGRAM | Supports datagrams (connectionless, unreliable messages of a fixed maximum length) (callout **UDP**) |
| | SOCK_RDM | Provides a reliable datagram layer that does not guarantee ordering. |
| | SOCK_RAW | Provides raw network protocol access. |
| Protocol | 0 | |

## /etc/protocols (slide 56)

![slide 56](slides/056.png)
```text
~$ cat  /etc/protocols
# Internet (IP) protocols
#
# Updated from http://www.iana.org/assignments/protocol-numbers and other
# sources.
# New protocols will be added on request if they have been officially
# assigned by IANA and are not historical.
# If you need a huge list of used numbers please install the nmap package.

ip      0       IP              # internet protocol, pseudo protocol number
hopopt  0       HOPOPT          # IPv6 Hop-by-Hop Option [RFC1883]
icmp    1       ICMP            # internet control message protocol
igmp    2       IGMP            # Internet Group Management
ggp     3       GGP             # gateway-gateway protocol
ipencap 4       IP-ENCAP        # IP encapsulated in IP (officially ``IP'')
```
- Protocol 0 = "IP, pseudo protocol number": passing 0 lets the system pick the default protocol for the domain and type `[inferred]`.

## TCP socket calls (slide 57)

![slide 57](slides/057.png)
- "SOCKET-TCP" flow chart:
  - server: `socket()` → `bind()` → `listen()` → `accept()` → `read()` → `write()` → `close()`
  - client: `socket()` → `connect()` → `write()` → `read()` → `close()`
  - Red arrows: client `connect()` → server `accept()`; client `write()` → server `read()`. Green arrow: server `write()` → client `read()`.
- Only the server calls `bind`, `listen`, `accept`; only the client calls `connect`.

## UDP socket calls (slide 58)

![slide 58](slides/058.png)
- "SOCKET-UDP" flow chart:
  - server: `socket()` → `bind()` → `recvfrom()` → `sendto()` → `close()`
  - client: `socket()` → `sendto()` → `recvfrom()` → `close()`
  - Red arrow: client `sendto()` → server `recvfrom()`. Green arrow: server `sendto()` → client `recvfrom()`.
- No `listen`, `accept` or `connect`: UDP is connectionless.

## socketpair (slide 59)

![slide 59](slides/059.png)
- "The **socketpair()** system call facilitates the creation of a Unix socket that enables bidirectional communication, allowing data to be transmitted and received in both directions."
- Man page "SOCKETPAIR(2)": NAME (highlighted) "socketpair - create a pair of connected sockets"
```c
#include <sys/types.h>          /* See NOTES */
#include <sys/socket.h>

int socketpair(int domain, int type, int protocol, int sv[2]);
```
- DESCRIPTION: "The **socketpair**() call creates an unnamed pair of connected sockets in the specified domain, of the specified type, and using the optionally specified protocol. For further details of these arguments, see **socket**(2)."
- "The file descriptors used in referencing the new sockets are returned in sv[0] and sv[1]. The two sockets are indistinguishable."
- Contrast with `pipe()`: a pipe's `[0]` only reads and `[1]` only writes; either end of a socketpair can read and write.

## socketpair example (slide 60)

![slide 60](slides/060.png)
```c
#include <stdio.h>
#include <unistd.h>
#include <sys/socket.h>

int BUF_SIZE = 10;
int main( ) {
    int sock[2];
    char buf[BUF_SIZE];
    if (socketpair(PF_LOCAL, SOCK_DGRAM, 0, sock) < 0) {
        perror("socketpair failed!");
        return 1;
    }
    for (int i = 0; i < 10; i += 2) {
        sleep(1);
        sprintf(buf, "Message %d", i);
        write(sock[1], buf, sizeof(buf));
        read( sock[0], buf, BUF_SIZE);
        printf("-> %s \n", buf);
    }
    close(sock[0]);
    close(sock[1]);
    return 0;
}
```
- Output:
```text
-> Message 0
-> Message 2
-> Message 4
-> Message 6
-> Message 8
```
- `i` steps 0, 2, 4, 6, 8 (`i += 2`, stops before 10), so five messages. "Message 8" is 9 characters + `'\0'` = 10 bytes, exactly `BUF_SIZE`.

## socket() domains, full man-page list (slide 61)

![slide 61](slides/061.png)
- Title "Domain:". Man page text: "The domain argument specifies a communication domain; this selects the protocol family which will be used for communication. These families are defined in <sys/socket.h>. The formats currently understood by the Linux kernel include:"

| Name | Purpose | Man page |
|---|---|---|
| AF_UNIX | Local communication | unix(7) |
| AF_LOCAL | Synonym for AF_UNIX | |
| AF_INET | IPv4 Internet protocols | ip(7) |
| AF_AX25 | Amateur radio AX.25 protocol | ax25(4) |
| AF_IPX | IPX - Novell protocols | |
| AF_APPLETALK | AppleTalk | ddp(7) |
| AF_X25 | ITU-T X.25 / ISO-8208 protocol | x25(7) |
| AF_INET6 | IPv6 Internet protocols | ipv6(7) |
| AF_DECnet | DECet protocol sockets | |
| AF_KEY | Key management protocol, originally developed for usage with IPsec | |
| AF_NETLINK | Kernel user interface device | netlink(7) |
| AF_PACKET | Low-level packet interface | packet(7) |
| AF_RDS | Reliable Datagram Sockets (RDS) protocol | rds(7), rds-rdma(7) |
| AF_PPPOX | Generic PPP transport layer, for setting up L2 tunnels (L2TP and PPPoE) | |
| AF_LLC | Logical link control (IEEE 802.2 LLC) protocol | |
| AF_IB | InfiniBand native addressing | |
| AF_MPLS | Multiprotocol Label Switching | |
| AF_CAN | Controller Area Network automotive bus protocol | |

- Slide 60 uses `PF_LOCAL` where the man page says `AF_LOCAL`. On Linux the `PF_*` names equal the `AF_*` values `[unverified, general Linux knowledge]`.
- End of deck (61 slides).
