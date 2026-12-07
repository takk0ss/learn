---
title: Detection with several resources of each type
minutes: 20
---

With two tape drives, a cycle no longer proves a deadlock: a process waiting for "a tape drive" can get whichever one is released first. Detection then works on four tables of numbers instead of a graph. The final's written part has asked for these tables built from a graph, with a deadlock check and the order the processes can finish in.

## E, A, C and R (slides 42 to 44)

For n processes and m resource classes:

- **E**, the existing resource vector: *"E1 resources of class 1, E2 resources of class 2, ..."* For example, if class 1 is tape drives, E1 = 2 means the system has two tape drives.
- **A**, the available resource vector: Ai is the number of instances of resource i currently unassigned. If both tape drives are assigned, A1 = 0.
- **C**, the current allocation matrix: *"Cij is the number of instances of resource j that are held by process i."*
- **R**, the request matrix: *"Rij is the number of instances of resource j that Pi wants."* A process asks for everything it is waiting for at once.

![Resources in existence (E1 ... Em), resources available (A1 ... Am), the current allocation matrix C (row n is the current allocation to process n) and the request matrix R (row 2 is what process 2 needs) (slide 44)](courses/comp4736-p9/figures/four-structures.png)

Rows are processes and columns are resource classes. Every unit is either held by someone or available, so each column obeys:

$$\sum_{i=1}^{n} C_{ij} + A_j = E_j$$

For example, slide 48 checks tape drives: $\underbrace{0 + 2 + 0}_{\text{held by P1, P2, P3}} + \underbrace{2}_{A_1} = \underbrace{4}_{E_1}$. Rearranged, this is how to get A when a question gives only E and C: A = E minus the column sums of C.

## The algorithm marks every process that could finish (slide 45)

1. Look for an unmarked process Pi whose row of R is less than or equal to A.
2. If one is found, add row i of C to A, mark the process, and go back to step 1.
3. If no such process exists, the algorithm terminates.

"Row ≤ A" means **every** entry fits: Rij ≤ Aj for all j. Step 2 imagines Pi getting what it wants, finishing, and returning everything it holds. When the algorithm stops, **any unmarked process is deadlocked**.

## Slides 46 to 59: no deadlock

Three processes and four resource classes. P1 holds one scanner; P2 holds two tape drives and a Blu-ray drive; P3 holds a plotter and two scanners.

![E = (4, 2, 3, 1), A = (2, 1, 0, 0); C rows P1 (0 0 1 0), P2 (2 0 0 1), P3 (0 1 2 0); R rows P1 (2 0 0 1), P2 (1 0 1 0), P3 (2 1 0 0) (slide 47, Fig. 6-7)](courses/comp4736-p9/figures/detection-example.png)

Step through the slides' trace. Predict mode asks, row by row, whether the request fits.

```widget
safety-play
{ "preset": "slides 46-59: no deadlock", "predict": true }
```

P1 needs a Blu-ray and P2 a scanner, and neither is free. P3 fits, and returning its row gives A = (0, 1, 2, 0) + (2, 1, 0, 0) = (2, 2, 2, 0). Then P2 fits, giving (4, 2, 2, 1), and then P1, giving (4, 2, 3, 1) = E. All three are marked: **no deadlock**, in the order P3, P2, P1. Slide 58's overlay writes the old A as [4 2 2 0]; it was (4, 2, 2, 1), which is the only way to reach (4, 2, 3, 1).

Slide 60 changes one number: P3 also wants a Blu-ray. Now no row fits A = (2, 1, 0, 0) at all, so all three processes are deadlocked. Pick "slide 60" in the example menu above to step through it.

The same algorithm in C++, with the slide's numbers. Change a request and run it again:

```cpp run pin detect.cpp
// predict: Write every line printed.
#include <iostream>
#include <vector>
using namespace std;

int main() {
    // slides 46-47: tape drives, plotters, scanners, Blu-rays
    vector<int> A = {2, 1, 0, 0};                         // available
    vector<vector<int>> C = {{0, 0, 1, 0},                // P1 holds
                             {2, 0, 0, 1},                // P2 holds
                             {0, 1, 2, 0}};               // P3 holds
    vector<vector<int>> R = {{2, 0, 0, 1},                // P1 wants
                             {1, 0, 1, 0},                // P2 wants
                             {2, 1, 0, 0}};               // P3 wants
    int n = C.size(), m = A.size();
    vector<bool> marked(n, false);

    bool found = true;
    while (found) {                                       // step 3 ends the loop
        found = false;
        for (int i = 0; i < n && !found; i++) {
            if (marked[i]) continue;
            bool fits = true;                             // step 1: row i of R <= A?
            for (int j = 0; j < m; j++) if (R[i][j] > A[j]) fits = false;
            if (!fits) continue;
            for (int j = 0; j < m; j++) A[j] += C[i][j];  // step 2: take back what Pi holds
            marked[i] = true;
            found = true;
            cout << "P" << i + 1 << " runs, A = (";
            for (int j = 0; j < m; j++) cout << A[j] << (j < m - 1 ? ", " : ")\n");
        }
    }
    bool deadlock = false;
    for (int i = 0; i < n; i++)
        if (!marked[i]) { cout << "P" << i + 1 << " is deadlocked\n"; deadlock = true; }
    if (!deadlock) cout << "no deadlock\n";
}
```

`if (R[i][j] > A[j]) fits = false;` is step 1's test, and `A[j] += C[i][j];` is step 2. Set P3's row to `{2, 1, 0, 1}` (slide 60) and every process prints as deadlocked.

## Turn a graph into the matrices, then check it

A new system. R1 has 2 units, R2 has 3 and R3 has 2. A number on an arc is how many units it stands for.

```widget
rag-play
{ "data": {
  "name": "three resources with several units",
  "intro": "Squares show their units as dots. First the allocations, then the requests.",
  "nodes": { "R1": ["r", 0, 0, 2], "R2": ["r", 2, 0, 3], "R3": ["r", 4, 0, 2], "P1": ["p", 0, 2], "P2": ["p", 2, 2], "P3": ["p", 4, 2] },
  "bend": { "R1>P3": 25, "P3>R1": 25 },
  "steps": [
    { "add": ["R1>P1", "R2>P2*2", "R1>P3", "R3>P3"], "text": "Allocations: P1 holds 1 R1; P2 holds 2 R2; P3 holds 1 R1 and 1 R3." },
    { "add": ["P1>R2*2", "P2>R3", "P3>R1"], "text": "Requests: P1 wants 2 R2, P2 wants 1 R3, P3 wants 1 R1." }
  ] } }
```

Write E, C and R, work out A, and decide whether any process is deadlocked before stepping through the check below.

```widget
safety-play
{ "predict": true, "data": {
  "name": "the graph above",
  "mode": "detect", "source": "The graph above: E = (2, 3, 2)",
  "procs": ["P1", "P2", "P3"], "res": ["R1", "R2", "R3"], "E": [2, 3, 2],
  "C": [[1, 0, 0], [0, 2, 0], [1, 0, 1]],
  "R": [[0, 2, 0], [0, 0, 1], [1, 0, 0]]
} }
```

```quiz
[
  {
    "q": "For the graph above, what is A?",
    "options": ["(0, 1, 1)", "(2, 3, 2)", "(1, 1, 0)", "(0, 2, 1)"],
    "answer": 0,
    "explain": "Column sums of C are (1 + 0 + 1, 0 + 2 + 0, 0 + 0 + 1) = (2, 2, 1). A = (2 − 2, 3 − 2, 2 − 1) = (0, 1, 1)."
  },
  {
    "q": "Same graph, but P2 wants 1 R1 instead of 1 R3. Which processes are deadlocked?",
    "options": ["P1, P2 and P3", "none", "P2 only", "P1 and P3"],
    "answer": 0,
    "explain": "A = (0, 1, 1). P1 wants (0, 2, 0): 2 > 1. P2 wants (1, 0, 0): 1 > 0. P3 wants (1, 0, 0): 1 > 0. Nothing fits, so nobody is marked."
  },
  {
    "q": "E = (5, 2), and the columns of C add up to (3, 2). What is A?",
    "options": ["(2, 0)", "(8, 4)", "(3, 2)", "(5, 2)"],
    "answer": 0,
    "explain": "$A_j = E_j - \\sum_i C_{ij}$: (5 − 3, 2 − 2) = (2, 0)."
  },
  {
    "q": "A = (1, 0, 2). Which request row fits?",
    "options": ["(1, 0, 1)", "(0, 1, 0)", "(2, 0, 0)", "(0, 0, 3)"],
    "answer": 0,
    "explain": "Every entry must be ≤ A: 1 ≤ 1, 0 ≤ 0, 1 ≤ 2. The others each exceed A in one column."
  }
]
```

```quiz
[
  {
    "q": "Cij is:",
    "options": ["the number of instances of resource j held by process i", "the number of instances of resource j that process i wants", "the total number of resource j", "the number of free instances of resource j"],
    "answer": 0,
    "explain": "Slide 43. Rij is what Pi wants; Ej is the total; Aj is what is free."
  },
  {
    "q": "Which equation holds for every resource class j?",
    "options": ["Sum over i of Cij + Aj = Ej", "Sum over i of Rij + Aj = Ej", "Aj = Ej + sum of Cij", "Ej = Aj"],
    "answer": 0,
    "explain": "Slide 43: every resource is either allocated or available."
  },
  {
    "q": "In the detection algorithm, when an unmarked process's row of R is ≤ A, what happens?",
    "options": ["Add its row of C to A and mark it", "Subtract its row of R from A", "Mark it deadlocked", "Restart from P1 with A = E"],
    "answer": 0,
    "explain": "Slide 45, step 2: it could get what it wants, finish, and return everything it holds."
  },
  {
    "q": "In slides 46-59, in what order are the processes marked?",
    "options": ["P3, P2, P1", "P1, P2, P3", "P2, P3, P1", "none: deadlock"],
    "answer": 0,
    "explain": "Only P3 fits A = (2, 1, 0, 0). Then A = (2, 2, 2, 0) lets P2 run, and (4, 2, 2, 1) lets P1 run."
  },
  {
    "q": "When the algorithm terminates, the unmarked processes are deadlocked.",
    "type": "tf",
    "answer": true,
    "explain": "No order of completions can ever give them what they are waiting for."
  },
  {
    "q": "In slide 60, P3 also wants a Blu-ray. How many processes are deadlocked?",
    "type": "numeric",
    "answer": 3,
    "tolerance": 0,
    "explain": "A = (2, 1, 0, 0) has no Blu-ray and no scanner. P1 and P3 need a Blu-ray, P2 a scanner: nobody fits."
  }
]
```
