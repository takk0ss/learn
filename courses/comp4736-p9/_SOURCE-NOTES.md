# COMP 4736 Part 9 (Deadlocks): facts, figures and worked answers transcribed from the instructor's deck

Source file: `COMP4736FinalPrep/Part_9_Deadlock.pdf` (106 slides; title slide "Deadlocks, Chapter 6"). Kept outside git; the repo is public.
Every page image was viewed: tables, matrices, graphs and figure labels below come from the page images, not a text dump.
Textbook: Tanenbaum & Bos, *Modern Operating Systems*, 4th ed., Chapter 6. Slide footer: "Tanenbaum & Bo, Modern Operating Systems: 4th ed., (c) 2013 Prentice-Hall, Inc."
Final exam (posted Nov 18, 2026) covers this deck: see `courses/comp4736-p6/_SOURCE-NOTES.md` header for the exam format.
Slide numbers are PDF pages; progressive builds are transcribed once. Anything not on a slide is marked `[unverified, ...]` or `[inferred]`.
Slide images: `slides/NNN.png`, rendered from the PDF at 1080 px and linked under each heading. They are gitignored like the PDF, so they exist only on this machine.

## Title and intersection picture (slides 1-2)

![slide 1](slides/001.png) ![slide 2](slides/002.png)
- Slide 1: "Deadlocks / Chapter 6".
- Slide 2: "Can occur in a variety of situations". Two four-way intersections:
  - Left: no stop signs; four lines of cars (yellow from north, purple from east, blue from south, green from west), each front car nosed into the intersection and blocking the next line. Gridlock: nobody can move.
  - Right: the same intersection with four "STOP 4-WAY" signs; cars wait at the line and the middle is clear.

## Deadlock definition (slide 3)

![slide 3](slides/003.png)
- "A set of processes is **deadlocked** if …
  - Each process in the set waiting for an event
  - That event can be caused only by another process"
- "**Deadlock** occurs when all the members of a set of processes are blocked waiting for an event that only other members of the same set can cause. This situation causes all the processes to wait forever."
- "Deadlocks can occur on hardware resources or on software resources."

## Hardware example: scanner and Blu-ray recorder (slide 4)

![slide 4](slides/004.png)
- "Process A requests permission to use the scanner and is granted it.
  Process B is programmed differently and requests the Blu-ray recorder first and is also granted it.
  Now A asks for the Blu-ray recorder, but the request is suspended until B releases it.
  Unfortunately, instead of releasing the Blu-ray recorder, B asks for the scanner.
  At this point both processes are blocked and will remain so forever. This situation is called a deadlock."
- Figure: scanner → Process A (solid black: A holds scanner); Process A ⇢ Blu-ray (dashed: A wants it); Blu-ray → Process B (solid red: B holds it); Process B ⇢ scanner (dashed red: B wants it). A cycle.

## Software example: database records (slide 5)

![slide 5](slides/005.png)
- "If process A locks record R1 and process B locks record R2, and then each process tries to lock the other one's record, we also have a deadlock."
- Figure: a spreadsheet; row 66 boxed as R1, row 73 boxed as R2. Solid red arrow R1 ↔ Process A (holds), dashed red Process A → R2 (wants); solid black R2 ↔ Process B (holds), dashed black Process B → R1 (wants).

## Deck outline (slides 6-7)

![slide 6](slides/006.png) ![slide 7](slides/007.png)
- RESOURCES: Preemptable and Nonpreemptable Resources; Resource Acquisition
- INTRODUCTION TO DEADLOCKS: Conditions for Resource Deadlocks; Deadlock Modeling
- THE OSTRICH ALGORITHM
- DEADLOCK DETECTION AND RECOVERY: Deadlock Detection with One Resource of Each Type; Deadlock Detection with Multiple Resources of Each Type; Recovery from Deadlock (Recovery through Preemption; Recovery through Rollback; Recovery through Killing Processes)
- DEADLOCK AVOIDANCE: Resource Trajectories; Safe and Unsafe States; The Banker's Algorithm for a Single Resource; The Banker's Algorithm for Multiple Resources
- DEADLOCK PREVENTION: Attacking the Mutual-Exclusion Condition; Attacking the Hold-and-Wait Condition; Attacking the No-Preemption Condition; Attacking the Circular Wait Condition
- OTHER ISSUES: Two-Phase Locking; Communication Deadlocks; Livelock; Starvation

## Resources (slide 8)

![slide 8](slides/008.png)
- "A resource is anything that must be acquired, used, and released over the course of time"
- "A resource can be a hardware device (e.g., a Blu-ray drive) or a piece of information (e.g., a record in a database)."
- "For some resources, several identical instances may be available, such as three Blu-ray drives. When several copies of a resource are available, any one of them can be used to satisfy any request for the resource."

## Preemptable vs nonpreemptable (slide 9)

![slide 9](slides/009.png)
- "A **preemptable** resource is one that can be taken away from the process owning it with no ill effects."
- "A **nonpreemptable** resource cannot be taken away from its current owner without potentially causing failure."
- "In general, deadlocks involve nonpreemptable resources (will be considered here)."

## Preemptable example: memory and printer (slide 10)

![slide 10](slides/010.png)
- "1 GB memory / 2 1-GB Processes, each want to print something"
- "Process A requests and gets the printer, then starts to compute the values to print. Before it has finished the computation, it exceeds its time quantum and is swapped out to disk."
- "Process B now runs and tries to acquire the printer."
- **Deadlock situation**: "A has the printer and B has the memory, and neither one can proceed without the resource held by the other."
- **Solution**: "Preempt (take away) the memory from B by swapping it out and swapping A in. Now A can run, do its printing, and then release the printer. No deadlock occurs."
- So memory is preemptable; the printer is the nonpreemptable one `[inferred; the next slide is expected to say so]`.

## Nonpreemptable example: Blu-ray burn (slide 11)

![slide 11](slides/011.png)
- "A process has begun to burn a Blu-ray, suddenly taking the Blu-ray recorder away from it and giving it to another process will result in a garbled Blu-ray."

## Using a resource: request, use, release (slide 12)

![slide 12](slides/012.png)
- "Sequence of events required to use a resource
  1. Request the resource.
  2. Use the resource.
  3. Release the resource."
- "(we will assume that when a process is denied a resource request, it is put to sleep)"

## Resource acquisition with semaphores (slide 13)

![slide 13](slides/013.png)
- "One way of allowing this is to associate a semaphore with each resource."
- "These semaphores are all initialized to 1 (Mutexes can be used equally well)."
- "The three steps listed above are then implemented as a down on the semaphore to acquire the resource, the use of the resource, and finally an up on the resource to release it."
- Box:
```text
down(s)
 if (s == 0){
    sleep
 }
 s--

up(s)
 s++
```

## One resource vs two resources (slide 14; Tanenbaum Fig. 6-1)

![slide 14](slides/014.png)
```c
/* (a) One resource */
typedef int semaphore;
semaphore resource_1;

void process_A(void) {
    down(&resource_1);
    use_resource_1( );
    up(&resource_1);
}

/* (b) Two resources */
typedef int semaphore;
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
- Caption: "(a) One resource. (b) Two resources."

## Deadlock-free vs potential deadlock (slides 15-16; Fig. 6-2)

![slide 15](slides/015.png) ![slide 16](slides/016.png)
```c
/* (a) Deadlock-free code: both processes lock in the same order */
typedef int semaphore;
semaphore resource_1;
semaphore resource_2;

void process_A(void) {
    down(&resource_1);
    down(&resource_2);
    use_both_resources( );
    up(&resource_2);
    up(&resource_1);
}

void process_B(void) {
    down(&resource_1);
    down(&resource_2);
    use_both_resources( );
    up(&resource_2);
    up(&resource_1);
}

/* (b) Code with a potential deadlock: B locks in the opposite order */
semaphore resource_1;
semaphore resource_2;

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
- Caption: "(a) Deadlock-free code. (b) Code with a potential deadlock."
- Slide 16 overlays (a) with a box: "**Deadlock** / Process A acquires resource 1 / Process B acquires resource 2 / Each one will now block when trying to acquire the other one. Neither process will ever run again."
- The deadlock is only *potential*: if A runs both downs before B starts, no deadlock `[inferred; Tanenbaum says the same]`.

## Outline, second part highlighted (slide 17)

![slide 17](slides/017.png)
- Same outline as slide 6, with RESOURCES greyed out and INTRODUCTION TO DEADLOCKS / THE OSTRICH ALGORITHM / DEADLOCK DETECTION AND RECOVERY in red.

## Conditions for resource deadlocks: the model (slide 18)

![slide 18](slides/018.png)
- "All the processes are waiting, none of them will ever cause any event that could wake up any of the other members of the set, and all the processes continue to wait forever."
- "For this model, we assume that processes are single threaded and that no interrupts are possible to wake up a blocked process."

## The four (Coffman) conditions (slide 19)

![slide 19](slides/019.png)
- "Four conditions must hold for there to be a resource deadlock:
  1. **Mutual exclusion**: Each resource is either currently assigned to exactly one process or is available
  2. **Hold and wait**: Processes currently holding resources that were granted earlier can request new resources.
  3. **No preemption**: Resources previously granted cannot be forcibly taken away from a process. They must be explicitly released by the process holding them.
  4. **Circular wait condition**: There must be a circular list of two or more processes, each of which is waiting for a resource held by the next member of the chain."
- All four are necessary; if any one is absent, no resource deadlock is possible `[Tanenbaum 6.2.1; the slide says "must hold"]`.

## Resource-allocation graphs (slide 20)

![slide 20](slides/020.png)
- "Four conditions can be modeled using directed graphs. The graphs have two kinds of nodes:
  1) processes, shown as circles
  2) resources, shown as squares"
- "A directed arc from a resource node to a process node means that the resource has previously been requested by, granted to, and is currently held by that process." Figure: □ → ○
- "A directed arc from a process to a resource means that the process is currently blocked waiting for that resource." Figure: ○ → □
- Memory aid: the arrow points at whoever has (or is owed) it; resource → process = **holds**, process → resource = **wants** `[inferred]`.

## Three resource-allocation graphs (slide 21; Fig. 6-3)

![slide 21](slides/021.png)
- Caption: "Resource allocation graphs. (a) Holding a resource. (b) Requesting a resource. (c) Deadlock."
  - (a) R → A: process A **holds** resource R.
  - (b) B → S: process B **requests** (is blocked on) resource S.
  - (c) D → U → C → T → D: D wants U, U is held by C, C wants T, T is held by D. A cycle = deadlock.

## Three processes, three resources (slide 22; Fig. 6-4 a-c)

![slide 22](slides/022.png)
- "The operating system is free to run any unblocked process at any instant, e.g. runs A until A finished all its work, then runs B to completion, and finally runs C."
- "This ordering does not lead to any deadlocks (because there is no competition for resources) but it also has no parallelism at all."

| A | B | C |
|---|---|---|
| Request R | Request S | Request T |
| Request S | Request T | Request R |
| Release R | Release S | Release T |
| Release S | Release T | Release R |

- Nodes drawn: processes A, B, C (circles); resources R, S, T (squares).

## Round-robin order deadlocks (slide 23; Fig. 6-4 d-j)

![slide 23](slides/023.png)
- Request order (d): "1. A requests R / 2. B requests S / 3. C requests T / 4. A requests S / 5. B requests T / 6. C requests R / deadlock"
- Graphs after each step:
  - (e) R → A
  - (f) + S → B
  - (g) + T → C
  - (h) + A → S (A blocks: S held by B)
  - (i) + B → T (B blocks: T held by C)
  - (j) + C → R (C blocks: R held by A). Cycle A → S → B → T → C → R → A.
- Caption: "An example of how **deadlock** occurs and how it can be avoided."

## Reordering avoids it (slide 24; Fig. 6-4 k-q)

![slide 24](slides/024.png)
- The OS suspends B (never runs it here). Order (k): "1. A requests R / 2. C requests T / 3. A requests S / 4. C requests R / 5. A releases R / 6. A releases S / no deadlock"
  - (l) R → A
  - (m) + T → C
  - (n) + S → A (S is free, granted)
  - (o) + C → R (C blocks: R held by A)
  - (p) A releases R: R → C (C now holds R and T)
  - (q) A releases S: S free. C holds R and T and can finish; then B can run.
- Caption: "An example of how deadlock occurs and how it can be **avoided**."

## Four strategies (slide 25)

![slide 25](slides/025.png)
- "Strategies are used for dealing with deadlocks:
  1. Ignore the problem, maybe it will go away.
  2. Detection and recovery. Let deadlocks occur, detect them, and take action.
  3. Dynamic avoidance by careful resource allocation.
  4. Prevention, by structurally negating one of the four required conditions."
- Mapping to the deck: 1 = ostrich algorithm, 2 = detection and recovery, 3 = avoidance (banker's), 4 = prevention (attack a condition).

## Outline (slides 26, 28)

![slide 26](slides/026.png) ![slide 28](slides/028.png)
- Slide 26 highlights THE OSTRICH ALGORITHM and DEADLOCK DETECTION AND RECOVERY; slide 28 highlights only DEADLOCK DETECTION AND RECOVERY.

## The ostrich algorithm (slide 27)

![slide 27](slides/027.png)
- "**Ostrich algorithm**: Stick your head in the sand and pretend there is no problem."
- "Mathematicians find it unacceptable and say that deadlocks must be prevented at all costs."
- "Engineers ask how often the problem is expected. If deadlocks occur on the average once every five years, just ignore it." (picture: ostrich with head in the sand)

## Detection, one resource of each type: the system (slide 29)

![slide 29](slides/029.png)
- "There is only one resource of each type e.g. one printer, one scanner, one Blu-ray recorder, one plotter, and one tape drive, but no more than one of each class of resource."
- "**Example of a system – is it deadlocked?**
  1. Process A holds R, wants S
  2. Process B holds nothing, wants T
  3. Process C holds nothing, wants S
  4. Process D holds U, wants S and T
  5. Process E holds T, wants V
  6. Process F holds W, wants S
  7. Process G holds V, wants U"

## The graph and its cycle (slide 30; Fig. 6-5)

![slide 30](slides/030.png)
- (a) Edges: R → A, A → S, C → S, F → S, W → F, D → S, D → T, B → T, U → D, T → E, E → V, V → G, G → U.
- (b) The cycle extracted: D → T → E → V → G → U → D.
- Caption: "(a) A resource graph. (b) A cycle extracted from (a)."
- Answer (not on this slide): yes. **D, E and G** are deadlocked. S has no outgoing arc, so S is free and can be given to A, C or F, which then finish. B waits for T, which is held by E, so B is stuck but is not part of the cycle `[Tanenbaum 6.4.1: "processes D, E, and G are all deadlocked. Processes A, C, and F are not deadlocked because S can be allocated to any one of them"]`.

## Cycle-detection algorithm (slide 31)

![slide 31](slides/031.png)
- "**Algorithm to Detect Deadlocks**. For each node, *N* in the graph, perform following five steps with *N* as starting node.
  1. Initialize *L* to empty list, and designate all arcs as unmarked.
  2. Add current node to end of L, check to see if node now appears in L two times. If so, graph contains a cycle (listed in L) and algorithm terminates
  3. From given node, see if there are any unmarked outgoing arcs. If so, go to step 4; if not, go to step 5.
  4. Pick unmarked outgoing arc at random, mark it. Then follow to new current node and go to step 2.
  5. If this is initial node, graph does not contain cycles, algorithm terminates. Otherwise, dead end. Remove it and go back to the previous node."
- This is a depth-first search that reports the first node seen twice on the current path.

## Worked trace on the slide 30 graph (slides 32-40, one build per slide)

![slide 32](slides/032.png) ![slide 33](slides/033.png) ![slide 34](slides/034.png) ![slide 35](slides/035.png) ![slide 36](slides/036.png) ![slide 37](slides/037.png) ![slide 38](slides/038.png) ![slide 39](slides/039.png) ![slide 40](slides/040.png)
Graph (from slide 30): R → A, A → S, C → S, F → S, W → F, D → S, D → T, B → T, U → D, T → E, E → V, V → G, G → U.

Start at R (slides 32-35):
```text
L=[]
-> R : L=[R]
-> A : L=[R, A]
-> S : L=[R, A, S]
L=[R, A]            S has no outgoing arcs, so it is a dead end.
A <- : L=[R, A]     Forcing us to backtrack to A. Since A has no unmarked
R <- : L=[R, A]     outgoing arcs, we backtrack to R, completing our inspection of R.
```
- The last line reads `L=[R, A]` on the slide; by step 5 it should have shrunk to `[R]` and then `[]` `[inferred: slide typo]`.

Start at A (slide 36):
```text
L=[]
-> A : L=[A]
-> S : L=[A, S]
L=[A]
A <- : L=[A]        S has no outgoing arcs, so it is a dead end. we backtrack to A,
                    completing our inspection of A.
```
- Tanenbaum then restarts at B; C, D… are skipped on the slides because starting at B finds the cycle `[inferred]`.

Start at B (slides 37-40):
```text
L=[]
-> B : L=[B]
-> T : L=[B, T]
-> E : L=[B, T, E]
-> V : L=[B, T, E, V]
-> G : L=[B, T, E, V, G]
-> U : L=[B, T, E, V, G, U]
-> D : L=[B, T, E, V, G, U, D]
-> S : L=[B, T, E, V, G, U, D, S]     (D picked arc D→S first; S is a dead end)
L=[B, T, E, V, G, U, D]               (back to D)
-> D : L=[B, T, E, V, G, U, D]
-> T : L=[B, T, E, V, G, U, D, T]     T now appears twice (both T's in red)
```
- Slide 39 has a typo `-> D : =[B, …]` (missing `L`); slide 40 corrects it.
- T appears twice, so the graph contains a cycle: T → E → V → G → U → D → T (the part of L from the first T on).

## Cycle found (slide 41)

![slide 41](slides/041.png)
- Same trace as slide 40. The final line is colour-coded: `-> T : L=[B, T, E, V, G, U, D, T]` with both T's red and E, V, G, U, D green. In the graph, D, T, E, V, G, U are filled green: those nodes are the cycle (the deadlocked processes are the circles D, E, G).

## Multiple resources of each type: A and E (slide 42)

![slide 42](slides/042.png)
- "When multiple copies of some of the resources exist, a different approach is needed to detect deadlocks. A matrix-based algorithm is used to detect deadlock among n processes, P1 through Pn."
- "**A**: the available resource vector (A1, A2, . . .) with Ai giving the number of instances of resource i that are currently available (unassigned). E.g. If both of our two tape drives are assigned, A1 will be 0."
- "**E**: the existing resource vector. (E1, E2, . . .) E1 resources of class 1, E2 resources of class 2, . . . e.g. if class 1 is tape drives, then E1 = 2 means the system has two tape drives."

## C, R and the conservation rule (slide 43)

![slide 43](slides/043.png)
- "**C** : the current allocation matrix. Cij is the number of instances of resource j that are held by process i."
- "**R** : the request matrix. Rij is the number of instances of resource j that Pi wants."
- "In this model when a process asks for resources, it asks for them all at once (the request matrix, R)."
- "Every resource is either allocated or is available:"

$$\sum_{i=1}^{n} C_{ij} + A_j = E_j$$

## The four data structures (slide 44; Fig. 6-6)

![slide 44](slides/044.png)
- "Resources in existence (E1, E2, E3, …, Em)"; "Resources available (A1, A2, A3, …, Am)"
- "Current allocation matrix" C (n rows × m columns), callout "Row n is current allocation to process n".
- "Request matrix" R (n × m), callout "Row 2 is what process 2 needs".
- Caption: "The four data structures needed by the deadlock detection algorithm."
- Rows are processes, columns are resource classes.

## Detection algorithm (slide 45)

![slide 45](slides/045.png)
- "Deadlock detection algorithm:
  1. Look for unmarked process, Pi, for which the i-th row of R is less than or equal to A.
  2. If such a process is found, add the i-th row of C to A, mark the process, go back to step 1.
  3. If no such process exists, algorithm terminates."
- "Row ≤ A" means every entry: R[i][j] ≤ A[j] for all j. Any process left unmarked at the end is deadlocked `[Tanenbaum 6.4.2]`.

## Worked example setup (slides 46-47; Fig. 6-7)

![slide 46](slides/046.png) ![slide 47](slides/047.png)
- "Three processes and four resource classes (tape drives, plotters, scanners, and Blu-ray drives)"
- "Process 1: one scanner / Process 2: two tape drives and a Blu-ray drive. / Process 3: a plotter and two scanners."
- "Each process needs additional resources, as shown by the R matrix."

| | Tape drives | Plotters | Scanners | Blu-rays |
|---|---|---|---|---|
| **E** | 4 | 2 | 3 | 1 |
| **A** | 2 | 1 | 0 | 0 |

| C (held) | Tape | Plot | Scan | Blu |
|---|---|---|---|---|
| P1 | 0 | 0 | 1 | 0 |
| P2 | 2 | 0 | 0 | 1 |
| P3 | 0 | 1 | 2 | 0 |

| R (wants) | Tape | Plot | Scan | Blu |
|---|---|---|---|---|
| P1 | 2 | 0 | 0 | 1 |
| P2 | 1 | 0 | 1 | 0 |
| P3 | 2 | 1 | 0 | 0 |

- Caption: "An example for the deadlock detection algorithm."

## Checking the conservation rule (slide 48)

![slide 48](slides/048.png)
```text
Resource 1 (Tape drive): C11 + C21 + C31 + A1 = E1
                          0  +  2  +  0  + 2 = 4
Resource 3 (Scanners)  : C13 + C23 + C33 + A3 = E3
                          1  +  0  +  2  + 0 = 3
Resource 2 (?)         : ? + ? + ? + ? = ?
Resource 4 (?)         : ? + ? + ? + ? = ?
```
- The slide leaves resources 2 and 4 as an exercise. Filled in from the tables: plotters C12 + C22 + C32 + A2 = 0 + 0 + 1 + 1 = 2 = E2; Blu-rays C14 + C24 + C34 + A4 = 0 + 1 + 0 + 0 = 1 = E4 `[computed]`.

## Trace, step 1: P1 cannot run (slide 49)

![slide 49](slides/049.png)
- P1's R row (2, 0, 0, 1) is boxed with a red ✗. Green arrows compare tape drives 2 ≤ A1 = 2 (ok) and Blu-rays 1 vs A4 = 0 (fails). P1 must wait.

## Trace, step 2: P2 cannot run (slide 50)

![slide 50](slides/050.png)
- P2's R row (1, 0, 1, 0) is boxed with a red ✗. Green arrow: scanners 1 vs A3 = 0 (fails). P2 must wait.

## Trace, step 3: P3 runs (slides 51-53)

![slide 51](slides/051.png) ![slide 52](slides/052.png) ![slide 53](slides/053.png)
- Slide 51: P3's R row (2, 1, 0, 0) boxed with a green ✓; arrows compare tape 2 ≤ 2 and plotters 1 ≤ 1. P3 can run.
- Slide 52: P3's C row struck through; overlay:

$$A_{new} = C_{p_3} + A_{old} = [0\ 1\ 2\ 0] + [2\ 1\ 0\ 0] = [2\ 2\ 2\ 0]$$

- Slide 53: A = (2, 2, 2, 0); P3's C row is now (0, 0, 0, 0) and its R row shows (0, 0, 0, 0); P3 ticked in both matrices.

## Trace, step 4: P1 still blocked, P2 runs (slides 54-56)

![slide 54](slides/054.png) ![slide 55](slides/055.png) ![slide 56](slides/056.png)
- Slide 54: with A = (2, 2, 2, 0), P1's row (2, 0, 0, 1) still fails on Blu-rays (1 > 0): red ✗. (R for P3 is back to 2, 1, 0, 0 on this build.)
- Slide 55: P2's row (1, 0, 1, 0) boxed with a green ✓: tape 1 ≤ 2, scanners 1 ≤ 2.
- Slide 56: P2's C row struck through; overlay:

$$A_{new} = C_{p_2} + A_{old} = [2\ 0\ 0\ 1] + [2\ 2\ 2\ 0] = [4\ 2\ 2\ 1]$$

## Trace, step 5: P1 runs (slides 57-58)

![slide 57](slides/057.png) ![slide 58](slides/058.png)
- Slide 57: A = (4, 2, 2, 1); C rows for P2 and P3 are all zeros. P1's row (2, 0, 0, 1) ticked: tape 2 ≤ 4, Blu-rays 1 ≤ 1.
- Slide 58: P1's C row struck through; overlay:

$$A_{new} = C_{p_1} + A_{old} = [0\ 0\ 1\ 0] + [4\ 2\ 2\ 0] = [4\ 2\ 3\ 1]$$

- The overlay writes A_old as [4 2 2 0], but A was [4 2 2 1] on slide 57; the result [4 2 3 1] is right only with the correct A_old = [4 2 2 1] `[slide typo, flagged]`.

## Result: no deadlock (slide 59)

![slide 59](slides/059.png)
- A = (4, 2, 3, 1) = E; all C rows are zero; P1, P2, P3 all ticked. Big red "**No deadlock**".
- Order found: P3, P2, P1.

## Variant: "Deadlock ?" (slide 60)

![slide 60](slides/060.png)
- Same E = (4, 2, 3, 1), A = (2, 1, 0, 0) and C as before. R changes in one cell: **P3 now also wants a Blu-ray**.

| R (wants) | Tape | Plot | Scan | Blu |
|---|---|---|---|---|
| P1 | 2 | 0 | 0 | 1 |
| P2 | 1 | 0 | 1 | 0 |
| P3 | 2 | 1 | 0 | **1** |

- Red label "Deadlock ?".
- Worked answer `[computed]`: A = (2, 1, 0, 0). P1 needs 1 Blu-ray (0 free), P2 needs 1 scanner (0 free), P3 needs 1 Blu-ray (0 free). No row fits, nothing is marked: **all three processes are deadlocked**. (Tanenbaum makes the same point: if P3 needs a Blu-ray too, the entire system deadlocks.)
- The deck gives no answer slide for "Deadlock ?"; the next slide moves on to recovery.

## Recovery from deadlock: three methods (slide 61)

![slide 61](slides/061.png)
- "Suppose that our deadlock detection algorithm has succeeded and detected a deadlock. What next? Some way is needed to recover and get the system going again."
- "Possible Methods of recovery:
  1. Preemption
  2. Rollback (simply means abort the process and restart it)
  3. Killing processes"

## Preemption and rollback (slide 62)

![slide 62](slides/062.png)
- **Preemption**
  - "Take a resource from some other process. In some cases it may be possible to temporarily take a resource away from its current owner and give it to another process."
  - "Depends on nature of the resource."
- **Recovery through Rollback**
  - "Checkpoint a process periodically. Checkpointing a process means that its state (e.g. the memory image and the resource state) is written to a file so that it can be restarted later. New checkpoints should not overwrite old ones but should be written to new files."
  - "Recovery. To do the recovery, a process that owns a needed resource is rolled back to a point in time before it acquired that resource by starting at one of its earlier checkpoints."

## Killing processes: choosing the victim (slide 63)

![slide 63](slides/063.png)
- "The crudest but simplest way to break a deadlock is to kill one or more processes (e.g., a process in the cycle)."
- "With a little luck, the other processes will be able to continue. If this does not help, it can be repeated until the cycle is broken."
- "Alternatively, a process not in the cycle can be chosen as the victim in order to release its resources. The process to be killed is carefully chosen because it is holding resources that some process in the cycle needs."
- "A third process (B) may hold another identical **T** and another identical **U** and be happily running. Killing the third process will release these resources and break the deadlock involving the first two (D and C)."
- Figure: the D → U → C → T → D cycle, and below it T → B ← U (B holds a second T and a second U).

## Killing processes: which is safe to rerun (slide 64)

![slide 64](slides/064.png)
- "It is best to kill a process that can be rerun from the beginning with no ill effects."
- "For example, a compilation can always be rerun because all it does is read a source file and produce an object file. If it is killed partway through, the first run has no influence on the second run."
- "On the other hand, a process that updates a database cannot always be run a second time safely."

## Outline: avoidance, prevention, other issues (slide 65)

![slide 65](slides/065.png)
- Same list as slide 7.

## Resource trajectories (slide 66; Fig. 6-8)

![slide 66](slides/066.png)
- "**Process A** requests a printer at I1; at I2 it needs a plotter. The printer and plotter are released at I3 and I4."
- "**The horizontal axis**: the number of instructions executed by **process A**."
- "**Process B** needs the plotter from I5 to I7 and the printer from I6 to I8."
- "**The vertical axis**: the number of instructions executed by **process B**."
- Figure: axes A (horizontal: p, q, I1, I2, I3, I4) and B (vertical: I5, I6, I7, I8). A's printer span I1-I3, plotter span I2-I4. B's plotter span I5-I7, printer span I6-I8. Point "u (Both processes finished)" top right. Dashed path p → q → r → s → t. Shaded (hatched) regions where both would hold the same device.
- Caption: "Two process resource trajectories."

## Reading the trajectory (slide 67, "Resource Trajectories (Single processor)")

![slide 67](slides/067.png)
- "State at p: neither process having executed any instructions."
- "p → q : process A is selected by scheduler and has executed some number of instructions." (horizontal step, labelled A)
- "q → r : process B is selected by scheduler and has executed some number of instructions." (vertical, labelled B)
- "r → s : process A requests and is granted the printer." (horizontal, A; s is just past I1)
- "s → t : When process B reaches point t, it requests the plotter." (vertical, B; t is at I5)
- On one CPU the path only moves horizontally (A runs) or vertically (B runs), never diagonally `[Tanenbaum 6.5.1]`.

## Forbidden regions and the unsafe box (slides 68-70)

![slide 68](slides/068.png) ![slide 69](slides/069.png) ![slide 70](slides/070.png)
- Slide 68: red dashed box (I1-I3 × I6-I8): "Both processes have the printer. The mutual exclusion rule makes it impossible to enter this region". Green dashed box (I2-I4 × I5-I7): "Both processes have the plotter. The mutual exclusion rule makes it impossible to enter this region".
- Slide 69 callout: "A is requesting the plotter and B is requesting the printer, and both are already assigned. The entire box is unsafe and must not be entered"
- Slide 70 callout: "If the system ever enters the box bounded by **I1** and **I2** on the sides and **I5** and **I6** top and bottom, it will eventually deadlock when it gets to the intersection of **I2** and **I6**."
- So at t the OS must not grant B the plotter; B should be suspended until A has used and released both devices (past I4) `[Tanenbaum 6.5.1]`.

## The safe path from t (slide 71)

![slide 71](slides/071.png)
- Red dotted path from t: right along I5 to past I4, then straight up to u.
- "At point **t** the only safe thing to do is run process A until it gets to I4. Beyond that, any trajectory to **u** will do."

## Safe and unsafe states: definitions (slide 72)

![slide 72](slides/072.png)
- "**State**: E, A, C, and R matrices."
- "**Safe state**: There is some scheduling order in which every process can run to completion even if all of them suddenly request their maximum number of resources immediately."
- "When a process requests a resource the system must decide if resource should be granted."
- "A safe state the system can guarantee that all processes will finish. From an unsafe state, no such guarantee can be given."
- An unsafe state is not yet a deadlock; it only means no guarantee `[Tanenbaum 6.5.2]`.

## Example: is (a) safe? (slides 73-75; Fig. 6-9)

![slide 73](slides/073.png) ![slide 74](slides/074.png) ![slide 75](slides/075.png)
- "A total of 10 instances of the resource exist, is (a) safe ?"

| State | A has/max | B has/max | C has/max | Free |
|---|---|---|---|---|
| (a) | 3 / 9 | 2 / 4 | 2 / 7 | 3 |
| (b) | 3 / 9 | 4 / 4 | 2 / 7 | 1 |
| (c) | 3 / 9 | 0 / – | 2 / 7 | 5 |
| (d) | 3 / 9 | 0 / – | 7 / 7 | 0 |
| (e) | 3 / 9 | 0 / – | 0 / – | 7 |

- Slide 74 works (a): "Available resources(Free): 3 = 10 -(3+2+2)". Remaining requests (Max − Has), boxed "Requests": A 9 − 3 = **6**, B 4 − 2 = **2**, C 7 − 2 = **5**.
- Slide 75 ticks the order: (a) only B fits (2 ≤ 3) → (b) B gets 2, Free 1 → (c) B finishes and returns 4, Free 5; C fits (5 ≤ 5) → (d) C gets 5, Free 0 → (e) C finishes, Free 7; A fits (6 ≤ 7). Caption: "Demonstration that the state in (a) is safe." Safe sequence B, C, A.

## Example: is (b) safe after A gets one more? (slides 76-78; Fig. 6-10)

![slide 76](slides/076.png) ![slide 77](slides/077.png) ![slide 78](slides/078.png)
- "A requests and gets another resource". Figure: (a) A 3/9, B 2/4, C 2/7, Free 3 → (b) A **4**/9, B 2/4, C 2/7, Free 2 → (c) B 4/4, Free 0 → (d) B done, Free 4.
- Slide 77: "Available resources = 10 –(4 + 2 + 2) = 2". Requests: A 9 − 4 = 5, B 4 − 2 = 2 (ticked), C 7 − 2 = 5.
- Slide 78: after B runs and finishes, "Available resources = 10 –(4 + 2) = 4". A needs 5 (✗), C needs 5 (✗).
- "Demonstration that the state in (b) is not safe. A's request should not have been granted."

## Banker's algorithm, single resource (slide 79)

![slide 79](slides/079.png)
- "Customers : processes / Units : resources / Banker : the operating system"
- "The banker's algorithm considers each request as it occurs, seeing whether granting it leads to a safe state. If it does, the request is granted; otherwise, it is postponed until later."

## Banker's example (slide 80; Fig. 6-11)

![slide 80](slides/080.png)
- "Example : Total resources = 10"

| | (a) has/max | (b) has/max | (c) has/max |
|---|---|---|---|
| A | 0 / 6 | 1 / 6 | 1 / 6 |
| B | 0 / 5 | 1 / 5 | 2 / 5 |
| C | 0 / 4 | 2 / 4 | 2 / 4 |
| D | 0 / 7 | 4 / 7 | 4 / 7 |
| Free | 10 | 2 | 1 |
| Verdict | **Safe** | **Safe** | **Unsafe** |

- Why `[computed]`: (b) Free 2; C needs 2 → finishes, Free 4; B needs 4 → Free 5; A needs 5 → Free 6; D needs 3. Safe. (c) Free 1; needs are A 5, B 3, C 2, D 3: none fit. Unsafe (B's extra unit should not have been granted).

## Banker's part (b) worked: safe (slides 81-82)

![slide 81](slides/081.png) ![slide 82](slides/082.png)
- "Total resources = 10 (part b)". Each table shows Max − Has beside each row, with ✓ for the row that fits and ✗ for rows that do not.

| Step | A | B | C | D | Free | Runs |
|---|---|---|---|---|---|---|
| start | 1/6 (needs 5) ✗ | 1/5 (4) ✗ | 2/4 (2) ✓ | 4/7 (3) ✗ | 2 | C |
| C gets 2 | 1/6 | 1/5 | 4/4 (0) | 4/7 | 0 | |
| C done | 1/6 ✗ | 1/5 (4) ✓ | — | 4/7 ✗ | 4 | B |
| B gets 4 | 1/6 | 5/5 (0) | — | 4/7 | 0 | |
| B done | 1/6 (5) ✓ | — | — | 4/7 ✗ | 5 | A |
| A gets 5 | 6/6 (0) | — | — | 4/7 | 0 | |
| A done | — | — | — | 4/7 (3) ✓ | 6 | D |
| D gets 3 | — | — | — | 7/7 (7−7=0) | 3 | |
| D done | — | — | — | — | 10 | |

- Big blue "**Safe**". Order C, B, A, D.

## Banker's part (c): one more unit to B is unsafe (slide 83)

![slide 83](slides/083.png)
- "Total resources = 10 (part c)". From (b) (Free 2; needs A 6−1=5, B 5−1=4 ✓, C 4−2=2, D 7−4=3), "B requests and gets another resource" → B 2/5, Free 1.
- Now needs are A 6−1=5, B 5−2=3, C 4−2=2, D 7−4=3, all ✗ against Free 1. Big blue "**Unsafe**".
- On the slide's left table B is ticked and C crossed, although C (needs 2 ≤ 2) is the one that would fit; the tick marks which process is asking, not which can finish `[inferred]`.

## Banker's algorithm, multiple resources (slide 84)

![slide 84](slides/084.png)
1. "Look for a row, R, whose unmet resource needs are all smaller than or equal to A. If no such row exists, system will eventually deadlock."
2. "Assume the process of row chosen requests all resources needed and finishes. Mark that process as terminated, add its resources to the A vector."
3. "Repeat steps 1 and 2 until either all processes are marked terminated (safe state) or no process is left whose resource needs can be met (deadlock)"
- Same mechanics as the detection algorithm (slide 45). The difference: detection uses current requests to find a deadlock that exists; the banker's uses remaining maximum needs to decide whether to grant a request before it happens `[inferred]`.

## Banker's multiple-resource example (slide 85; Fig. 6-12)

![slide 85](slides/085.png)
- "**C**: the current allocation matrix / **R**: the request matrix / **E**: the existing resources / **P**: the possessed resources / **A**: the available resources". **E = P + A**.
- Columns: Tape drives, Plotters, Printers, CD ROMs.

| C: Resources assigned | Tape | Plot | Print | CD |
|---|---|---|---|---|
| A | 3 | 0 | 1 | 1 |
| B | 0 | 1 | 0 | 0 |
| C | 1 | 1 | 1 | 0 |
| D | 1 | 1 | 0 | 1 |
| E | 0 | 0 | 0 | 0 |

| R: Resources still needed | Tape | Plot | Print | CD |
|---|---|---|---|---|
| A | 1 | 1 | 0 | 0 |
| B | 0 | 1 | 1 | 2 |
| C | 3 | 1 | 0 | 0 |
| D | 0 | 0 | 1 | 0 |
| E | 2 | 1 | 1 | 0 |

- E = (6342), P = (5322), A = (1020). Check: P is the column sums of C (3+0+1+1+0 = 5, 0+1+1+1+0 = 3, 1+0+1+0+0 = 2, 1+0+0+1+0 = 2), and 5322 + 1020 = 6342.

## Which row fits A = [1 0 2 0]? (slides 86-87)

![slide 86](slides/086.png) ![slide 87](slides/087.png)
- A row (1 1 0 0): plotters 1 > 0 → ✗
- B row (0 1 1 2): plotters 1 > 0 and CD 2 > 0 → ✗
- C row (3 1 0 0): tape 3 > 1 and plotters 1 > 0 → ✗
- D row (0 0 1 0): all ≤ A → ✓
- E row (2 1 1 0): tape 2 > 1 and plotters 1 > 0 → ✗
- Slide 87 banner: "process D can finish, and then processes A or E, followed by the rest"
- Continuing `[computed]`: D finishes, A = 1020 + 1101 = 2121. Then A (1100) fits → A = 2121 + 3011 = 5132. Then B, C, E all fit in some order → state is safe. (E would also fit at 2121: 2110 ≤ 2121.)

## Outline: prevention and other issues (slide 88)

![slide 88](slides/088.png)
- DEADLOCK AVOIDANCE greyed; DEADLOCK PREVENTION and OTHER ISSUES highlighted.

## Prevention: attack mutual exclusion (slide 89)

![slide 89](slides/089.png)
- Boxed condition: "Mutual exclusion: Each resource is either currently assigned to exactly one process or is available"
- "If no resource were ever assigned exclusively to a single process, we would never have deadlocks, e.g., Data -> read only data"
- "Allowing two processes to write on the printer at the same time will lead to chaos."
- "Solution: By spooling printer output, several processes can generate output at the same time."

## Prevention: attack hold and wait (slide 90)

![slide 90](slides/090.png)
- Boxed condition: "Hold and wait: Processes currently holding resources that were granted earlier can request new resources"
- "Require processes to request all their resources before starting execution. If everything is available, the process will be allocated whatever it needs and can run to completion."
- "If one or more resources are busy, nothing will be allocated and the process will just wait."
- **Problems**:
  - "Many processes do not know how many resources they will need until they have started running."
  - "Resources will not be used optimally (ties up resources that other processes could be using)"

## Hold and wait, second approach (slide 91)

![slide 91](slides/091.png)
- "A slightly different way to break the hold-and-wait condition is to require a process requesting a resource to first temporarily release all the resources it currently holds."
- "Then it tries to get everything it needs all at once."

## Prevention: attack no preemption (slide 92)

![slide 92](slides/092.png)
- Boxed condition: "No preemption: Resources previously granted cannot be forcibly taken away from a process. They must be explicitly released by the process holding them."
- "This is not a very attractive option e.g., consider a process that is using a printer:
  - Let process go halfway through its job.
  - Then forcibly take away printer.
  - Results can be unpredictable."

## Prevention: attack circular wait (slide 93)

![slide 93](slides/093.png)
- Boxed condition: "Circular wait condition: There must be a circular list of two or more processes, each of which is waiting for a resource held by the next member of the chain."
- "A process is entitled only to a single resource at any moment. If it needs a second one, it must release the first one."
  - "**Problem**: for a process that needs to copy a huge file from a tape to a printer, this restriction is unacceptable."
- "Global numbering of all the resources. Processes can request resources whenever they want to, but all requests must be made in numerical order."
- "The resulting resource graph is cycle-free."

## Numbered resources example (slide 94; Fig. 6-13)

![slide 94](slides/094.png)
- "1. Imagesetter / 2. Printer / 3. Plotter / 4. Tape drive / 5. CD-ROM drive"
- "A process may request first a printer(2) and then a tape drive(4), but it may not request first a plotter(4) and then a printer(2)."
  - The plotter is number **3** in the list; "plotter(4)" is a slide typo. The rule holds either way: 3 → 2 goes down, so it is forbidden.
- Black box: "**Deadlock**: A requests resource j and B requests resource i". Graph: I → A (A holds i), J → B (B holds j).
- "Either way, deadlock is impossible
  - (i<j): A process (**B**) holding resource j cannot ask for resource i
  - (i>j): A process (**A**) holding resource i cannot ask for resource j"

## Prevention summary (slide 95; Fig. 6-14)

![slide 95](slides/095.png)
- "Assure that at least one of conditions is never satisfied: Mutual exclusion, Hold and wait, No Preemption, Circular wait"

| Condition | Approach |
|---|---|
| Mutual exclusion | Spool everything |
| Hold and wait | Request all resources initially |
| No preemption | Take resources away |
| Circular wait | Order resources numerically |

## Outline: other issues (slide 96)

![slide 96](slides/096.png)
- OTHER ISSUES highlighted. **"Two-Phase Locking" and "Communication Deadlocks" are struck through**: the instructor skipped them. Only Livelock and Starvation are covered.

## Livelock (slide 97)

![slide 97](slides/097.png)
- "Two people trying to pass each other on the street when both of them politely step aside, and yet no progress is possible, because they keep stepping the same way at the same time."
- "Livelock is similar to deadlock in that it can stop all forward progress, but it is technically different since it involves processes that are not actually blocked."

## Livelock picture (slide 98)

![slide 98](slides/098.png)
- "The threads may look to be active and making progress,"
- "The overall system is not making meaningful progress towards a desired outcome."
- Figure: two intersections (no stop signs); arrow from the right one (cars spread out, approaching) to the left one (four cars nosed together in the middle).

## Polite processes (slide 99; Fig. 6-16)

![slide 99](slides/099.png)
- "*try_lock*: the calling process tests a mutex and either grabs it or returns failure. In other words, it never blocks."
- "*acquire_lock*: also tries to grab the lock, but blocks if the lock is not available."
- "Now imagine a pair of processes running in parallel (perhaps on different cores) that use two resources."
```c
void process_A(void) {
    acquire_lock(&resource_1);
    while (try_lock(&resource_2) == FAIL) {
        release_lock(&resource_1);
        wait_fixed_time();
        acquire_lock(&resource_1);
    }
    use_both_resources( );
    release_lock(&resource_2);
    release_lock(&resource_1);
}

void process_A(void) {          /* second process; the figure names it process_A too */
    acquire_lock(&resource_2);
    while (try_lock(&resource_1) == FAIL) {
        release_lock(&resource_2);
        wait_fixed_time();
        acquire_lock(&resource_2);
    }
    use_both_resources( );
    release_lock(&resource_1);
    release_lock(&resource_2);
}
```
- Caption: "Polite processes that may cause livelock"

## Livelock in lock-step (slides 100-102)

![slide 100](slides/100.png) ![slide 101](slides/101.png) ![slide 102](slides/102.png)
- Two CPUs. The two functions side by side with steps 1-5 boxed across both:
  1. each acquires its first lock (red arrow: each one's first lock is the other's second)
  2. each `try_lock` on the other's resource fails
  3. each releases its own lock
  4. each `wait_fixed_time()` (same fixed time)
  5. each re-acquires its own lock, and the loop repeats forever.
- Neither process is blocked, yet neither progresses. A random wait would usually break the symmetry `[inferred]`.
- Slide 101: same figure; the red arrow now runs from the right process's step 1 (`acquire_lock(&resource_2)`) to the left process's step 2 (`try_lock(&resource_2)`). Each one's try_lock fails because the other already holds that lock.
- Slide 102: circular "repeat" arrows drawn over steps 3-4 in both columns: the loop goes on forever.

## Starvation (slide 103)

![slide 103](slides/103.png)
- "In a dynamic system, requests for resources happen all the time. Some policy is needed to make a decision about who gets which resource when. This policy, although seemingly reasonable, may lead to some processes never getting service even though they are not deadlocked, e.g.
  1) priority scheduling in interactive systems.
  2) SSF (Shortest Seek First in disk arm scheduling algorithms)."
- "Starvation can be avoided by using a first-come, first-served resource allocation policy."

## Starvation picture (slide 104)

![slide 104](slides/104.png)
- "If green cars yield the right of way to yellow cars, green cars cannot make any progress unless all yellow cars have passed." Figure: a stream of yellow cars going north and south; two green cars waiting east and west.

## SSF example setup (slide 105)

![slide 105](slides/105.png)
- "A request comes in to read a block on cylinder 11. While the seek to cylinder 11 is in progress, new requests come in for cylinders 1, 36, 16, 34, 9, and 12, in that order."

## SSF worked (slide 106, "Disk Arm Scheduling Algorithms SSF"; Fig. 5-25)

![slide 106](slides/106.png)
- "11, 1, 36, 16, 34, 9, and 12 ⇒ **11, 12, 9, 16, 1, 34, and 36**"
- Figure: cylinders 0-39, X at 1, 9, 11 (initial position), 12, 16, 34, 36 ("Pending requests"); time runs downward, "Sequence of seeks" zig-zags 11 → 12 → 9 → 16 → 1 → 34 → 36.
- At each stop, the closest remaining cylinder wins (winner in red on the slide):
```text
11 : (|11-12|=1) (|11-9|=2) (|11-16|=5) (|11-1|=10) (|11-34|=23) (|11-36|=25)
12 : (|12-9|=3) (|12-16|=4) (|12-1|=11) (|12-34|=22) (|12-36|=24)
9  : (|9-16|=7) (|9-1|=8) (|9-34|=25) (|9-36|=27)
16 : (|16-1|=15) (|16-34|=18) (|16-36|=20)
1  : (|1-34|=33) (|1-36|=35)
34 : (|36-34|=2)
36
```
- Total arm movement `[computed]`: 1 + 3 + 7 + 15 + 33 + 2 = **61 cylinders**.
- Starvation link: if new requests keep arriving near the arm (say around 10-16), far requests like 1, 34, 36 may never be served `[inferred; Tanenbaum 5.4.3]`.
- End of deck (106 slides).
