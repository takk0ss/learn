---
title: "Inside the MMU: bits and the page table entry"
minutes: 20
---

The MMU does not divide. It splits the address into bits, and the practice final asked for exactly that, starting from a hex address. This lesson does slide 52's translation the hardware's way.

## The MMU works in four steps (slide 67)

1. *"The virtual address is split into a virtual page number (high-order bits) and an offset (low-order bits)."*
2. *"The virtual page number is used as an index into the page table to find the entry for that virtual page."*
3. *"From the page table entry, the page frame number (if any) is found."*
4. *"The page frame number is attached to the high-order end of the offset, replacing the virtual page number, to form a physical address that can be sent to the memory."*

:::warn A past-final item
"The ______ is used as an index into the page table." The answer is **page number**. The distractors were page frame number, frame offset and page offset.
:::

## 8196 becomes 24580 (slides 68 and 69, Fig. 3-10)

*"The incoming 16-bit virtual address is split into a 4-bit page number and a 12-bit offset. With 4 bits for the page number, we can have 16 pages, and with 12 bits for the offset, we can address all 4096 bytes within a page."*

![The MMU with 16 4-KB pages: 0010 000000000100 (8196) indexes entry 2, which holds 110 and present bit 1; out comes 110 000000000100 (24580) (slide 69)](courses/comp4736-p10/figures/mmu-internal.png)

$$\underbrace{0010}_{\text{page 2}}\,\underbrace{000000000100}_{\text{offset 4}} \;\to\; \underbrace{110}_{\text{frame 6}}\,\underbrace{000000000100}_{\text{offset copied}} = 6 \times 4096 + 4 = 24580$$

The table is slide 52's, written in binary. Each entry holds 3 frame bits (8 frames) and a **present/absent bit**. The *"12-bit offset [is] copied directly from input to output."*

```widget
translate-play
{ "preset": "slides 68-69: 8196 in bits", "predict": true }
```

## From a hex address: each hex digit is 4 bits

With 4 KB pages and a 16-bit address, the first hex digit **is** the page number and the last three are the offset. For example, take 0x3A7C:

$$\text{0x}\underbrace{3}_{\text{page}}\underbrace{\text{A7C}}_{\text{offset}} \;\to\; \text{page 3, entry } \underbrace{000}_{\text{frame 0}},\ 1 \;\to\; \text{0x0A7C} = 2684$$

The frame number replaces the first digit: frame 0 starts at 0, plus offset 0xA7C = 2684.

## A page table entry holds the frame number and control bits (slides 70 to 72)

![A typical page table entry: caching disabled, referenced, modified, protection, present/absent, page frame number (slide 72, Fig. 3-11)](courses/comp4736-p10/figures/pte.png)

- **Size.** *"The size varies from computer to computer, but 32 bits is a common size. The most important field is the Page frame number."*
- **Present/absent bit.** *"If this bit is 1, the entry is valid and can be used. Accessing a page table entry with this bit set to 0 causes a page fault."*
- **Protection bits.** *"The Protection bits tell what kinds of access are permitted."* One bit means 0 = read/write and 1 = read only. Three bits give one each for r, w and x.
- **Modified bit.** *"If the page in it has been modified (i.e., is 'dirty'), it must be written back to the disk. If it has not been modified (i.e., is 'clean'), it can just be abandoned, since the disk copy is still valid."*
- **Referenced bit.** *"Set whenever a page is referenced, either for reading or for writing."*
- **Caching disabled.** *"Allows caching to be disabled for the page."*

For example, a code page that has been executed but never written has referenced = 1 and modified = 0. Evicting it costs no disk write.

## Practice with new numbers

Same table as slide 69 (16 pages of 4 KB; frames: page 0 → 2, 1 → 1, 2 → 6, 3 → 0, 4 → 4, 5 → 3, 9 → 5, 11 → 7, all others absent). Translate 0x3A7C, 0x9010, 0xC123 and 0x5ABC.

```widget
translate-play
{ "predict": true, "data": {
  "name": "four hex addresses",
  "intro": "Slide 69's table. Translate 0x3A7C (14972), 0x9010 (36880), 0xC123 (49443) and 0x5ABC (23228).",
  "pageSize": 4096, "frames": 8, "bits": true,
  "table": [2, 1, 6, 0, 4, 3, null, null, null, 5, null, 7, null, null, null, null],
  "addrs": [14972, 36880, 49443, 23228]
} }
```

```quiz
[
  {
    "q": "0x9010: what physical address (decimal)?",
    "type": "numeric",
    "answer": 20496,
    "tolerance": 0,
    "explain": "Page 1001 = 9 → frame 101 = 5. $\\underbrace{5 \\times 4096}_{20480} + \\underbrace{\\text{0x010}}_{16} = 20496$, that is 0x5010."
  },
  {
    "q": "0xC123:",
    "options": ["page fault", "0x7123", "0x0123", "0xC123"],
    "answer": 0,
    "explain": "Page 1100 = 12: entry 000 with present bit 0."
  },
  {
    "q": "0x5ABC: what physical address (decimal)?",
    "type": "numeric",
    "answer": 15036,
    "tolerance": 0,
    "explain": "Page 5 → frame 3: 0x3ABC = $\\underbrace{3 \\times 4096}_{12288} + \\underbrace{\\text{0xABC}}_{2748} = 15036$."
  },
  {
    "q": "A 32-bit virtual address with 8 KB pages. How many bits are the page number?",
    "type": "numeric",
    "answer": 19,
    "tolerance": 0,
    "explain": "8 KB = $2^{13}$, so 13 offset bits and $32 - 13 = 19$ page bits."
  }
]
```

```quiz
[
  {
    "q": "The ______ is used as an index into the page table.",
    "options": ["page number", "page frame number", "frame offset", "page offset"],
    "answer": 0,
    "explain": "Slide 67, step II. A past-final item."
  },
  {
    "q": "In slide 69, how many bits are the page number and the offset?",
    "options": ["4 and 12", "3 and 12", "12 and 4", "4 and 16"],
    "answer": 0,
    "explain": "16 pages need 4 bits; 4096 bytes need 12."
  },
  {
    "q": "Virtual address 8196 maps to physical address:",
    "type": "numeric",
    "answer": 24580,
    "tolerance": 0,
    "explain": "Slide 68: 0010 000000000100 → 110 000000000100."
  },
  {
    "q": "Accessing an entry whose present/absent bit is 0:",
    "options": ["causes a page fault", "returns frame 0", "is a TLB hit", "clears the modified bit"],
    "answer": 0,
    "explain": "Slide 70."
  },
  {
    "q": "A dirty page:",
    "options": ["has been modified and must be written back to disk before its frame is reused", "can just be abandoned", "has never been referenced", "has caching disabled"],
    "answer": 0,
    "explain": "Slide 71: the modified bit."
  },
  {
    "q": "The most important field of a page table entry is:",
    "options": ["the page frame number", "the referenced bit", "the protection bits", "the caching disabled bit"],
    "answer": 0,
    "explain": "Slide 70."
  }
]
```
