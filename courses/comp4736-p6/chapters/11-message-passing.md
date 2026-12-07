---
title: Message passing and MPI
minutes: 16
---

Every mechanism so far assumes the processes share memory. Message passing lets processes cooperate with no shared variables at all, including processes on different machines.

## Why messages (slide 60)

- *Semaphores are too low level and monitors are not usable except in a few programming languages.*
- *None of the primitives allow information exchange between machines.*
- *Message passing is commonly used in parallel programming systems. One well-known message-passing system, e.g., is MPI (Message-Passing Interface), widely used for scientific computing.*

Two calls do the work: `send(destination, &message)` and `receive(source, &message)`. A `receive` with no message waiting blocks the receiver until one arrives. For example, two offices that never share a desk: one mails a form, and the other cannot process it until the envelope arrives.

## Producer-consumer with N messages (slides 61 to 63)

*A total of N messages is used, analogous to the N slots in a shared-memory buffer.*

```cpp pin producer_consumer_messages.c
#define N 100                                   /* number of slots in the buffer */

void producer(void)
{
    int item;
    message m;                                  /* message buffer */

    while (TRUE) {
        item = produce_item();                  /* generate something to put in buffer */
        receive(consumer, &m);                  /* wait for an empty to arrive */
        build_message(&m, item);                /* construct a message to send */
        send(consumer, &m);                     /* send item to consumer */
    }
}

void consumer(void)
{
    int item, i;
    message m;

    for (i = 0; i < N; i++) send(producer, &m); /* send N empties */
    while (TRUE) {
        receive(producer, &m);                  /* get message containing item */
        item = extract_item(&m);                /* extract item from message */
        send(producer, &m);                     /* send back empty reply */
        consume_item(item);                     /* do something with the item */
    }
}
```

- **The consumer starts out by sending N empty messages to the producer:** `for (i = 0; i < N; i++) send(producer, &m);`.
- **Whenever the producer has an item to give to the consumer, it takes an empty message and sends back a full one:** `receive(consumer, &m);` then `send(consumer, &m);`.
- The consumer gets each full message with `receive(producer, &m);` and returns it empty with `send(producer, &m);`.

The number of messages in circulation never changes; only their state does. Empties play the part of the `empty` semaphore and full messages the part of `full`.

- *If the producer works faster than the consumer, all the messages will end up full, waiting for the consumer; the producer will be blocked, waiting for an empty to come back.*
- *If the consumer works faster, then the reverse happens: all the messages will be empties waiting for the producer to fill them up; the consumer will be blocked, waiting for a full message.*

For example, a restaurant with exactly 100 trays. The kitchen can only plate food onto a tray the dining room has sent back. If the kitchen is fast, all 100 trays sit full in the dining room and the kitchen waits.

## MPI on one machine (slides 64 and 65)

MPI is installed with `sudo apt install mpich`, and a program is compiled with `mpicc hello_mpi_1.c -o Hello1`. The instructor's laptop has 1 socket, 2 cores per socket and 2 threads per core:

![lscpu: Socket(s) 1, Core(s) per socket 2, Thread(s) per core 2 (slide 64)](courses/comp4736-p6/figures/mpi-lscpu.png)

That makes 1 × 2 × 2 = 4 hardware threads.

```cpp pin hello_mpi_1.c
#include <mpi.h>
#include <stdio.h>

int main(int argc, char **argv){
  int number_of_procs;
  int my_id;

  MPI_Init( &argc, & argv );
  MPI_Comm_size(MPI_COMM_WORLD, &number_of_procs);
  MPI_Comm_rank(MPI_COMM_WORLD, &my_id);

  if(my_id==0)
    printf("Number of processors: %d \n", number_of_procs);

  printf("Hello World! processor ID: %d \n", my_id);
  MPI_Finalize();
  return 0;
}
```

`mpirun` starts several copies of the same program as separate processes. Each one gets its own rank:

- `MPI_Init( &argc, & argv );` starts MPI in this process, and `MPI_Finalize();` shuts it down.
- `MPI_Comm_size` stores the number of processes in `number_of_procs`.
- `MPI_Comm_rank` stores this process's rank, 0 to size − 1, in `my_id`.
- `if(my_id==0)` makes rank 0 alone print the count. Every rank prints its own Hello line.

![mpirun -np 2 prints two Hello lines and "Number of processors: 2"; --use-hwthread-cpus runs 4 processes (slide 65)](courses/comp4736-p6/figures/mpi-hello-runs.png)

`-np 2` asks for 2 processes. `--use-hwthread-cpus` means *use hardware threads as independent cpus*, so it starts 4. The order of the lines is not fixed: in the first run rank 1's Hello line came out before rank 0's count line. Separate processes print whenever they get the CPU.

## Broadcast sends one value to every rank (slide 66)

```cpp pin mpi_bcast.c
    if (rank == 0) {
        message = 42;
        printf("Process 0 broadcasting message: %d\n", message);
    } else {
        message = 0; // Received message placeholder for non-root processes
    }

    // Broadcasting the message from process 0 to all other processes
    MPI_Bcast(&message, 1, MPI_INT, 0, MPI_COMM_WORLD);

    // All processes print the received message
    printf("Process %d received message: %d\n", rank, message);
```

`MPI_Bcast(&message, 1, MPI_INT, 0, MPI_COMM_WORLD);` sends 1 int from root rank 0 to every process in the group. Before it, only rank 0 has run `message = 42;`, and the others hold the placeholder from `message = 0;`. After it, every rank holds 42.

![mpirun -np 4 ./mpibc: Process 0 broadcasting message: 42, then Processes 0 to 3 received message: 42 (slide 66)](courses/comp4736-p6/figures/mpi-bcast-run.png)

```quiz
[
  {
    "q": "Why use message passing instead of semaphores or monitors?",
    "options": ["None of those primitives allow information exchange between machines", "Message passing never blocks", "Semaphores cannot provide mutual exclusion", "Monitors need a TSL instruction"],
    "answer": 0,
    "explain": "Slide 60: semaphores are too low level, monitors are usable only in a few languages, and *none of the primitives allow information exchange between machines.*"
  },
  {
    "q": "In the N-message producer-consumer, how does the exchange begin?",
    "options": ["The consumer sends N empty messages to the producer", "The producer sends N full messages", "The producer sends one empty message", "Each side sends one message and waits"],
    "answer": 0,
    "explain": "Slide 61: *The consumer starts out by sending N empty messages to the producer.*"
  },
  {
    "q": "If the producer works faster than the consumer, what happens?",
    "options": ["All the messages end up full and the producer is blocked, waiting for an empty", "All the messages end up empty and the consumer is blocked", "Messages are lost", "The producer creates new messages"],
    "answer": 0,
    "explain": "Slide 61. The producer can only fill an empty it received, so it waits once every message is full."
  },
  {
    "q": "With N = 100, the consumer has sent its 100 empties and the producer has filled 30 of them. How many messages are in circulation?",
    "type": "numeric",
    "answer": 100,
    "tolerance": 0,
    "explain": "Messages are reused, never created or destroyed: $\\underbrace{30}_{\\text{full}} + \\underbrace{70}_{\\text{empty}} = 100$."
  },
  {
    "q": "One well-known message-passing system, widely used for scientific computing, is:",
    "options": ["MPI", "TSL", "POSIX threads", "XCHG"],
    "answer": 0,
    "explain": "Slide 60: MPI, the Message-Passing Interface."
  },
  {
    "q": "hello_mpi_1 runs with mpirun -np 3. How many \"Hello World!\" lines print?",
    "type": "numeric",
    "answer": 3,
    "tolerance": 0,
    "explain": "Every rank runs the whole program and prints one Hello line: ranks 0, 1 and 2. Only rank 0 prints the \"Number of processors\" line."
  },
  {
    "q": "In an MPI run, rank 0's lines always print before every other rank's lines.",
    "type": "tf",
    "answer": false,
    "explain": "The ranks are separate processes. On slide 65, rank 1's Hello line printed before rank 0's \"Number of processors: 2\"."
  },
  {
    "q": "After MPI_Bcast(&message, 1, MPI_INT, 0, MPI_COMM_WORLD) in a run of 4 processes, what does rank 3 print for message?",
    "type": "numeric",
    "answer": 42,
    "tolerance": 0,
    "explain": "The root is rank 0, which set message = 42. Broadcast copies it to every rank, so all four print 42 (slide 66)."
  }
]
```
