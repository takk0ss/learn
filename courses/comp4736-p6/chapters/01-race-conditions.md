---
title: "Race conditions: the print spooler"
minutes: 15
---

Processes that share data can corrupt it without any bug in either program. Which process runs at which instant decides the result.

## Processes pass data to each other (slide 1)

*Processes frequently need to communicate with other processes.* For example, in a shell pipeline the output of the first process must be passed to the second process, and so on down the line. Below, `ls` lists the files, `grep p1` keeps the lines containing p1, and `wc -l` counts them: 2.

![A three-process pipeline: ls, grep and wc, with the count 2 (slide 1)](courses/comp4736-p6/figures/pipeline-ls-grep-wc.png)

Communication is safe when it is one-way and ordered, like a pipe. Trouble starts when two processes read and write the **same** data.

## A race condition depends on who runs when (slide 2)

**Race condition**: *situations where two or more processes are reading or writing some shared data and the final result depends on who runs precisely when.* For example, two people check that the last seat on a flight is free, both see "free", and both book it. Each check was correct when it was made; the result is wrong because of the order.

A race condition is hard to debug because most runs give the right answer. The wrong one needs an interrupt to land at one exact instruction.

## Two processes queue a file at once (slides 4 and 5)

A print spooler keeps a directory of file names waiting to be printed. Two shared variables track it:
- **out** = 4, which points to the next file to be printed.
- **in** = 7, which points to the next free slot in the directory.
- Slots 4 to 6 hold `abc`, `prog.c` and `prog.n`. Slots 0 to 3 are empty because those files have already been printed.

![The spooler directory: out = 4, in = 7, and processes A and B both pointing at slot 7 (slide 4)](courses/comp4736-p6/figures/spooler-directory.png)

More or less simultaneously, processes A and B decide to queue a file. Each one reads `in` into a local variable, writes its file name into that slot, then stores the slot number plus one back into `in`. Those are three separate steps, and a clock interrupt can fall between any two of them.

1. A reads `in` and stores 7 in its local variable `next_free_slot`.
2. A clock interrupt occurs. B runs.
3. B reads `in`, still 7. B stores its file name in slot 7 and sets `in` to 8.
4. A clock interrupt occurs. A resumes with `next_free_slot` = 7.
5. A writes its file name in slot 7 and sets `in` to 7 + 1 = 8.

![After B, slot 7 holds processB and in = 8. After A, slot 7 holds processA and in = 8 (slide 5)](courses/comp4736-p6/figures/spooler-race.png)

**Process B will never receive any output.** The directory looks consistent: `in` is 8 and every slot below it is full. Nothing in the data shows that a request was lost.

### The interrupt lands between reading in and writing it back

With predict on, the stepper stops before the two moments that decide the outcome: what B reads, and which slot A writes.

```widget
sync-trace-play
{ "preset": "print spooler race", "predict": true }
```

## counter++ is three steps, not one

The same race happens inside one statement. Two threads below add 1 to a shared `counter` five million times each, so the total should be ten million.

```cpp run pin race.cpp
#include <iostream>
#include <thread>

int counter = 0;   // shared by both threads

void add_many() {
    for (int i = 0; i < 5000000; i++)
        counter++;   // load counter, add 1, store counter
}

int main() {
    std::thread a(add_many);
    std::thread b(add_many);
    a.join();
    b.join();
    std::cout << "counter = " << counter << " (expected 10000000)\n";
}
```

`counter++;` compiles to a load, an add and a store, just like the spooler's read of `in`, write of the slot and update of `in`. If thread `a` is interrupted after its load, thread `b` can add thousands of times; then `a` stores its stale value plus 1 and wipes all of them out. Each run prints a different total, usually below ten million. On a machine with one CPU the race still happens, because a clock interrupt can stop a thread between its load and its store.

## Trace a second spooler race

New numbers: the directory now has `out` = 10 and `in` = 13, and processes C and D queue a file each in the order below.

```quiz
[
  {
    "q": "C reads in, then a clock interrupt gives the CPU to D. D reads in, writes its file name into the slot it read, and stores the slot plus one into in. Which slot did D write?",
    "type": "numeric",
    "answer": 13,
    "tolerance": 0,
    "explain": "D read $\\underbrace{13}_{\\text{in, never changed by C}}$. C had read in but was interrupted before it could write anything, so in still held 13."
  },
  {
    "q": "C now resumes and finishes. What value does C store into in?",
    "type": "numeric",
    "answer": 14,
    "tolerance": 0,
    "explain": "C does not reread in. It uses its local copy: $\\underbrace{13}_{\\text{C's local copy}} + 1 = 14$. D had also set in to 14, so the value looks right."
  },
  {
    "q": "Whose file name is in slot 13 at the end, and whose file is lost?",
    "options": ["C's name is in slot 13; D's file is never printed", "D's name is in slot 13; C's file is never printed", "Both names are in slots 13 and 14", "Neither: the spooler detects the clash"],
    "answer": 0,
    "explain": "C wrote last, over D's entry. Just like process B on slide 5, D will never receive any output, and nothing in the directory shows it."
  },
  {
    "q": "The same two processes run again, but this time C reads in, writes its slot and updates in before D starts. Is there a race?",
    "type": "tf",
    "answer": false,
    "explain": "C's three steps finish before D reads in, so D reads 14 and uses slot 14. The race needs the switch to land between C's read of in and its update of in."
  }
]
```

```quiz
[
  {
    "q": "Situations where two or more processes are reading or writing some shared data and the final result depends on who runs precisely when are called:",
    "options": ["race conditions", "deadlocks", "critical regions", "busy waiting"],
    "answer": 0,
    "explain": "Slide 2's definition, word for word. A critical region is the part of the program that touches the shared data; busy waiting is testing a variable in a loop."
  },
  {
    "q": "In the spooler example, what do the shared variables out and in point to?",
    "options": ["out: the next file to be printed; in: the next free slot in the directory", "out: the next free slot; in: the next file to be printed", "out: the last file printed; in: the last file queued", "out and in are local to each process"],
    "answer": 0,
    "explain": "Slide 4: *out which points to the next file to be printed, and in, which points to the next free slot in the directory.* Each process also keeps a local next_free_slot."
  },
  {
    "q": "In the slide 5 race, what is the result?",
    "options": ["Process B will never receive any output", "Process A will never receive any output", "Both files print twice", "The spooler crashes because in is 9"],
    "answer": 0,
    "explain": "A writes its file name over B's in slot 7, and in ends at 8. B's request is gone, and the directory gives no sign of it."
  },
  {
    "q": "After the slide 5 race, what is the value of in?",
    "type": "numeric",
    "answer": 8,
    "tolerance": 0,
    "explain": "B set in to 7 + 1 = 8. A then set in to its own $\\underbrace{7}_{\\text{A's local copy}} + 1 = 8$. Two files were queued, but in moved only once."
  },
  {
    "q": "A race condition needs two or more CPUs; on a machine with one CPU it cannot happen.",
    "type": "tf",
    "answer": false,
    "explain": "On slide 5 the switch between A and B is a clock interrupt, which happens on a single CPU. Any switch between a read and the write that depends on it is enough."
  },
  {
    "q": "Why does counter++ on a shared variable lose updates when two threads run it?",
    "options": ["It is a load, an add and a store, and a switch can fall between the load and the store", "The compiler removes one of the two loops", "Each thread has its own copy of a global variable", "counter++ is atomic, so it cannot lose updates"],
    "answer": 0,
    "explain": "The thread that is interrupted after its load later stores a stale value plus 1, wiping out every increment the other thread made in between."
  },
  {
    "q": "Debugging programs containing race conditions is hard because:",
    "options": ["Most runs give the right answer; the wrong one needs a switch at one exact instruction", "The compiler reports them as errors", "They happen on every run", "They only happen in shell pipelines"],
    "answer": 0,
    "explain": "The result depends on timing, so the failure shows up rarely and does not repeat on demand. Slide 2: *Debugging programs containing race conditions is no fun at all.*"
  }
]
```
