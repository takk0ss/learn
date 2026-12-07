---
title: What the final looks like and where its marks come from
minutes: 8
---

The final is closed book, so anything you cannot produce from memory in the gym does not count. This lesson sets out the instructor's details post, the shape of the previous final, and the order to work in on the day.

## The details post: two parts, four decks, closed book

| Item | The details post |
|---|---|
| When | Monday Dec 7 2026, 3:30–5:30 pm, in the gym |
| Format | *Two parts, Part 1 (T/F, MCQ . . . ) + Part 2 (written).* |
| Topics | `Part_6_7_IPC_1`, `Part_8_IPC_2`, `Part_9_Deadlock`, `Part_10_Memory` |
| Makeup | *Makeup Exams: Not available.* |
| Policy | *Closed book (no cellphone, cheat sheet, and lecture notes or books ).* |
| Laptop | Both parts on your own laptop in *Respondus LockDown Browser*. Close all other apps; keep one browser tab. |
| Power | *The final exam will take place in the gym, where power outlets will not be available.* Charge fully. |
| Bring | *Bring a calculator and blank paper.* *Bring your student ID card.* |

## The previous final: 40 questions in Part 1, 8 written

The previous final's screenshots show Part 1 as "Page N of 40" and Part 2 as "Page N of 8". One Part 1 question (34) is missing from the screenshots, so 39 survive. By deck:

| Deck | Part 1 | Part 2 |
|---|---|---|
| Part 10, Memory | 16 | 3 (hole selection, a page table, a two-level table) |
| Part 9, Deadlocks | 10 | 2 (a resource trajectory, a graph to matrices) |
| Parts 6-7, IPC 1 (synchronization) | 7 | 2 (condition variables, semaphores) |
| Part 8, IPC 2 (pipes, signals) | 6 | 1 (the three ways to handle a signal) |

Memory carries the most marks in both parts, and its written questions are calculations with one right number. The instructor's practice final is all memory and deadlock calculations: eight questions, worked in [the practice final](#/comp4736-final/practice-final).

Part 2 entry boxes ask for decimal answers ("e.g. 12345 or PF") and show a Dec/Hex/Bin table under the address questions, so a hex-to-binary split is expected by hand. Write "PF" for a page fault.

## The order for today

1. [Past Part 2](#/comp4736-final/past-part-2): do each question on paper before opening its answer.
2. [The practice final](#/comp4736-final/practice-final): the posted solutions, step by step.
3. [Past Part 1, memory](#/comp4736-final/past-part-1-memory) and [deadlock, synchronization and IPC](#/comp4736-final/past-part-1-deadlock-ipc): read every explanation you miss.
4. One mock per deck, timed: [Parts 6-7](#/comp4736-p6/mock-part-6), [Part 8](#/comp4736-p8/mock-part-8), [Part 9](#/comp4736-p9/mock-part-9), [Part 10](#/comp4736-p10/mock-part-10).
5. [The last hour](#/comp4736-final/last-hour) on the way to the gym.

:::warn Traps the previous final used
Several T/F items changed one word of a slide sentence: "one entry per **page**" (the slide says page *frame*), "to address **disk**" (the slide says *memory*), "maps the **physical** addresses onto **virtual**" (backwards). Read the last word of every T/F statement.
:::

```quiz
[
  {
    "q": "Which decks does the final cover?",
    "options": ["Parts 6 to 10: IPC 1, IPC 2, Deadlock, Memory", "Parts 1 to 10", "Parts 1 to 5", "Parts 8 to 10 only"],
    "answer": 0,
    "explain": "The details post lists Part_6_7_IPC_1, Part_8_IPC_2, Part_9_Deadlock and Part_10_Memory."
  },
  {
    "q": "A cheat sheet is allowed in the final.",
    "type": "tf",
    "answer": false,
    "explain": "Closed book: no cellphone, cheat sheet, lecture notes or books. A calculator and blank paper are allowed."
  },
  {
    "q": "Which deck had the most questions on the previous final?",
    "options": ["Part 10, Memory", "Part 9, Deadlocks", "Parts 6-7, IPC 1", "Part 8, IPC 2"],
    "answer": 0,
    "explain": "16 of the 39 surviving Part 1 questions and 3 of the 8 written ones."
  }
]
```
