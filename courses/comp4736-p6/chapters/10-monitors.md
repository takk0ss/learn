---
title: Monitors and Java synchronized
minutes: 18
---

Semaphores work, but one down in the wrong order hangs the program. A monitor moves mutual exclusion into the language: the compiler guarantees that only one process runs inside it at a time.

## Java threads, three ways (slide 51)

The deck shows monitors in Java, whose threads are made in three ways:

1. Extending the Thread class
2. Implementing the Runnable interface
3. Using lambda expressions

The examples below use the first: a class `MyThread extends Thread` with a `run()` method, started with `start()`.

## Without synchronized, all three threads are inside at once (slide 52)

```cpp pin Main.java
class MyThread extends Thread {
    static void waitThread(int msec){
        try{
            Thread.sleep(msec);
        }catch(InterruptedException e){
            e.printStackTrace();
        }
    }
    public void run(){
        String threadName = Thread.currentThread().getName();
        System.out.println(threadName);
            if (threadName == "T1")
                Main.func(5000, threadName);
            else if (threadName == "T2")
                Main.func(1000, threadName);
            else
                Main.func(100, threadName);
    }
}
public class Main{
    static void func(int msec, String tName){
        System.out.println(tName + " started");
        MyThread.waitThread(msec);
        System.out.println(tName + " terminted" );
    }
    public static void main(String[] args) {
        MyThread t1 = new MyThread();
        t1.setName( "T1");
        t1.start();

        MyThread t2 = new MyThread();
        t2.setName( "T2");
        t2.start();

        MyThread t3 = new MyThread();
        t3.setName( "T3");
        t3.start();
    }
}
```

Each thread prints its name, then calls `func`, which prints "started", sleeps, and prints "terminted" (the slide's spelling). T1 sleeps 5000 ms, T2 1000 ms and T3 100 ms.

![Non-synchronized method: T1, T3, T2, then all three "started" before any "terminted" (slide 52)](courses/comp4736-p6/figures/java-non-synchronized.png)

`static void func` is not synchronized, so all three threads are inside it at once. They finish in order of sleep length: T3, then T2, then T1.

## With synchronized, one at a time (slide 53)

The only change is line 21: `static synchronized void func(int msec, String tName){`.

![Synchronized method: each "started" is followed by its own "terminted" before the next thread starts (slide 53)](courses/comp4736-p6/figures/java-synchronized.png)

Now each "started" is followed by its own "terminted" before the next thread starts. T2 and T3 wait at the door of `func` while T1 sleeps inside, even though T1 is doing nothing. The order T1, T2, T3 is the order they got the lock, not a guarantee.

## A monitor is a module with automatic mutual exclusion (slide 54)

**A monitor is a collection of procedures, variables, and data structures that are all grouped together in a special kind of module or package.** *Processes may call the procedures in a monitor whenever they want to, but they cannot directly access the monitor's internal data structures from procedures declared outside the monitor.*

**Only one process can be active in a monitor at any instant.** For example, a bank teller's window: anyone may queue up and ask for a deposit or withdrawal, but only one customer stands at the window, and nobody reaches behind the counter.

In Java, a class whose methods are all `synchronized` is a monitor. The compiler, not the programmer, adds the lock and unlock.

## The monitor closes the lost-wakeup gap (slides 55 to 59)

*The automatic mutual exclusion on monitor procedures guarantees that if, say, the producer inside a monitor procedure discovers that the buffer is full, it will be able to complete the wait operation without having to worry about the possibility that the scheduler may switch to the consumer just before the wait completes.* *The consumer will not even be let into the monitor at all until the wait is finished.*

```cpp pin our_monitor.java
static class our_monitor { // this is a monitor
    private int buffer[] = new int[N];
    private int count = 0, lo = 0, hi = 0; // counters and indices

    public synchronized void insert(int val) {
        if (count == N) go_to_sleep();   // if the buffer is full, go to sleep
        buffer [hi] = val; // insert an item into the buffer
        hi = (hi + 1) % N;     // slot to place next item in
        count = count + 1;     // one more item in the buffer now
        if (count == 1) notify();      // if consumer was sleeping, wake it up
    }

    public synchronized int remove() {
        int val;
        if (count == 0) go_to_sleep();   // if the buffer is empty, go to sleep
        val = buffer [lo]; // fetch an item from the buffer
        lo = (lo + 1) % N;     // slot to fetch next item from
        count = count - 1;     // one few items in the buffer
        if (count == N - 1) notify(); // if producer was sleeping, wake it up
        return val;
    }
    private void go_to_sleep() { try{wait();} catch(InterruptedException exc) {};}
}
```

This is the slide 33 logic, but `public synchronized void insert` and `public synchronized int remove` cannot run at the same time. The consumer's test `if (count == 0)` and its `wait()` happen with the producer locked out, so no wakeup can land between them. `wait()` releases the monitor, which is what lets the producer in. `notify()` wakes a waiting thread.

The buffer is circular: `hi` is the next slot to fill, `lo` the next to empty, and both wrap with `% N`. The rest of slide 56 starts one producer thread that loops calling `mon.insert(item)` and one consumer thread that loops calling `mon.remove()`.

![The slide 36 timeline redone: T1 the consumer sleeps in remove(); T2 the producer's insert wakes it, and the signal is not lost. T3 and Tn no longer happen (slide 59)](courses/comp4736-p6/figures/monitor-timeline.png)

### The consumer is truly asleep before the producer gets in

```widget
sync-trace-play
{ "preset": "monitor", "predict": true }
```

:::warn A monitor prevents races on its own data, not every problem
Mutual exclusion inside the monitor rules out data races on its variables. Deadlock (two monitors calling each other), starvation and priority inversion can still happen.
:::

```quiz
[
  {
    "q": "Which statement about monitors is true?",
    "options": ["Monitors provide mutual exclusion to ensure only one thread accesses the monitor at a time", "Monitors allow multiple threads to execute their procedures simultaneously", "Monitors can only be used in single-threaded programs", "Monitors are less efficient than semaphores in every case"],
    "answer": 0,
    "explain": "Slide 54: *only one process can be active in a monitor at any instant.*"
  },
  {
    "q": "A monitor is a collection of procedures, variables, and data structures grouped together in a special kind of module or package.",
    "type": "tf",
    "answer": true,
    "explain": "Slide 54, underlined on the slide."
  },
  {
    "q": "Processes may directly access a monitor's internal data structures from procedures declared outside the monitor.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 54: they *cannot directly access the monitor's internal data structures from procedures declared outside the monitor.* They must call the monitor's procedures."
  },
  {
    "q": "In slide 52's run, with func not synchronized, which thread prints \"terminted\" first?",
    "options": ["T3, which sleeps 100 ms", "T1, which started first", "T2", "They print at the same time"],
    "answer": 0,
    "explain": "All three are inside func at once, so the shortest sleep ends first: T3 (100 ms), then T2 (1000 ms), then T1 (5000 ms)."
  },
  {
    "q": "With static synchronized void func, the output shows:",
    "options": ["each thread's \"started\" followed by its own \"terminted\" before the next thread starts", "all three \"started\" lines first", "only T1 runs", "the threads finish in order of sleep length"],
    "answer": 0,
    "explain": "Slide 53: only one thread at a time is inside the synchronized method, even while it sleeps."
  },
  {
    "q": "Which of the following is NOT a potential issue when using monitors for synchronization?",
    "options": ["Data race", "Deadlock", "Starvation", "Priority inversion"],
    "answer": 0,
    "explain": "The monitor's mutual exclusion prevents data races on its own variables. Deadlock, starvation and priority inversion can still occur."
  },
  {
    "q": "Why can the wakeup not be lost in the Java monitor version of producer-consumer?",
    "options": ["The consumer will not be let into the monitor until the producer's wait is finished, and vice versa", "notify() is stored until someone waits", "count is a semaphore", "The producer checks count twice"],
    "answer": 0,
    "explain": "Slide 55: the automatic mutual exclusion means no switch can let the other process in between the test of count and the wait."
  },
  {
    "q": "In our_monitor, hi = (hi + 1) % N with N = 100 and hi = 99. What is the new hi?",
    "type": "numeric",
    "answer": 0,
    "tolerance": 0,
    "explain": "$(\\underbrace{99}_{\\text{hi}} + 1) \\% \\underbrace{100}_{N} = 0$: the buffer is circular, so the next slot wraps back to the start."
  }
]
```
