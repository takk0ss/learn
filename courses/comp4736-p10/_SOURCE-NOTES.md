# COMP 4736 Part 10 (Memory Management): facts, figures and worked answers transcribed from the instructor's deck

Source file: `COMP4736FinalPrep/Part_10_memory.pdf` (97 slides; title slide "Memory Management, Chapter 3"). Kept outside git; the repo is public.
Every page image was viewed: tables, address arithmetic, page tables and figure labels below come from the page images, not a text dump.
Textbook: Tanenbaum & Bos, *Modern Operating Systems*, 4th ed., Chapter 3. Most slides carry no footer; the title slide has "Tanenbaum & Bo, Modern Operating Systems: 4th ed., (c) 2013 Prentice-Hall, Inc."
Final exam (posted Nov 18, 2026) covers this deck: see `courses/comp4736-p6/_SOURCE-NOTES.md` header for the exam format.
Slide numbers are PDF pages; progressive builds are transcribed once. Anything not on a slide is marked `[unverified, ...]`, `[inferred]` or `[computed]`.
Slide images: `slides/NNN.png`, rendered from the PDF at 1080 px and linked under each heading. They are gitignored like the PDF, so they exist only on this machine.

## Title and the memory manager (slides 1-2)

![slide 1](slides/001.png) ![slide 2](slides/002.png)
- Slide 1: "Memory Management / Chapter 3".
- Slide 2, "Memory". "**Memory manager**: The part of the operating system that manages the memory hierarchy.
  - Keep track of which parts of memory are in use
  - Allocate memory to processes when they need it
  - Deallocate memory when the processes are done"

## Deck outline (slide 3)

![slide 3](slides/003.png)
- "Without a Memory Abstraction"
- "With a Memory Abstraction: Base and Limit Registers; Swapping; Virtual Memory"

## No memory abstraction (slide 4)

![slide 4](slides/004.png)
- "Early computers had no memory abstraction. Every program simply saw the physical memory."
- `MOV AX, 20`: "The value stored at physical memory address 20 is directly loaded into the AX register (direct access to the main memory)."
- Screenshot: DOS `debug`. `-d 20` dumps from `11B4:0020` (first bytes `FF FF FF …`); `-a 100` assembles `11B4:0100 MOV AX, [20]`; `-r` shows `AX=0000 … DS=11B4 ES=11B4 SS=11B4 CS=11B4 IP=0100`, next instruction `11B4:0100 A12000 MOV AX,[0020]` with `DS:0020=FFFF`; `-t` (trace) then shows `AX=FFFF`, `IP=0103`.

## Real-mode address arithmetic (slide 5)

![slide 5](slides/005.png)
- "Intel 8088 (**Real address mode**): `MOV AX, [20]`, DS: 11B4, OFFSET: 20"
- "**Memory Address: 11B40 + 20 = 11B60**" (all hex)
- Rule: physical = segment × 16 (append a hex 0) + offset `[inferred from the slide's arithmetic]`. Example: 11B4 → 11B40; 11B40 + 20 = 11B60.

## IBM 360 protection keys (slides 6-7)

![slide 6](slides/006.png) ![slide 7](slides/007.png)
- "It is possible to run multiple programs at the same time, e.g. the early models of the IBM 360 solved the problem as follows: Memory was divided into 2-KB blocks and each was assigned a 4-bit protection key held in special registers inside the CPU."
- Slide 7 figure: memory as a stack of "2 KB" blocks, each linked to a "4-bit Key" register. Question: "With 4-bit keys, only ? programs can be in memory at once".
- Answer `[computed]`: 2^4 = **16** programs. (Tanenbaum: the PSW also holds a 4-bit key; the hardware traps any access whose key differs from the block's key.)

## Two programs without abstraction (slide 8; Fig. 3-2)

![slide 8](slides/008.png)
- "With no memory abstraction, is it possible to run multiple programs at the same time? **Yes**"
- "Example: Two programs(P1, P2) each 16-KB and are loaded consecutively in memory starting at address 0"
  - (a) P1: `JMP 24` at 0, `MOV` at 24, `ADD` at 28; top address shown 16380.
  - (b) P2: `JMP 28` at 0, `CMP` at 28; top 16380.
  - (c) both in memory: P1 at 0-16380, P2 from 16384 (`JMP 28` at 16384, `CMP` at 16412), top 32764.

## The relocation problem (slide 9)

![slide 9](slides/009.png)
- "**Relocation problem**: Just consider first instruction in P2 (**JMP 28**) which jumps to the **ADD** instruction in the first program."
- Figure: in (c), P2's `JMP 28` at 16384 jumps to address 28, which is P1's ADD, not P2's CMP.
- "**Relocation problem (solution)**: Not a general solution, requires extra information in all executable programs to indicate which words contain (relocatable) addresses and which do not."
- Fix shown in green: "JMP 28 + 16384 (base address) / JMP 16412 ⇒ CMP". This is **static relocation**: the loader adds the base address to every address in the program as it loads it `[Tanenbaum 3.1]`.

## Intel 80286: two modes (slide 10)

![slide 10](slides/010.png)
- "Intel 80286" → "**Real address mode**: No memory protection" → "**Protected virtual address mode**: With memory protection"

## Address spaces (slide 11)

![slide 11](slides/011.png)
- "Two problems have to be solved to allow multiple applications to be in memory at the same time without interfering with each other: **protection and relocation**"
- "An **address space** is the set of addresses that a process can use to address memory."
- Figure 1 (P1 and P2 apart in Memory): "Each process has its own address space, independent of those belonging to other processes."
- Figure 2 (P1 and P2 overlapping): "In some special circumstances where processes want to share their address spaces."

## Base and limit registers (slide 12; Fig. 3-3)

![slide 12](slides/012.png)
- "**Base and limit registers**: Give each process a separate address space."
- "**Base register**: Loaded with the physical address where its program begins in memory."
- "**Limit register**: Loaded with the length of the program."
- Figure: same memory as slide 8(c), P2 at 16384. Base register = **16384** (points at `JMP 28` at 16384); Limit register = **16384**.

## How the check works (slide 13)

![slide 13](slides/013.png)
- "Base and limit registers were used in early memory management schemes to protect memory and provide a form of segmentation."
- "They are part of a simple method for ensuring that each process accesses only its own memory space."
- "When a process attempts to access memory, the address is first checked against the limit register to ensure it is within the allowed range. If it is, the base register is added to the address to obtain the actual physical address."
- Worked example `[computed]`: base 16384, limit 16384. Address 28: 28 < 16384, so physical = 16384 + 28 = 16412. Address 20000: 20000 ≥ 16384, so the hardware faults.

## Dynamic relocation and its cost (slide 14)

![slide 14](slides/014.png)
- "Relocation issue ?"
- "Every time a process references memory (read/write), the CPU automatically adds the base value to the address generated by the process before sending the address out on the memory bus."
- "e.g. JMP 28 ⇒ JMP 28 + base register; JMP 28 ⇒ JMP 16412"
- "**Disadvantage**: Needs to perform an addition and a comparison on every memory reference."

## Memory overloading (slides 15-16)

![slide 15](slides/015.png) ![slide 16](slides/016.png)
- "On a typical Windows, OS X, or Linux system, something like 50–100 processes or more may be started up as soon as the computer is booted."
- Screenshots: Windows 10 Task Manager, Services tab (many services Running); Ubuntu 18.04.4 LTS `top` showing "Tasks: 300 total, 1 running, 254 sleeping, 0 stopped, 0 zombie"; "KiB Mem : 5557368 total"; "KiB Swap: 2097148 total".
- Slide 16: Windows System Properties → Advanced → Performance Settings → Advanced → "Virtual memory: A paging file is an area on the hard disk that Windows uses as if it were RAM. Total paging file size for all drives: 5893 MB" → Change… dialog: "Automatically manage paging file size for all drives"; boxed "Minimum allowed: 16 MB / Recommended: 1911 MB / Currently allocated: 5893 MB".

## Two approaches to overloading (slide 17)

![slide 17](slides/017.png)
- "Two general approaches to deal with memory overloading are:"
- **Swapping**:
  - "Consists of bringing in each process in its entirety, running it for a while, then putting it back on the disk."
  - "Idle processes are mostly stored on disk, so they do not take up any memory when they are not running."
- **Virtual memory**: "Allows programs to run even when they are only partially in main memory."
- The key contrast: swapping moves **whole** processes; virtual memory keeps **part** of a process in memory `[inferred]`.

## Swapping creates holes (slide 18; Fig. 3-4)

![slide 18](slides/018.png)
- "Consists of bringing in each process in its entirety, running it for a while, then putting it back on the disk."
- "Swapping creates multiple holes in memory."
- Seven snapshots over time, OS at the bottom of each:
  - (a) A; (b) A, B; (c) A, B, C; (d) A swapped out (hole at bottom), B, C; (e) D loaded in part of A's old hole, B, C; (f) B swapped out (hole); (g) A swapped back in, at a different address (between D and C).
- Caption: "Memory allocation changes as processes come into memory and leave it. The shaded regions are unused memory"
- A comes back at a new address, which is why relocation is needed `[Tanenbaum 3.2.2]`. Merging holes by moving processes down is memory compaction `[unverified, Tanenbaum 3.2.2; not on this slide]`.

## Managing free memory (slide 19)

![slide 19](slides/019.png)
- "Managing Free Memory / Dynamic memory allocation"
- "Two ways to keep track of memory usage: Bitmaps and Link Lists"
- Figure: a strip of memory A, hole, B, C, hole, D, E, hole; tick marks every allocation unit, labels at 8, 16, 24; callouts "Used" (A) and "Free" (first hole).

## Bitmaps (slide 20; Fig. 3-6 a-b)

![slide 20](slides/020.png)
- "Memory is divided into allocation units (e.g. several kilobytes)."
- "A bit in the bitmap is 0 if the unit is free and 1 if it is occupied, e.g. K memory units results k map bits."
- Bitmap (8 bits per row):
```text
11111000
11111111
11001111
11111000
```
- Caption: "A part of memory with five processes and three holes. The tick marks show the memory allocation units. The shaded regions (0 in the bitmap) are free. (b) The corresponding bitmap."
- Reading it `[computed]`: A = units 0-4, hole 5-7, B = 8-13, C = 14-17, hole 18-19, D = 20-25, E = 26-28, hole 29-31. (B/C and D/E boundaries are from the figure, since adjacent processes are both 1s in the bitmap.)

## Allocation-unit size trade-off (slide 21)

![slide 21](slides/021.png)
- "The size of the allocation unit is an important design issue."
- "The smaller the allocation unit, the larger the bitmap." (figure: process P over many small ticks; one tall bitmap box)
- "If the allocation unit is chosen large, the bitmap will be smaller, but appreciable memory may be wasted in the last unit of the process if the process size is not an exact multiple of the allocation unit." (figure: P over 4 large units, part of the second unit bracketed "Wasted memory"; a short bitmap of 4 cells)
- Worked example `[computed]`: 32 MB of memory with 4-KB units = 8192 units = 8192 bits = 1 KB of bitmap. A 10-KB process in 4-KB units takes 3 units = 12 KB, wasting 2 KB.

## Bitmap search is slow (slide 22)

![slide 22](slides/022.png)
- "To bring a *k*-unit process into memory, the memory manager must search the bitmap to find a run of *k* consecutive 0 bits in the map. Searching a bitmap is a slow operation."

## Linked list of segments (slide 23; Fig. 3-6 c)

![slide 23](slides/023.png)
- "A linked list is used to keep track of memory. Each entry in the list specifies a hole (H) or process (P), the address at which it starts, the length, and a pointer to the next item."
- List for the slide 20 memory:
```text
[P|0|5] -> [H|5|3] -> [P|8|6] -> [P|14|4] -> [H|18|2] -> [P|20|6] -> [P|26|3] -> [H|29|3|X]
```
- Callouts on `[H|18|2]`: "Hole", "Starts at 18", "Length 2"; on `[P|26|3]`: "Process". X marks the end of the list.
- Confirms the bitmap reading on slide 20: A 0-4, hole 5-7, B 8-13, C 14-17, hole 18-19, D 20-25, E 26-28, hole 29-31.

## Freeing a process: four neighbour cases (slides 24-28; Fig. 3-7)

![slide 24](slides/024.png) ![slide 25](slides/025.png) ![slide 26](slides/026.png) ![slide 27](slides/027.png) ![slide 28](slides/028.png)
- "Four neighbor combinations for the terminating process, X." Builds reveal the "After X terminates" column one row at a time.

| Before X terminates | After X terminates | List change |
|---|---|---|
| A → X → B | A → H → B | X's entry becomes a hole |
| A → X → H | A → H | X merges with the hole after it |
| H → X → B | H → B | X merges with the hole before it |
| H → X → H | H | all three merge into one hole |

- "List change" column `[inferred]`: in case 4, two entries are removed and the list shrinks by two. A doubly linked list makes finding the previous entry easy `[Tanenbaum 3.2.3]`.

## Allocation algorithms (slide 29)

![slide 29](slides/029.png)
- "When a sorted list by address is used to keep track of memory, several algorithms can be used to allocate memory for a created process.
  - First fit
  - Next fit
  - Best fit
  - Worst fit
  - Quick fit"

## First fit (slide 30)

![slide 30](slides/030.png)
- "The size of allocated memory is known."
- "The memory manager scans along the list of segments until it finds a hole that is big enough."
- "The hole is then broken up into two pieces, one for the process and one for the unused memory."
- "First fit is a fast algorithm because it searches as little as possible."
- Figure: "Before memory allocation" (OS, A, large hole) → "After memory allocation" (OS, A, B, smaller hole).

## Next fit, best fit, worst fit (slide 31)

![slide 31](slides/031.png)
- **Next fit**: "It keeps track of where it is whenever it finds a suitable hole. The next time, it starts searching the list from the place where it left off last time, instead of always at the beginning, as first fit does." "Next fit gives slightly worse performance than first fit."
- **Best fit**: "Best fit searches the entire list, from beginning to end, and takes the smallest hole that is adequate (close to the actual size)." "Best fit is slower than first fit because it must search the entire list every time it is called. It tends to fill up memory with tiny, useless holes."
- **Worst fit**: "Worst fit takes the largest available hole, so that the new hole will be big enough to be useful."

## Quick fit (slide 32)

![slide 32](slides/032.png)
- "Quick fit maintains separate lists for some of the more common sizes requested."
- Figure: a "Table" with four pointers, each to a linked list of free blocks of one size: 4-KB → 4-KB → 4-KB ⇢ 4-KB; 8-KB …; 12-KB …; 21-KB ….
- Finding a hole of a listed size is fast; the cost is that merging neighbours on free is expensive `[Tanenbaum 3.2.3]`.

## First fit vs best fit on the example (slide 33)

![slide 33](slides/033.png)
- "As an example of first fit and best fit, consider the following figure again. If a block of size 2 is needed, first fit will allocate the hole at 5, but best fit will allocate the hole at 18."
- Figure: the slide 20 strip with holes at 5 (length 3) and 18 (length 2) highlighted; labels "5 / First fit" and "18 / Best fit".
- Completing the set `[computed]` (holes: 5 len 3, 18 len 2, 29 len 3): worst fit takes the largest hole. 5 and 29 tie at 3; scanning from the start picks 5. Next fit depends on where the last search stopped.

## Buddy system (slide 34)

![slide 34](slides/034.png)
1. "The memory is divided into a large block, typically a power of two in size. For example, if the system has 1 GB of memory, this could be considered a single block of size 1 GB."
2. "When a request for memory is made, the system checks if a block of the requested size is available. If a block of the exact size is not available, the system splits the nearest larger block into two smaller "buddy" blocks, each half the size of the original. This splitting continues until the block size matches the request."
- "The "**buddies**" are two blocks that are halves of the same original block. They are always of the same size, and they are contiguous in memory. For example, if a 256 KB block is split, it produces two 128 KB buddy blocks."

## Buddy allocation and deallocation (slide 35)

![slide 35](slides/035.png)
- "The memory manager allocates the smallest block that is large enough to fulfill the request. When a block is freed, the system checks if its buddy block is also free. If both are free, they are combined (coalesced) back into a larger block. This process of merging continues up the chain until no further merging is possible."
- "By always splitting and merging in powers of two, the buddy system helps minimize fragmentation."
- "Internal fragmentation can still occur because allocated blocks are always powers of two, so if a request doesn't exactly match a power of two, some space might be wasted."

## Buddy worked example (slide 36)

![slide 36](slides/036.png)
- "Consider a system that uses the buddy system with a physical address space of 512 KB. Calculate the partition size required for a 25 KB process followed by a 126 KB process."
```text
Original 512 KB
  ├── 256 KB (free)
  └── 256 KB
        ├── 128 KB (allocated to 126 KB process)
        └── 128 KB
              ├── 64 KB (free)
              └── 64 KB
                    ├── 32 KB (allocated to 25 KB process)
                    └── 32 KB (free)
```
- Answer: 25 KB → **32 KB** partition (smallest power of two ≥ 25); 126 KB → **128 KB** partition.
- Internal fragmentation `[computed]`: 32 − 25 = 7 KB and 128 − 126 = 2 KB, total 9 KB. Free afterwards: 256 + 64 + 32 = 352 KB (512 − 32 − 128 = 352 ✓).
- Splits for the 25 KB request `[computed]`: 512 → 256 + 256 → 128 + 128 → 64 + 64 → 32 + 32. The 126 KB request then takes the spare 128 KB buddy.

## Virtual memory: why (slide 37)

![slide 37](slides/037.png)
- "Motivations:
  - There is a need to run programs that are too large to fit in memory.
  - Swapping is a slow process(why?)."
- "Solution: Solution adopted in the 1960s, split programs into little pieces, called **overlay** kept on the disk, swapped in and out of memory."
- Why swapping is slow `[inferred]`: it moves the whole process image between disk and RAM; disk transfer is orders of magnitude slower than memory.

## Overlays were manual (slide 38)

![slide 38](slides/038.png)
- "Splitting the program into pieces had to be done manually by the programmer and was time consuming, boring, and error prone."
- "It did not take long before someone thought of a way to turn the whole job over to the computer." (That is virtual memory.)

## Overlay manager picture (slide 39)

![slide 39](slides/039.png)
- "Program" with Overlay 0-5; "Memory" holds the "Overlay Manager" and one overlay slot (Overlay 0). Every overlay maps to the same slot. Caption "**Program size > Memory size**".

## MS-DOS overlay files (slide 40)

![slide 40](slides/040.png)
- `C:\NU>dir *.ovl` in "The Norton Utilities 6.01": `NORTON OVL 68,101`, `NDOS OVL 73,526`, `NUCONFIG OVL 876` (all 06-01-92 6:01a), "3 file(s) 142,503 bytes", "132,911,104 bytes free". File properties: "File name: NUCONFIG.OVL, File type: binary file, File size: 876 Bytes, File date: 6/1/1992".

## Repeat (slide 41)

![slide 41](slides/041.png)
- Same text as slide 38.

## Arduino aside: a program with no virtual memory (slides 42-44)

![slide 42](slides/042.png) ![slide 43](slides/043.png) ![slide 44](slides/044.png)
- Slide 42: Arduino IDE sketch `rand.ino` for "Arduino Uno":
```c
long randomNumber;
void setup() {
  Serial.begin(9600);
  randomSeed(42);
}
void loop() {
  randomNumber = random(2,500);
  delay(1000);
  Serial.print("The Random Number is = ");
  Serial.println(randomNumber);
}
```
  Build folder listing (2/14/2023) with `rand.ino.elf` (ELF File, 28 KB) and `rand.ino.hex` (Intel HEX file, 7 KB) highlighted; also `rand.ino.eep`, `rand.ino.with_bootloader.bin` (32 KB), `.with_bootloader.hex` (8 KB). Photo of an Arduino UNO board.
- Slide 43: Intel HEX record legend: "Start code | Byte count | Address | Record type | Data | Checksum", with sample lines `:10010000214601360121470136007EFE09D2190140` … and the end record `:00000001FF`.
- Slide 44: one record split into fields:

| Start code | Byte count | Address | Record type | Data | Checksum |
|---|---|---|---|---|---|
| `:` | `10` | `0000` | `00` | `0C9434000C9446000C9446000C944600` | `6A` |

  - The file listing shows 153 lines: lines 1-147 each hold 0x10 = 16 data bytes, line 148 (`:0E0930…`) holds 0x0E = 14, lines 149-151 hold 16 each, line 152 (`:02096E…`) holds 2, line 153 is `:00000001FF` (end of file).
  - "**Size = 147\*16 + 14 + 3\*16 + 2 = 2,416 bytes**"
  - IDE output: "Sketch uses 2416 bytes (7%) of program storage space. Maximum is 32256 bytes. Global variables use 220 bytes (10%) of dynamic memory, leaving 1828 bytes for local variables. Maximum is 2048 bytes."
  - Simulator window "Arduino Uno-38" prints "The Random Number is = 461, 352, 109, 148, 230, 489, 121, 205, 46, 455".
- Point of the aside `[inferred]`: the microcontroller has 32 KB flash and 2 KB RAM and no MMU; the program must fit in physical memory, the problem virtual memory removes. Note `0x10` = 16: the byte count is hex.

## Pages, frames, MMU, page table (slide 45)

![slide 45](slides/045.png)
- "Each process has its own address space, which is broken up into chunks called **pages**."
- "The corresponding units in the physical memory are called **page frames**."
- "The pages and page frames generally have the same size."
- "Each page is a contiguous range of addresses."
- "These pages are mapped onto physical memory, but not all pages have to be in physical memory at the same time to run the program."
- "**M**emory **M**anagement **U**nit (hardware) maps the virtual addresses onto the physical memory addresses."
- "The relation between virtual addresses and physical memory addresses is given by the **page table**."
- "In a sense, virtual memory is a generalization of the base-and-limit-register idea."

## Resident set and the two advantages (slide 46)

![slide 46](slides/046.png)
- "The OS initially loads only essential parts of the process, called the "**resident set**". As the process executes, if it references memory outside the resident set, a memory access fault occurs, prompting the OS to load the necessary part from disk into memory. This allows multiple processes to reside in memory simultaneously, improving system efficiency by increasing the likelihood of having a process ready to run."
- "**The two main advantages of this strategy are**:
  - **Increased Process Capacity**: More processes can be kept in main memory since only portions of each are loaded, leading to better processor utilization.
  - **Handling Larger Processes**: A process can be larger than the available main memory, as the OS dynamically loads parts of it as needed. This removes the need for programmers to manually manage memory constraints, as virtual memory creates the illusion of a much larger memory space."

## The MMU in the path (slides 47-48)

![slide 47](slides/047.png) ![slide 48](slides/048.png)
- Slide 47 flow: `MOV REG,1000` ("copies the contents of memory address 1000 to REG") → Execution (CPU) → Virtual Address → **MMU (Memory Management Unit)** → Physical Address → Memory. "MMU maps the virtual addresses onto the physical memory addresses."
- Slide 48: MMU greyed out; red dashed arrow straight from Virtual Address to memory. "On computers without virtual memory, the virtual address is put directly onto the memory bus and causes the physical memory word with the same address to be read or written."

## Position of the MMU (slide 49; Fig. 3-8)

![slide 49](slides/049.png)
- Figure: "CPU package" containing CPU and "Memory management unit"; Memory and Disk controller on the Bus. "The CPU sends virtual addresses to the MMU"; "The MMU sends physical addresses to the memory".
- Caption: "The position and function of the MMU. Here the MMU is shown as being a part of the CPU chip because it commonly is nowadays. However, logically it could be a separate chip and was years ago."

## Offset arithmetic (slide 50)

![slide 50](slides/050.png)
- Page runs from A to B (virtual); page frame from a to b (physical); X is a virtual address in the page, Y the physical address in the frame.
- "X (virtual address) = offset + A ⇒ offset = X − A"
- "Y (physical address) = offset + a ⇒ offset = Y − a"
- B − A = b − a (same size)
- "offset = Y − a = X − A ⇒ Y − a = X − A"

$$Y = X + a - A = X + b - B$$

- Example `[computed]` with 4-KB pages: page 0-4095 maps to frame 8192-12287. X = 20 → Y = 20 + 8192 − 0 = 8212.

## Page number and offset bits (slide 51)

![slide 51](slides/051.png)
- Toy memory of 32 addresses (0-31) in 4 pages of 8:

| Page (bits) | Page | Addresses | Range |
|---|---|---|---|
| 11 | 3 | 24-31 | 24-32 |
| 10 | 2 | 16-23 | 16-24 |
| 01 | 1 | 8-15 | 8-16 |
| 00 | 0 | 0-7 | 0-8 |

- Offsets 0-7 = binary 000-111.
- Address `10101` (5 bits): high 2 bits `10` (red) = page 2, low 3 bits `101` = offset 5 → "**Page: 2 Offset: 5**" → address **21** (highlighted in page 2's row).
- Rule `[inferred]`: with page size 2^k, the low k bits are the offset and the rest is the page number. 21 = 2 × 8 + 5.

## Paging example setup (slide 52; Fig. 3-9)

![slide 52](slides/052.png)
- "page size and page frame size = 4 KB"
- "Virtual address 64 KB = 2^16 (16 bits)"; "Physical memory 32 KB = 2^15 (15 bits)"
- "64 KB/4 KB = 16 pages"; "32 KB/4 KB = 8 page frames"
- Page table (virtual page → frame; X = not mapped):

| Virtual range | Page | Frame |
|---|---|---|
| 0K-4K | 0 | 2 |
| 4K-8K | 1 | 1 |
| 8K-12K | 2 | 6 |
| 12K-16K | 3 | 0 |
| 16K-20K | 4 | 4 |
| 20K-24K | 5 | 3 |
| 24K-28K | 6 | X |
| 28K-32K | 7 | X |
| 32K-36K | 8 | X |
| 36K-40K | 9 | 5 |
| 40K-44K | 10 | X |
| 44K-48K | 11 | 7 |
| 48K-52K | 12 | X |
| 52K-56K | 13 | X |
| 56K-60K | 14 | X |
| 60K-64K | 15 | X |

- Physical frames 0-7 are 0K-4K … 28K-32K. Labels "Virtual page" and "Page frame".

## Three translations (slides 53-56)

![slide 53](slides/053.png) ![slide 54](slides/054.png) ![slide 55](slides/055.png) ![slide 56](slides/056.png)
1. `MOV REG, 0`: "Virtual address = 0. Physical address = 8K + offset = 8\*1024 + 0 = **8192**" (page 0 → frame 2).
2. `MOV REG, 8192`: "Virtual address = 8192. Offset = 8192 − 8K = 8192 − 8\*1024 = 0. Physical address = 24K + offset = 24\*1024 + 0 = **24576**" (page 2 → frame 6).
3. `MOV REG, 20500`: "Virtual address = 20500. Offset = 20500 − 20K = 20500 − 20\*1024 = 20. Physical address = 12K + offset = 12\*1024 + 20 = **12308**" (page 5 → frame 3).
- Slide 56 checks #3 with the slide 50 formula:
```text
A = 20*1024 = 20480     B = 24*1024 = 24576
a = 12*1024 = 12288     b = 16*1024 = 16384
x = 20500
Y = x + b - B = 20500 + (16384 - 24576) = 20500 - 8192 = 12308
Y = x + a - A = 20500 + (12288 - 20480) = 12308
```
- Not on the slides `[computed]`: `MOV REG, 32780` → page 8 (32768-36863) is X (unmapped) → **page fault**. Tanenbaum uses this example: the OS evicts a frame, loads page 8, updates the table and restarts the instruction.

## Page size: internal fragmentation (slide 57)

![slide 57](slides/057.png)
- "In general, a large page size will cause more wasted space to be in memory than a small page size."
- "On the other hand, small pages mean that programs will need many pages, and thus a large page table and less internal fragmentation."
- "On the average, half of the final page will be empty (this wastage is called **internal fragmentation**)."

## Optimal page size (slide 58)

![slide 58](slides/058.png)
- "Which Page Size is Best? Let s = Average process size in bytes, p = Page size in bytes, e = Each page table entry requires in bytes"
- "s/p = Number of pages per process; es/p = Size of page table; p/2 = space wasted due to internal fragmentation"

$$\text{overhead} = \frac{se}{p} + \frac{p}{2}$$

$$\frac{d(\text{overhead})}{dp} = 0 \Rightarrow -\frac{se}{p^2} + \frac{1}{2} = 0 \Rightarrow p = \sqrt{2se}$$

- Graph "Overhead" vs p: a curve with a minimum just right of 0 (shape of a/p + p/2).

## Worked optimum and real page sizes (slide 59)

![slide 59](slides/059.png)
- "For s = 1MB and e = 8 bytes per page table entry, the optimum page size is:"

$$p = \sqrt{2 \times 2^{20} \times 8} = \sqrt{2^{24}} = 2^{12} = 4\ \text{KB}$$

- "Commercially available computers have used page sizes ranging from 512 bytes to 64 KB. A typical value used to be 1 KB, but nowadays 4 KB is more common."
- "Many processors support a variety of page sizes that the operating system can choose from and combine as needed."
- "The x86-64 architecture supports 4 KB, 2 MB, and 1 GB pages, allowing the use of 4 KB pages for user applications and a single 1 GB page for the kernel."
- Second example `[computed]`: s = 4 MB = 2^22, e = 2: p = √(2 × 2^22 × 2) = √2^24 = 4 KB. s = 1 MB, e = 2: p = √2^22 = 2^11 = 2 KB.

## Linux page size (slide 60)

![slide 60](slides/060.png)
```text
~$ getconf  PAGE_SIZE
4096
~$ getconf  PAGESIZE
4096
~$ getconf  -a | grep PAGESIZE
PAGESIZE                 4096
~$ getconf  -a | grep PAGE_SIZE
PAGE_SIZE                4096
```
- Man page GETPAGESIZE(2): "getpagesize - get memory page size"; `#include <unistd.h>`, `int getpagesize(void);`
```c
#include <stdio.h>
#include <unistd.h>

int main()
{
    printf("page size : %d ", getpagesize());
    return 0;
}
```
- Output: `page size : 4096`

## Windows page size (slide 61)

![slide 61](slides/061.png)
```c
#include <stdio.h>
#include <windows.h>
int main(void) {
    SYSTEM_INFO sysinfo;
    GetSystemInfo(&sysinfo);
    printf("Page size : %u bytes.\n", sysinfo.dwPageSize);
    return 0;
}
```
- Visual Studio debug console output (x64): `Page size : 4096 bytes.`

## Page fault definition (slide 62)

![slide 62](slides/062.png)
- "When the program references an unmapped address to access a block of memory that is not stored in the physical memory, the MMU causes the CPU to trap to the operating system. This trap is called a **page fault**."

## Page fault handling steps (slides 63-64)

![slide 63](slides/063.png) ![slide 64](slides/064.png)
1. "**Page Fault Occurs**: The CPU generates a page fault interrupt when a process tries to access a page that is not currently in physical memory."
2. "**Interrupt Handling**: The CPU transfers control to the operating system's page fault handler."
3. "**Save State**: The operating system saves the state of the process that caused the page fault (CPU registers, program counter, etc.)."
4. "**Determine Faulting Page**: The OS identifies which virtual page caused the fault and determines the necessary action."
5. "**Check Physical Memory**: The OS checks if there is a free physical frame available. If not, it selects a page to swap out (if needed)."
6. "**Swap Out Page**: If necessary, the OS writes the selected page to disk (swap space) to free up a physical frame."
7. "**Load Required Page**: The OS loads the required page from disk into the now-available physical frame."
8. "**Update Page Table**: The OS updates the page table to reflect the new mapping of the virtual page to the physical frame."
9. "**Restore Process State**: The OS restores the state of the interrupted process and updates the program counter to resume execution."
10. "**Resume Execution**: The process continues execution from the point where it was interrupted."

## Why replacement needs an algorithm (slide 65)

![slide 65](slides/065.png)
- "When a page fault happens, the operating system needs to remove a page from memory to make space for the new one. If the removed page has been modified, it is written to disk to update its stored copy. If it hasn't been modified, no disk write is necessary, and the new page directly replaces the evicted one in memory."
- "The primary challenge is deciding which memory frame to replace when a page fault occurs." (highlighted)

## Page replacement algorithms list (slide 66)

![slide 66](slides/066.png)
- Optimal algorithm
- Not recently used algorithm
- First-in, first-out (FIFO) algorithm
- Second-chance algorithm
- Clock algorithm
- Least recently used (LRU) algorithm
- Working set algorithm
- WSClock algorithm
- Only the list appears in this deck. Slides 67-97 return to MMU internals, TLBs and page tables, and none of these algorithms is explained. `[unverified]` Expect them in a later deck (Tanenbaum 3.4).

## How the MMU works (slide 67)

![slide 67](slides/067.png)
- "I. The virtual address is split into a virtual page number (high-order bits) and an offset (low-order bits)."
- "II. The virtual page number is used as an index into the page table to find the entry for that virtual page."
- "III. From the page table entry, the page frame number (if any) is found."
- "IV. The page frame number is attached to the high-order end of the offset, replacing the virtual page number, to form a physical address that can be sent to the memory."

## MMU example: 8196 → 24580 (slides 68-69; Fig. 3-10)

![slide 68](slides/068.png) ![slide 69](slides/069.png)
- "The virtual address 8196 (**0010**000000000100 in binary) is mapped using the MMU map as illustrated in the following figure."
- "The incoming 16-bit virtual address is split into a 4-bit page number and a 12-bit offset. With 4 bits for the page number, we can have 16 pages, and with 12 bits for the offset, we can address all 4096 bytes within a page."
- "(Virtual address) **0010**000000000100 ⇒ **110**000000000100 (physical memory address)". Red = "Page number", green = "Frame page number".
- Figure: "The internal operation of the MMU with 16 4-KB pages." Page table (frame bits | present/absent bit):

| Page | Frame | Present |
|---|---|---|
| 15 | 000 | 0 |
| 14 | 000 | 0 |
| 13 | 000 | 0 |
| 12 | 000 | 0 |
| 11 | 111 | 1 |
| 10 | 000 | 0 |
| 9 | 101 | 1 |
| 8 | 000 | 0 |
| 7 | 000 | 0 |
| 6 | 000 | 0 |
| 5 | 011 | 1 |
| 4 | 100 | 1 |
| 3 | 000 | 1 |
| 2 | 110 | 1 |
| 1 | 001 | 1 |
| 0 | 010 | 1 |

- Callouts: "Virtual page = 2 is used as an index into the page table"; "Present/absent bit"; "12-bit offset copied directly from input to output". Incoming virtual address (8196) = `0010 000000000100`. Outgoing physical address (24580) = `110 000000000100`.
- This is the same mapping as slide 52 (page 2 → frame 6, page 3 → frame 0, and so on).
- Check `[computed]`: 8196 = 2 × 4096 + 4 → frame 6 → 6 × 4096 + 4 = 24580.

## Structure of a page table entry (slide 70)

![slide 70](slides/070.png)
- "**Size**. The size varies from computer to computer, but 32 bits is a common size. The most important field is the Page frame number." (underlined)
- "**Present/absent bit**. If this bit is 1, the entry is valid and can be used. Accessing a page table entry with this bit set to 0 causes a page fault."
- "**Protection bits**. The Protection bits tell what kinds of access are permitted."
  - "1-bit: 0 read/write, 1 read only"
  - "3-bits: 1 bit for each rwx (reading writing executing)"

## Page table entry: remaining bits (slides 71-72; Fig. 3-11)

![slide 71](slides/071.png) ![slide 72](slides/072.png)
- "**Modified bit**. The modified bit keep track of page usage. If the page in it has been modified (i.e., is "**dirty**"), it must be written back to the disk. If it has not been modified (i.e., is "clean"), it can just be abandoned, since the disk copy is still valid."
- "**Referenced bit**. The Referenced bit is set whenever a page is referenced, either for reading or for writing."
- "**Caching disabled**. The Caching disabled bit allows caching to be disabled for the page."
- Figure "A typical page table entry", left to right: (hatched, unused) | Caching disabled | Referenced | Modified | Protection | Present/absent | **Page frame number** (widest field).

## Speeding up paging: the two problems (slide 73)

![slide 73](slides/073.png)
- "Major issues faced:"
  1. "The mapping from virtual address to physical address must be fast."
  2. "If the virtual address space is large, the page table will be large."

## Locality: why a TLB works (slide 74)

![slide 74](slides/074.png)
- "Based on the observation, most programs tend to make a large number of references to a small number of pages. Thus only a small fraction of the page table entries are heavily read; the rest are barely used at all." (underlined)

## TLB definition (slide 75)

![slide 75](slides/075.png)
- "Computers are equipped with a small hardware device for mapping virtual addresses to physical addresses without going through the page table."
- "The device, called a **TLB (Translation Lookaside Buffer)** or sometimes an **associative memory**."
- "It is usually inside the MMU and consists of a small number of entries, eight in this example, but rarely more than 256."

## TLB entry fields (slide 76)

![slide 76](slides/076.png)
- "Each entry contains following information."
  - "Virtual page number."
  - "Modification bit. This bit indicates whether the page is modified or not."
  - "Protection code. read/write/execute permissions"
  - "Validation bit. This bit indicates whether the entry is valid (i.e., in use) or not."

## Sample TLB (slide 77; Fig. 3-12)

![slide 77](slides/077.png)
- "A TLB to speed up paging."

| Valid | Virtual page | Modified | Protection | Page frame |
|---|---|---|---|---|
| 1 | 140 | 1 | RW | 31 |
| 1 | 20 | 0 | R X | 38 |
| 1 | 130 | 1 | RW | 29 |
| 1 | 129 | 1 | RW | 62 |
| 1 | 19 | 0 | R X | 50 |
| 1 | 21 | 0 | R X | 45 |
| 1 | 860 | 1 | RW | 14 |
| 1 | 861 | 1 | RW | 75 |

- Reading of the table `[unverified, Tanenbaum text]`: pages 19-21 are code (R X, never modified), 129-130 are data (RW), and 140 and 860-861 are stack (RW).

## How the TLB is used (slide 78)

![slide 78](slides/078.png)
- Diagram: the virtual address goes into the MMU, which holds a **Page Table** and a **TLB**. The solid blue path goes to the TLB; the dashed red path goes to the page table.
- "Valid match: the page frame is taken directly from the TLB." (blue)
- "When the virtual page number is not in the TLB. The MMU detects the miss and does an ordinary page table lookup." (red)
- Not on this slide `[unverified, Tanenbaum text]`: after a miss, the MMU evicts a TLB entry and puts the new one in its place. The evicted entry's modified bit is copied back to the page table. A protection violation on a TLB hit causes a protection fault.

## Soft miss vs hard miss (slides 79-80)

![slide 79](slides/079.png) ![slide 80](slides/080.png)
- "**Soft miss**: The page referenced is not in the TLB, but is in memory. Updating the TLB is all that's required in this case; no disk or SSD I/O is necessary."
- "**Hard miss**: A hard miss happens when the page is neither in memory nor in the TLB, necessitating a disk or SSD access to load the page into memory."
- Slide 80: "Since TLB entries are limited and crucial for performance, using large pages wherever possible is beneficial."
- "To optimize these tradeoffs, operating systems may use different page sizes in various parts of the system, such as employing large pages for the kernel and smaller pages for user processes." (links to slide 59's x86-64 4 KB/2 MB/1 GB page sizes)

## Software TLB management (slide 81)

![slide 81](slides/081.png)
- "On some RISC machines like SPARC, MIPS, and the now-defunct HP PA, page management is handled by software rather than the MMU."
- "When a TLB miss occurs, these systems generate a TLB fault and rely on the operating system to resolve it. The OS must locate the page, update the TLB by removing an old entry and adding a new one, and then restart the instruction that caused the fault."
- "This process must be efficient, as TLB misses are more common than page faults."

## Page table sizes for large memories (slide 82)

![slide 82](slides/082.png)
- "Example:"
```text
Virtual address : 32 bits
  Page size : 4KB = 2^12
  Number of pages : 2^32/2^12 = 2^20 = 1M page table entries
  Page size : 1M = 2^20
  Number of pages : 2^32/2^20 = 2^12 = 4K page table entries

Virtual address : 64 bits
  Page size : 16M = 2^24
  Number of pages : 2^64/2^24 = 2^40 = 1024G page table entries
```
- Rule `[inferred]`: entries = 2^(address bits) / page size = 2^(address bits − offset bits).
- `[computed]`: 32-bit addresses with 4 KB pages and 4-byte entries need 2^20 × 4 B = **4 MB** of page table per process.

## Two fixes: multilevel and inverted (slide 83)

![slide 83](slides/083.png)
- "TLBs can be used to speed up virtual-to-physical address translation over the original page-table-in-memory scheme."
- "Another problem is how to deal with very large virtual address spaces." (underlined)
- "**Multilevel Page Tables**: Avoid keeping all the page tables in memory all the time. In particular, those that are not needed should not be kept around."
- "**Inverted Page Tables**: Instead of making a very large page table, we can instead use an inverted page table with one entry per page frame. E.g. PowerPC, the UltraSPARC, and the Itanium."

## Inverted page table structure (slide 84)

![slide 84](slides/084.png)
- "Page table entry contains: Process ID (table shared between all processes); Virtual page number"
- "Table indexed by physical page number (indexed by hash on virtual page)"
- "All the virtual pages currently in memory that have the same hash value are chained together"
- "For example, with 64-bit virtual addresses, a 4-KB page size, and 4 GB of RAM, an inverted page table requires only **1,048,576** entries **4GB/4KB = 2^32B/2^12B = 2^20**. The entry keeps track of which (process, virtual page) is located in the page frame."
- Key point `[inferred]`: an inverted table's size depends on **physical** memory (frames), not on the virtual address space.

## Traditional vs inverted figure (slide 85; Fig. 3-14)

![slide 85](slides/085.png)
- "Comparison of a traditional page table with an inverted page table."
- Left: "Traditional page table with an entry for each of the 2^52 pages", rows 0 to 2^52 − 1, "Indexed by virtual page".
- Middle: "1-GB physical memory has 2^18 4-KB page frames", rows 0 to 2^18 − 1.
- Right: "Hash table", rows 0 to 2^18 − 1, "Indexed by hash on virtual page". Each row heads a chain of (Virtual page, Page frame) nodes.
- `[computed]`: 2^52 = 2^64 / 2^12 (64-bit addresses, 4 KB pages). 2^18 = 2^30 / 2^12.

## Frames shared between processes (slide 86)

![slide 86](slides/086.png)
- "In virtual memory systems, it's possible for two processes to use the same physical page frame even if their code is different."
- "This can happen due to shared libraries, memory optimization strategies, or non-executable data sharing. The key is that the virtual address spaces of the processes map to the same physical frames, but the content and usage of these frames can differ."

## Inverted page table lookup example (slide 87)

![slide 87](slides/087.png)
- The virtual address is (P | Offset). The lookup key is (P = 5, PID = B).
- Inverted table, one row per page frame (PF 0-15):

| PF | PID | P | Present/Absent |
|---|---|---|---|
| 0 | | | 0 |
| 1 | | | 0 |
| 2 | A | 3 | 1 |
| 3 | | | 0 |
| 4 | | | 0 |
| 5 | A | 18 | 1 |
| 6 | | | 0 |
| 7 | | | 0 |
| 8 | B | 5 | 1 |
| 9-14 | | | 0 |
| 15 | B | 2 | 1 |

- (P=5, PID=B) matches row PF **8**, so the physical address is (8 | Offset). The orange arrow carries PF 8 to the output.
- `[computed]`: (A, 18) → PF 5. (B, 2) → PF 15. (A, 5) → no row, so it is a page fault.

## Page table vs inverted page table summary (slide 88)

![slide 88](slides/088.png)

| Aspect | Page Table | Inverted Page Table |
|---|---|---|
| Memory Overhead | Higher, as each process has its own page table | Lower, as there is only one global table |
| Lookup Efficiency | Direct mapping, usually faster | Requires searching, which can be slower |
| Isolation | Good isolation between processes | Shared table, requires process ID for lookups |
| Complexity | More complex due to multiple tables | Less complex in terms of table management |
| Scalability | Can become large with many processes | Potentially better for systems with many processes but can be slower with large tables |

## Multilevel page tables (slides 89-90)

![slide 89](slides/089.png) ![slide 90](slides/090.png)
- Slide 89 is a title slide only: "Page Tables for Large Memories / Multilevel Page Tables".
- Slide 90 diagram (single level, the starting point): the virtual address is "Page Index | Offset". The red arrow goes from Page Index to one entry "P | PF" in the "First-level page table". The blue arrow goes from PF to a frame in "Frames in memory", and the offset then selects the byte inside the frame. Other entries point to other frames (faint arrows).

## Two-level lookup diagram (slide 91; Fig. 3-13 style)

![slide 91](slides/091.png)
- The single "Page Index | Offset" address (faded) is re-split into "**PT1 | PT2 | Offset**".
- Red arrow: PT1 indexes the "Top-level page table". Each top-level entry points to one of the "Second-level page tables".
- Green arrow: PT2 indexes inside the chosen second-level table to the entry "P | PF".
- Blue arrow: PF selects the frame in "Frames in memory", and the offset selects the byte.
- Point `[unverified, Tanenbaum text]`: second-level tables for unused regions are never created. Their top-level entries are marked not present, and this is what saves memory.

## Toy example: a 64-byte address space (slide 92)

![slide 92](slides/092.png)
- "Page size = 4 = 2^2"; "The number of pages = 16 = 2^4"; "Total virtual address space = 16x4 = 64 = 2^6"
- Grid: rows = pages 0-15 (red), columns = offsets 0-3 (green). Cells are addresses 0-63 (row 0: 0,1,2,3 … row 15: 60,61,62,63).
- "Single Level Page Table" address = 6 boxes: 4 white (page bits) + 2 blue (offset bits).

## Its single-level page table (slide 93)

![slide 93](slides/093.png)

| P | PF |
|---|---|
| 0 | 3 |
| 1 | 6 |
| 2 | 8 |
| 3 | 9 |
| 4 | 12 |
| 5 | 10 |
| 6-15 | x |

- Only pages 0-5 are mapped, but all 16 entries must exist.

## Two-level, 1-bit top (slides 94-95)

![slide 94](slides/094.png) ![slide 95](slides/095.png)
- The address is split into 1 pink bit (PT1) + 3 white bits (PT2) + 2 blue bits (offset).
- The top-level table has 2 entries (0, 1). Each points to a second-level table of 8 entries:
  - table 0 = pages 0-7: PF 3, 6, 8, 9, 12, 10, x, x
  - table 1 = pages 8-15: all x
- Slide 95 example: the address bits are `1 | 101 | ..`. PT1 = 1 selects table 1 and PT2 = 101 = 5 selects row 5, which is **x** (not mapped). This is page 1101₂ = 13 in the single-level table, also x.
- `[inferred]` Table 1 is entirely x, so it need not exist at all. Only 2 + 8 = 10 entries are needed instead of 16.

## Two-level, 2-bit top (slides 96-97)

![slide 96](slides/096.png) ![slide 97](slides/097.png)
- The address is split into 2 pink bits (PT1) + 2 white bits (PT2) + 2 blue bits (offset).
- The top-level table has 4 entries (0-3). Each points to a second-level table of 4 entries. The colour bands match the single-level rows:
  - table 0 (blue, pages 0-3): PF 3, 6, 8, 9
  - table 1 (grey, pages 4-7): PF 12, 10, x, x
  - table 2 (yellow, pages 8-11): x, x, x, x
  - table 3 (white, pages 12-15): x, x, x, x
- Slide 97 example: the address bits are `11 | 01 | ..`. PT1 = 3 selects table 3 and PT2 = 1 selects row 1, which is **x**. This is page 1101₂ = 13 again.
- `[computed]`: tables 2 and 3 are empty and can be omitted, so 4 + 4 + 4 = 12 entries. A mapped example: address 010110₂ = 22 → PT1 = 01, PT2 = 01 → table 1 row 1 = PF 10 → physical 10 × 4 + 2 = **42**. In single-level terms, page 5 → PF 10, which agrees.

---
End of deck (97 slides).
