---
title: Every list, table and formula across Parts 6 to 10
minutes: 15
---

This is the whole course on one page, for the last read before the gym. Each table is the one-page summary from that deck's recall drill. The calculation checklists come first because Part 2's marks come from them.

## The calculations, step by step

| Question type | Steps |
|---|---|
| Hole selection | Successive requests shrink holes. First: from the start. Next: from the last hole used. Best: smallest that fits. Worst: largest. Answer with the original size |
| Page table, decimal | page = ⌊v / page size⌋, offset = v − page × size, physical = frame × size + offset; X → PF. Sizes: count the K in one row; bits = log2 of the total |
| Page table, hex | 4 KB pages: first hex digit = page, last three = offset. Replace the page with the frame; the offset is copied |
| Two-level | Frame size from the physical column (4 bytes: 2 offset bits; 8 bytes: 3). Split from the right: offset, PT2, PT1. Absent table or x → PF. Memory = frame × size + offset |
| Graph to matrices | Dots → E. Resource → process: C. Process → resource: R. A = E − column sums of C. Run any row with R ≤ A, add its C to A; unmarked rows are deadlocked |
| Banker's (one resource) | Free = total − Σ has; needs = max − has; run whoever fits, add back its has; safe if all finish |
| Trajectory | Read the axis labels. Both holding one device = forbidden. Request into a forbidden box → refuse, B waits |
| Buddy | Round up to a power of two; split the smallest fitting block, keep the lower half; on release merge with the free buddy, repeat up |
| Page size | overhead = se/p + p/2; p* = √(2se); at p* the overhead equals p* |
| Counts | pages = 2^virtual bits / page size; frames = physical size / page size; inverted entries = frames |

## Parts 6 and 7: synchronization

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

The four conditions for a good solution: no two processes inside their critical regions at once; no assumptions about speeds or the number of CPUs; no process outside its critical region blocks another; no process waits forever.

## Part 8: IPC on Linux

| Mechanism | Calls | Key fact |
|---|---|---|
| Pipe | `pipe(fd)`, `read`, `write`, `close` | Unidirectional, related processes; `fd[0]` reads, `fd[1]` writes |
| Named pipe | `mkfifo NAME`, `mknod NAME p`, `open` | Bidirectional, unrelated processes; type `p`, size 0; `open` blocks until the other side opens |
| mmap | `mmap`, `munmap` | File mapping writes the file; anonymous is like malloc, zeroed; `MAP_SHARED` vs `MAP_PRIVATE` |
| Shared memory (System V) | `ftok`, `shmget`, `shmat`, `shmdt`, `shmctl` | Stays until `shmctl IPC_RMID`; `nattch` counts attached processes |
| Shared memory (POSIX) | `shm_open`, `ftruncate`, `mmap`, `shm_unlink` | New object has length 0 |
| Message queue (System V) | `msgget`, `msgsnd`, `msgrcv`, `msgctl` | Units called messages; first in, first out; outlives the sender |
| Message queue (POSIX) | `mq_open`, `mq_send`, `mq_receive`, `mq_close`, `mq_unlink`, `mq_notify` | |
| Semaphore (POSIX) | `sem_open` (named), `sem_init` (unnamed), `sem_wait`, `sem_post`, `sem_unlink` | Named: processes, `/dev/shm/sem.NAME`; unnamed: threads of one process |
| Semaphore (System V) | `semget`, `semop`, `semctl` | Allocated in sets |
| Signal | `signal`, `kill`, `raise` | Software interrupt from the system or the user; handler, `SIG_IGN`, `SIG_DFL`; Ctrl+C = SIGINT 2; SIGKILL 9 cannot be ignored |
| Socket | `socket`, `bind`, `listen`, `accept`, `connect`, `read`, `write`, `sendto`, `recvfrom`, `close`, `socketpair` | `SOCK_STREAM` = TCP, `SOCK_DGRAM` = UDP; `socketpair` ends are indistinguishable |

## Part 9: deadlocks

| Topic | Key facts |
|---|---|
| Deadlock | All members blocked, each waiting for an event only another member can cause |
| Resources | Request, use, release; preemptable (memory) vs nonpreemptable (Blu-ray mid-burn) |
| Lock order | Same order: deadlock-free. Opposite orders: potential deadlock |
| Four conditions | Mutual exclusion, hold and wait, no preemption, circular wait: all must hold |
| Four strategies | Ignore (ostrich), detection and recovery, avoidance, prevention |
| RAG | Circle = process, square = resource; resource → process held, process → resource waiting; with one unit each, a cycle is a deadlock |
| Cycle search | Walk unmarked arcs keeping L; a node twice in L is a cycle; dead ends are removed |
| Matrices | E existing, A available, C allocated, R requests; ΣC + A = E; mark rows with R ≤ A and add C to A |
| Recovery | Preemption, rollback to a checkpoint, killing (a rerunnable process, maybe outside the cycle) |
| Trajectories | Right = A runs, up = B runs; regions where both hold a device are forbidden; the box I1-I2 × I5-I6 is unsafe |
| Safe state | Some order lets every process finish even at maximum demand; unsafe is not deadlocked |
| Banker's | Grant only if the result is safe; needs = Max − Has; rarely used in practice |
| Prevention | Spool; request everything initially; take away; number the resources |
| Other | Livelock: not blocked, no progress. Starvation: never served (priority, SSF); avoid with FCFS |

## Part 10: memory management

| Topic | Key facts |
|---|---|
| Memory manager | Tracks used memory, allocates, deallocates |
| No abstraction | Programs see physical memory; real mode: segment × 16 + offset; IBM 360 keys: 4 bits, 16 programs |
| Relocation | P2's JMP 28 lands in P1; static fix adds the load address to every address |
| Base and limit | Compare with the limit, then add the base; costs an addition and a comparison per reference |
| Swapping | Whole processes in and out; creates holes. Virtual memory: run partly in memory |
| Free memory | Bitmap (smaller unit, larger bitmap; slow search for k zeros) or linked list of P/H entries; four merge cases on free |
| Allocation | First, next (resume), best (smallest; tiny holes), worst (largest), quick (lists by size) |
| Buddy | Powers of two; split the smallest fitting block; merge with the free buddy up the chain; internal fragmentation |
| Paging | Pages (virtual) and frames (physical) are the same size; MMU uses the page table; offset copied |
| Translation | page = ⌊v / size⌋, offset = remainder, physical = frame × size + offset; in bits, the frame replaces the top bits |
| Page size | Overhead $se/p + p/2$; optimum $p = \sqrt{2se}$; half a page wasted on average |
| Page fault | Present bit 0 traps to the OS; save, find a frame, write a dirty victim, load, update, restart |
| PTE | Frame number, present/absent, protection, modified (dirty), referenced, caching disabled |
| TLB | Small, in the MMU, at most about 256 entries; hit, soft miss (table), hard miss (disk) |
| Big tables | Entries = $2^{\text{bits}} / \text{page size}$; inverted: one entry per frame, searched by hash; multilevel: PT1, PT2, offset, absent tables not kept |

## The one-word traps

```quiz
[
  {
    "q": "An inverted page table has one entry per page.",
    "type": "tf",
    "answer": false,
    "explain": "One entry per page frame (Part 10, slide 83)."
  },
  {
    "q": "An address space is the set of addresses a process can use to address memory.",
    "type": "tf",
    "answer": true,
    "explain": "Part 10, slide 11. The previous final swapped memory for disk and made it false."
  },
  {
    "q": "All unsafe states lead to deadlock.",
    "type": "tf",
    "answer": false,
    "explain": "Unsafe only removes the guarantee (Part 9, slide 72)."
  },
  {
    "q": "A pipe is a bidirectional data channel.",
    "type": "tf",
    "answer": false,
    "explain": "A pipe is unidirectional; a named pipe is bidirectional (Part 8)."
  },
  {
    "q": "A signal sent to a condition variable with no thread waiting is remembered, like a semaphore's up.",
    "type": "tf",
    "answer": false,
    "explain": "It is lost: condition variables have no memory (Parts 6-7, slide 45)."
  },
  {
    "q": "Unnamed semaphores synchronize unrelated processes.",
    "type": "tf",
    "answer": false,
    "explain": "Unnamed semaphores are for threads of one process; named semaphores work between processes (Part 8, slide 41)."
  }
]
```
