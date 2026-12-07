---
title: "Acquiring resources: why lock order matters"
minutes: 12
---

A semaphore per resource makes one resource safe to share. With two resources, the same code can be deadlock-free or deadlock-prone, and the only difference is the order of two `down` calls.

## One resource, then two (slide 14, Fig. 6-1)

```cpp pin fig6-1.c
/* (a) One resource */
semaphore resource_1;

void process_A(void) {
    down(&resource_1);
    use_resource_1( );
    up(&resource_1);
}

/* (b) Two resources */
semaphore resource_1;
semaphore resource_2;

void process_A(void) {
    down(&resource_1);
    down(&resource_2);
    use_both_resources( );
    up(&resource_2);
    up(&resource_1);
}
```

Each semaphore starts at 1. `down(&resource_1);` acquires the resource, sleeping if another process has it, and `up(&resource_1);` releases it. With one process, nothing can go wrong. With two processes that each need both, it depends on the order they take them in.

## The same order is deadlock-free; opposite orders can deadlock (slides 15 and 16, Fig. 6-2)

In Fig. 6-2 (a), **both** processes take resource 1 and then resource 2. Whichever gets resource 1 first also gets resource 2, because the other is asleep on resource 1 and holds nothing. In Fig. 6-2 (b), process B is written the other way round:

```cpp pin fig6-2b.c
void process_A(void) {
    down(&resource_1);
    down(&resource_2);
    use_both_resources( );
    up(&resource_2);
    up(&resource_1);
}

void process_B(void) {
    down(&resource_2);
    down(&resource_1);
    use_both_resources( );
    up(&resource_1);
    up(&resource_2);
}
```

Slide 16's box: *"Process A acquires resource 1. Process B acquires resource 2. Each one will now block when trying to acquire the other one. Neither process will ever run again."*

The deadlock is only **potential**. If A runs both of its `down` calls before B starts, A finishes and B then gets both resources. The bad case needs the scheduler to switch from A to B between A's `down(&resource_1);` and its `down(&resource_2);`. That is why such bugs can pass every test and then hang in production. Step through the bad case:

```widget
sync-trace-play
{ "preset": "deadlock, opposite lock order", "predict": true }
```

## A runnable version that gives up instead of hanging

A real deadlock would hang this page until the 5-second limit. So each thread below takes its first resource, pauses 50 ms so the other can run, and then **tries** the second for at most 300 ms with `try_lock_for` instead of waiting forever. A barrier keeps both threads holding their first resource until both have tried, so the result does not depend on timing.

```cpp run pin lockorder.cpp
// predict: Write both lines printed.
#include <barrier>
#include <chrono>
#include <iostream>
#include <mutex>
#include <thread>
using namespace std::chrono_literals;

std::timed_mutex resource_1, resource_2;
std::barrier both_tried(2);
bool a_done, b_done;

// take `first`, pause, then try `second` for at most 300 ms instead of waiting forever
bool use_both(std::timed_mutex &first, std::timed_mutex &second, bool opposite) {
    std::lock_guard<std::timed_mutex> hold(first);
    std::this_thread::sleep_for(50ms);             // let the other process run
    bool got = second.try_lock_for(300ms);
    if (got) second.unlock();                      // used both, release
    if (opposite) both_tried.arrive_and_wait();    // hold `first` until both have tried
    return got;
}

void run(bool same_order) {
    std::thread a([same_order] { a_done = use_both(resource_1, resource_2, !same_order); });
    std::thread b([same_order] {
        b_done = same_order ? use_both(resource_1, resource_2, false)
                            : use_both(resource_2, resource_1, true);
    });
    a.join();
    b.join();
    std::cout << (same_order ? "same order:     " : "opposite order: ")
              << "A " << (a_done ? "finished" : "stuck") << ", "
              << "B " << (b_done ? "finished" : "stuck") << "\n";
}

int main() {
    run(false);   // slide 16: A takes 1 then 2, B takes 2 then 1
    run(true);    // slide 15: both take 1 then 2
}
```

In `run(false)`, thread A calls `use_both(resource_1, resource_2, !same_order)` and thread B calls `use_both(resource_2, resource_1, true)`: opposite orders. After the 50 ms pause, A holds resource 1 and B holds resource 2, so `second.try_lock_for(300ms)` fails for both: with plain `down` calls this is the deadlock. In `run(true)`, B also takes resource 1 first, so it sleeps on `std::lock_guard<std::timed_mutex> hold(first);` until A has used both and released them, and then it finishes too.

Taking resources in one agreed order is the fix the deck returns to under prevention: *order resources numerically*.

## Decide which pairs can deadlock

Each item gives two processes' lock orders.

```quiz
[
  {
    "q": "P takes printer then scanner. Q takes printer then scanner. Can P and Q deadlock over these two?",
    "options": ["No", "Yes"],
    "answer": 0,
    "explain": "Same order. Whoever gets the printer first also gets the scanner, because the other one is waiting for the printer while holding nothing."
  },
  {
    "q": "P takes the disk then the network card. Q takes the network card then the disk. Can they deadlock?",
    "options": ["Yes", "No"],
    "answer": 0,
    "explain": "Opposite orders: P holds the disk, Q holds the card, each waits for the other's."
  },
  {
    "q": "Three processes: X takes R1 then R2, Y takes R2 then R3, Z takes R3 then R1. Can they deadlock?",
    "options": ["Yes: X waits for Y, Y for Z, Z for X", "No: no pair uses opposite orders"],
    "answer": 0,
    "explain": "A cycle can go through three processes. X holds R1 wanting R2, Y holds R2 wanting R3, Z holds R3 wanting R1. Numbering the resources and always taking the lower number first would forbid Z's order."
  },
  {
    "q": "In Fig. 6-2 (b), A runs both of its down calls before B starts. What happens?",
    "options": ["No deadlock: A finishes, then B gets both", "Deadlock", "B never runs"],
    "answer": 0,
    "explain": "The deadlock is only potential. It needs a switch between A's two downs."
  }
]
```

```quiz
[
  {
    "q": "In slide 13's scheme, each resource has a semaphore initialized to:",
    "type": "numeric",
    "answer": 1,
    "tolerance": 0,
    "explain": "Slide 13: initialized to 1. down acquires, up releases. Mutexes work equally well."
  },
  {
    "q": "In Fig. 6-2 (a), both processes acquire resource_1 and then resource_2. This code is:",
    "options": ["deadlock-free", "certain to deadlock", "potentially deadlocking", "busy waiting"],
    "answer": 0,
    "explain": "Slide 15's caption: \"(a) Deadlock-free code.\""
  },
  {
    "q": "Slide 16: after A acquires resource 1 and B acquires resource 2, \"each one will now block when trying to acquire the other one. Neither process will ever ___ again.\"",
    "options": ["run", "sleep", "request", "release"],
    "answer": 0,
    "explain": "Slide 16, word for word."
  },
  {
    "q": "Fig. 6-2 (b) deadlocks on every run.",
    "type": "tf",
    "answer": false,
    "explain": "Its caption says \"code with a potential deadlock\". It deadlocks only if the scheduler switches between A's two downs."
  },
  {
    "q": "In process_A of Fig. 6-1 (b), which up comes first?",
    "options": ["up(&resource_2)", "up(&resource_1)"],
    "answer": 0,
    "explain": "Resources are released in the reverse of the order they were taken: down 1, down 2, use, up 2, up 1."
  }
]
```
