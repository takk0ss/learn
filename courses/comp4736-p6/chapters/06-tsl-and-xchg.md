---
title: The TSL and XCHG instructions
minutes: 18
---

The lock variable failed because testing the lock and setting it were two instructions. The hardware fix is one instruction that does both, and nothing can come between its read and its write.

## TSL reads the lock and sets it in one step (slide 27)

**TSL: Test and Set Lock**, *provided by the hardware*. `TSL REGISTER,LOCK` copies the lock word into a register and stores 1 into the lock. In the slide's convention, **lock = 0 means free, lock = 1 means busy.**

*The operations of reading the word and storing into it are guaranteed to be indivisible: no other processor can access the memory word until the instruction is finished.* **The CPU executing the TSL instruction locks the memory bus to prohibit other CPUs from accessing memory until it is done.**

For example, grabbing the only key to a room from its hook. Taking the key and leaving the hook empty are one motion, so two people cannot both take it.

:::tip TSL is atomic
"Indivisible" and "atomic" mean the same thing here: the instruction runs to completion with no other CPU touching the lock in between. That is why TSL works where the lock variable failed.
:::

## enter_region and leave_region with TSL (slides 27 and 28)

```cpp pin tsl.asm
enter_region:
    TSL REGISTER,LOCK      | copy lock to register and set lock to 1
    CMP REGISTER,#0        | was lock zero?
    JNE enter_region       | if it was nonzero, lock was set, so loop
    RET                    | return to caller; critical region entered

leave_region:
    MOVE LOCK,#0           | store a 0 in lock
    RET                    | return to caller
```

Read each line in order:

1. `TSL REGISTER,LOCK` puts the **old** value of the lock in the register. The lock itself is now 1 either way.
2. `CMP REGISTER,#0` asks whether that old value was 0, meaning free.
3. `JNE enter_region` jumps back when the register is **not equal** to 0. The lock was already taken, so the process tries again: busy waiting.
4. `RET` is reached only when the register was 0. The process got the lock and is in its critical region.

`MOVE LOCK,#0` in `leave_region` is an ordinary store. It needs no special instruction, because only the lock holder runs it.

### Two processes compete for the lock

A gets the lock first; B's TSL keeps returning 1 until A stores 0.

```widget
sync-trace-play
{ "preset": "TSL", "predict": true }
```

## XCHG does the same on Intel x86 (slide 29)

```cpp pin xchg.asm
enter_region:
    MOVE REGISTER,#1       | put a 1 in the register
    XCHG REGISTER,LOCK     | swap the contents of the register and lock variable
    CMP REGISTER,#0        | was lock zero?
    JNE enter_region       | if it was non zero, lock was set, so loop
    RET                    | return to caller; critical region entered

leave_region:
    MOVE LOCK,#0           | store a 0 in lock
    RET                    | return to caller
```

`MOVE REGISTER,#1` then `XCHG REGISTER,LOCK` ends exactly like TSL: the register holds the old lock value and the lock holds 1. The test and the loop are the same. **In the x86 CPU family, the instruction prefix `lock` is used to ensure the atomicity of the instruction.**

## The same spin lock in C (slide 30)

GCC exposes the instruction as a built-in function. The acquire and release functions below are slide 30's, used to guard a shared counter.

```cpp run pin spinlock.cpp
// predict: Write the line this prints.
#include <iostream>
#include <thread>

volatile bool lock = false;
int counter = 0;

void acquire_lock(volatile bool *lock) {
    // Spin until we acquire the lock
    while (__atomic_test_and_set(lock, __ATOMIC_ACQUIRE)); // busy wait
}

void release_lock(volatile bool *lock) {
    __atomic_clear(lock, __ATOMIC_RELEASE);
}

void add_many() {
    for (int i = 0; i < 100000; i++) {
        acquire_lock(&lock);
        counter++;               // critical region
        release_lock(&lock);
    }
}

int main() {
    std::thread a(add_many);
    std::thread b(add_many);
    a.join();
    b.join();
    std::cout << "counter = " << counter << "\n";
}
```

`__atomic_test_and_set` sets `lock` to true and returns the old value in one atomic step, just like TSL. The `while` loops while the old value was true, which is `JNE enter_region`. `__atomic_clear` stores false, which is `MOVE LOCK,#0`. Both threads add 100 000, and no increment is lost: 200 000.

## Trace TSL and XCHG on new states

```quiz
[
  {
    "q": "LOCK = 1 because another process is inside. A process runs TSL REGISTER,LOCK. What are REGISTER and LOCK afterwards?",
    "options": ["REGISTER = 1, LOCK = 1", "REGISTER = 0, LOCK = 1", "REGISTER = 1, LOCK = 0", "REGISTER = 0, LOCK = 0"],
    "answer": 0,
    "explain": "TSL copies the old lock value, 1, into the register and stores 1 into the lock. It was 1 already."
  },
  {
    "q": "Continuing: the register holds 1. Does the process enter its critical region on this pass?",
    "options": ["No: CMP finds 1, JNE jumps back to enter_region", "Yes: RET runs next"],
    "answer": 0,
    "explain": "JNE jumps when the register is not equal to 0. The lock was set, so loop."
  },
  {
    "q": "A process runs TSL 4 times. The first 3 return 1 and the 4th returns 0. How many times did it execute JNE and jump back?",
    "type": "numeric",
    "answer": 3,
    "tolerance": 0,
    "explain": "Each TSL that returns 1 is followed by CMP and a taken JNE: $\\underbrace{3}_{\\text{TSLs that returned 1}}$ jumps. After the 4th TSL, JNE falls through to RET."
  },
  {
    "q": "XCHG version: REGISTER = 1 after MOVE REGISTER,#1, and LOCK = 0. What are REGISTER and LOCK after XCHG REGISTER,LOCK?",
    "options": ["REGISTER = 0, LOCK = 1", "REGISTER = 1, LOCK = 1", "REGISTER = 1, LOCK = 0", "REGISTER = 0, LOCK = 0"],
    "answer": 0,
    "explain": "XCHG swaps the two: the register gets the lock's 0 and the lock gets the register's 1. Free lock, now taken."
  },
  {
    "q": "A buggy leave_region forgets MOVE LOCK,#0 and only runs RET. What happens to the next process that calls enter_region?",
    "options": ["It spins forever: every TSL returns 1", "It enters at once", "It enters after one loop", "The CPU raises an exception"],
    "answer": 0,
    "explain": "Only MOVE LOCK,#0 ever makes the lock free again. Without it the lock stays 1, so every TSL copies 1 and JNE always jumps."
  }
]
```

```quiz
[
  {
    "q": "The TSL instruction is executed:",
    "options": ["atomically", "periodically", "only after a particular process", "only in user mode"],
    "answer": 0,
    "explain": "Slide 27: reading the word and storing into it are guaranteed to be indivisible."
  },
  {
    "q": "What does the CPU executing TSL do so that other CPUs cannot get between its read and its write?",
    "options": ["Locks the memory bus until it is done", "Disables interrupts on every CPU", "Sends a signal to the other processes", "Sleeps the other threads"],
    "answer": 0,
    "explain": "Slide 27, bold on the slide: *The CPU executing the TSL instruction locks the memory bus to prohibit other CPUs from accessing memory until it is done.*"
  },
  {
    "q": "In enter_region, TSL REGISTER,LOCK:",
    "options": ["copies lock to the register and sets lock to 1", "copies the register to lock", "sets lock to 0", "compares the register with 0"],
    "answer": 0,
    "explain": "Slide 28's comment, word for word. The comparison is the next instruction, CMP REGISTER,#0."
  },
  {
    "q": "In enter_region, JNE enter_region jumps back when:",
    "options": ["the old lock value was nonzero: the lock was set", "the old lock value was zero", "the lock is now 0", "the process has been in its critical region too long"],
    "answer": 0,
    "explain": "Slide 28: *if it was nonzero, lock was set, so loop.*"
  },
  {
    "q": "leave_region needs a TSL instruction to release the lock safely.",
    "type": "tf",
    "answer": false,
    "explain": "leave_region is MOVE LOCK,#0 and RET: an ordinary store of 0, done only by the process holding the lock."
  },
  {
    "q": "On Intel x86, which instruction does the job of TSL?",
    "options": ["XCHG", "MOVE", "CMP", "JNE"],
    "answer": 0,
    "explain": "Slide 29: XCHG swaps the register and the lock variable atomically. The `lock` prefix ensures the atomicity."
  },
  {
    "q": "A process waiting for a TSL lock is blocked by the OS and uses no CPU time.",
    "type": "tf",
    "answer": false,
    "explain": "It loops on TSL, CMP and JNE: busy waiting. A lock that uses busy waiting is a spin lock (slide 14)."
  }
]
```
