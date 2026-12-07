---
title: "No memory abstraction: programs see physical memory"
minutes: 15
---

The **memory manager** is *"the part of the operating system that manages the memory hierarchy"* (slide 2). It has three jobs:

- keep track of which parts of memory are in use;
- allocate memory to processes when they need them;
- deallocate it when they are done.

The deck first looks at machines with no help from the hardware, then adds base and limit registers, swapping, and finally virtual memory (slide 3).

## Without an abstraction, an address is a physical address (slides 4 and 5)

*"Early computers had no memory abstraction. Every program simply saw the physical memory."* The instruction `MOV AX, 20` loads *"the value stored at physical memory address 20"* into register AX.

![DOS debug: MOV AX,[20] loads the word at DS:0020 (FFFF) into AX (slides 4-5)](courses/comp4736-p10/figures/debug-screen.png)

The Intel 8088 in **real address mode** builds the address from a segment register and an offset. With DS = 11B4 and offset 20 (all hex), slide 5 computes:

$$\underbrace{\text{11B4}}_{\text{DS}} \times 16 + \underbrace{\text{20}}_{\text{offset}} = \text{11B40} + \text{20} = \text{11B60}$$

Multiplying by 16 appends one hex 0. For example, segment 2A30 and offset 45 give 2A300 + 45 = 2A345. Whatever the arithmetic, the result goes straight onto the memory bus. Nothing checks it or moves it.

## The IBM 360 protected programs with 4-bit keys (slides 6 and 7)

*"It is possible to run multiple programs at the same time"*. The early IBM 360 did it this way: *"Memory was divided into 2-KB blocks and each was assigned a 4-bit protection key held in special registers inside the CPU."* A running program also carries a key, and the hardware traps any access to a block whose key differs.

![Each 2 KB block of memory has a 4-bit key in a CPU register (slide 7)](courses/comp4736-p10/figures/protection-keys.png)

Slide 7 asks how many programs can be in memory at once. A 4-bit key has

$$2^{\underbrace{4}_{\text{key bits}}} = 16$$

values, so **16**. With 3-bit keys it would be 2³ = 8.

## Two programs loaded side by side break each other's jumps (slides 8 and 9)

Two 16 KB programs are loaded one after the other starting at address 0. P1 occupies 0 to 16380 and P2 starts at 16384. Both were written as if they began at 0.

![(a) P1 alone, (b) P2 alone, (c) both in memory, P2 from 16384 (slide 8, Fig. 3-2)](courses/comp4736-p10/figures/two-programs.png)

This is the **relocation problem**: *"Just consider first instruction in P2 (JMP 28) which jumps to the ADD instruction in the first program."* P2 meant its own `CMP` at offset 28. In memory, though, address 28 belongs to P1.

![JMP 28 in P2 lands on P1's ADD; adding the base address 16384 fixes it (slide 9)](courses/comp4736-p10/figures/relocation.png)

The fix on slide 9 adds P2's base address while loading:

$$\text{JMP } \underbrace{28}_{\text{in P2}} + \underbrace{16384}_{\text{base}} = \text{JMP } 16412 \Rightarrow \text{CMP}$$

This is **static relocation**: the loader rewrites every address in the program as it copies it into memory. Slide 9 calls it *"not a general solution"*, because it *"requires extra information in all executable programs to indicate which words contain (relocatable) addresses and which do not."* The constant in `MOV REG, 28` must not change, while the 28 in `JMP 28` must.

For example, a program loaded at 8192 that contains `JMP 12` must become `JMP 8204`.

## The 80286 added a protected mode (slide 10)

![Intel 80286: real address mode has no memory protection; protected virtual address mode has it (slide 10)](courses/comp4736-p10/figures/real-protected-modes.png)

The Intel 80286 has two modes. **Real address mode** has *"No memory protection"*, as on the 8088. **Protected virtual address mode** comes *"With memory protection"*. The next lesson introduces the abstraction that protected mode makes possible: each process gets its own address space.

## Practice with new numbers

```quiz
[
  {
    "q": "Real mode: segment 0B80, offset 0010 (hex). What physical address is used?",
    "options": ["0B810", "0B890", "0B800", "1B800"],
    "answer": 0,
    "explain": "$\\underbrace{\\text{0B80}}_{\\text{segment}} \\times 16 = \\text{0B800}$, plus $\\underbrace{\\text{10}}_{\\text{offset}}$ gives 0B810."
  },
  {
    "q": "With 5-bit protection keys, at most how many programs can be in memory at once?",
    "type": "numeric",
    "answer": 32,
    "tolerance": 0,
    "explain": "$2^{\\underbrace{5}_{\\text{key bits}}} = 32$."
  },
  {
    "q": "A program written to start at 0 contains JMP 40. The loader puts it at 32768 and relocates statically. What does the jump become?",
    "type": "numeric",
    "answer": 32808,
    "tolerance": 0,
    "explain": "$\\underbrace{40}_{\\text{in the program}} + \\underbrace{32768}_{\\text{base}} = 32808$."
  }
]
```

```quiz
[
  {
    "q": "With no memory abstraction, MOV AX, 20 loads:",
    "options": ["the value stored at physical memory address 20", "the number 20", "the value at address 20 plus the base register", "the value at virtual address 20 after translation"],
    "answer": 0,
    "explain": "Slide 4: direct access to the main memory."
  },
  {
    "q": "On the 8088, DS = 11B4 and the offset is 20. The memory address is:",
    "options": ["11B60", "11B4 + 20 = 11D4", "11B420", "1354"],
    "answer": 0,
    "explain": "Slide 5: 11B40 + 20 = 11B60."
  },
  {
    "q": "With no memory abstraction it is impossible to run two programs at the same time.",
    "type": "tf",
    "answer": false,
    "explain": "Slide 8 answers \"Yes\": the IBM 360 did it with protection keys, and two programs can sit side by side."
  },
  {
    "q": "P2 is loaded at 16384 and its first instruction is JMP 28. Without relocation, where does it jump?",
    "options": ["to P1's ADD at address 28", "to P2's CMP at 16412", "to 16384", "nowhere: the hardware traps"],
    "answer": 0,
    "explain": "Slide 9: the relocation problem."
  },
  {
    "q": "Why is static relocation \"not a general solution\"?",
    "options": ["the program must carry extra information saying which words are relocatable addresses", "it needs a TLB", "it only works for one program", "it makes programs run slower"],
    "answer": 0,
    "explain": "Slide 9."
  },
  {
    "q": "Which 80286 mode has no memory protection?",
    "options": ["Real address mode", "Protected virtual address mode"],
    "answer": 0,
    "explain": "Slide 10."
  }
]
```
