---
title: "Sleep and wakeup: the lost wakeup"
minutes: 16
---

Peterson's solution and TSL are correct, but a waiting process burns CPU time spinning. Blocking instead of spinning needs two new calls. Used naively, they lose a wakeup and both processes sleep forever.

## Block instead of spinning (slide 31)

*Both Peterson's solution and the solutions using TSL or XCHG are correct, but both have the defect of requiring busy waiting, wasting CPU time.* The alternative uses no busy waiting:

- **sleep** is *a system call that causes the caller to block, that is, be suspended until another process wakes it up.*
- **wakeup** takes one parameter, the process to be awakened.

For example, instead of checking the oven every ten seconds, you set a timer and sit down. The timer wakes you; you spend nothing while you wait.

## The producer-consumer problem (slide 32)

*Two processes share a common, fixed-size buffer. One of them, the producer, puts information into the buffer, and the other one, the consumer, takes it out.* It is also called the bounded-buffer problem.

- *If the buffer is full, the producer goes to sleep until the consumer removes one or more items and wakes it up.*
- *If the buffer is empty, the consumer goes to sleep until the producer puts something in the buffer and wakes it up.*

For example, a cook puts plates on a pass that holds 10 and a waiter carries them away. The cook stops when the pass is full; the waiter stands still when it is empty.

## The code shares a count (slides 33 and 34)

```cpp pin producer_consumer_sleep.c
#define N 100                                 /* number of slots in the buffer */
int count = 0;                                /* number of items in the buffer */

void producer(void)
{
    int item;

    while (TRUE) {                            /* repeat forever */
        item = produce_item();                /* generate next item */
        if (count == N) sleep();              /* if buffer is full, go to sleep */
        insert_item(item);                    /* put item in buffer */
        count = count + 1;                    /* increment count of items in buffer */
        if (count == 1) wakeup(consumer);     /* was buffer empty? */
    }
}

void consumer(void)
{
    int item;

    while (TRUE) {                            /* repeat forever */
        if (count == 0) sleep();              /* if buffer is empty, go to sleep */
        item = remove_item();                 /* take item out of buffer */
        count = count - 1;                    /* decrement count of items in buffer */
        if (count == N - 1) wakeup(producer); /* was buffer full? */
        consume_item(item);                   /* print item */
    }
}
```

- `count` is the number of items in the buffer, and `N` is the maximum capacity of the buffer, 100.
- `if (count == 1) wakeup(consumer);` is the producer's guess that the consumer is asleep: count just went from 0 to 1, so the consumer must have found the buffer empty.
- `if (count == N - 1) wakeup(producer);` is the mirror guess: the buffer was full, so the producer must be asleep.

The slide's caption calls this *the producer-consumer problem with a fatal race condition*. Access to `count` is unconstrained.

## The wakeup arrives too early (slides 35 and 36)

1. *The buffer is empty and the consumer has just read count to see if it is 0. At that instant, the scheduler decides to stop running the consumer temporarily and start running the producer.*
2. *The producer inserts an item in the buffer, increments count, and notices that it is now 1. Reasoning that count was just 0, and thus the consumer must be sleeping, the producer calls wakeup to wake the consumer up.*
3. *Unfortunately, the consumer is not yet logically asleep, so the wakeup signal is lost.*
4. *When the consumer next runs, it will test the value of count it previously read, find it to be 0, and go to sleep.*
5. *Sooner or later the producer will fill up the buffer and also go to sleep. Both will sleep forever.*

![T1: the consumer reads count = 0. T2: the producer increments count and wakes the consumer (signal is lost). T3: the consumer sleeps. Tn: count = N and the producer sleeps (slide 36)](courses/comp4736-p6/figures/lost-wakeup-timeline.png)

The race is between the consumer's test of `count` and its `sleep()`. They are two steps, and the producer's wakeup landed between them. **A wakeup sent to a process that is not asleep is simply lost; nothing remembers it.**

### The wakeup lands between the test and the sleep

```widget
sync-trace-play
{ "preset": "lost wakeup", "predict": true }
```

:::tip The fix is to remember the wakeup
If a wakeup sent to an awake process were saved and consumed by its next sleep, step 4 would not block. A semaphore is a counter that does exactly that: the next lesson.
:::

## Find the moment that loses the wakeup

New numbers: the buffer holds `N` = 5 items, with the slide 33 code.

```quiz
[
  {
    "q": "The buffer is full (count = 5). The producer reads count = 5 and is switched out before calling sleep(). The consumer removes an item. What is count now, and does the consumer call wakeup(producer)?",
    "options": ["count = 4, and it calls wakeup(producer)", "count = 4, and it does not call wakeup", "count = 5, and it calls wakeup(producer)", "count = 6, and it calls wakeup(consumer)"],
    "answer": 0,
    "explain": "count = $\\underbrace{5}_{\\text{full}} - 1 = 4$, which is $N - 1$, so the consumer calls wakeup(producer). The producer is awake, so that wakeup is lost."
  },
  {
    "q": "Continuing: the producer runs again. What does it do?",
    "options": ["It calls sleep(), acting on the 5 it read earlier", "It inserts an item, because count is now 4", "It wakes the consumer", "It exits"],
    "answer": 0,
    "explain": "It finishes the test it began before the switch, with the stale value. It sleeps even though there is a free slot: the mirror image of slide 35."
  },
  {
    "q": "Continuing: the consumer empties the buffer and then sleeps on count == 0. How many of the two processes are now asleep?",
    "type": "numeric",
    "answer": 2,
    "tolerance": 0,
    "explain": "The producer slept on a lost wakeup and is never woken again: the consumer's only wakeup(producer) came while count was 4, before the producer slept. Both sleep forever."
  },
  {
    "q": "In the same code with N = 5, the consumer is already asleep (it called sleep() with count = 0) when the producer inserts an item. Is the wakeup lost?",
    "type": "tf",
    "answer": false,
    "explain": "The consumer really is asleep this time, so wakeup(consumer) wakes it. A wakeup is lost only when it arrives between the test of count and the sleep()."
  }
]
```

```quiz
[
  {
    "q": "Sleep is a system call that:",
    "options": ["causes the caller to block until another process wakes it up", "makes the caller busy wait", "suspends the caller for a fixed time slice", "wakes up another process"],
    "answer": 0,
    "explain": "Slide 31: *Sleep is a system call that causes the caller to block, that is, be suspended until another process wakes it up.*"
  },
  {
    "q": "In the producer-consumer problem, if the buffer is full:",
    "options": ["the producer goes to sleep until the consumer removes an item and wakes it up", "the consumer goes to sleep", "the producer overwrites the oldest item", "both processes busy wait"],
    "answer": 0,
    "explain": "Slide 32. If the buffer is empty, the consumer is the one that sleeps until the producer wakes it."
  },
  {
    "q": "Why is the wakeup signal lost on slide 35?",
    "options": ["The consumer is not yet logically asleep when the producer calls wakeup", "The producer calls wakeup before inserting the item", "count overflows past N", "The consumer is busy waiting"],
    "answer": 0,
    "explain": "The consumer read count = 0 and was stopped before calling sleep(). A wakeup to a process that is not asleep has no effect."
  },
  {
    "q": "After the lost wakeup, what finally happens to the two processes?",
    "options": ["Both will sleep forever", "The consumer wakes at the next item", "The producer detects the problem and retries", "They alternate normally"],
    "answer": 0,
    "explain": "The consumer sleeps on its stale 0. The producer only calls wakeup(consumer) when count becomes 1, so it never does again. It fills the buffer to N and sleeps too."
  },
  {
    "q": "The producer calls wakeup(consumer) when count becomes:",
    "type": "numeric",
    "answer": 1,
    "tolerance": 0,
    "explain": "`if (count == 1) wakeup(consumer);` on the assumption that the buffer was empty and so the consumer must be sleeping."
  },
  {
    "q": "The race in slides 33 to 36 exists because access to count is unconstrained.",
    "type": "tf",
    "answer": true,
    "explain": "Both processes read and write count with no mutual exclusion, so the consumer's test of count and its sleep() can be split by a switch."
  }
]
```
