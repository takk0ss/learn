---
title: The banker's algorithm
minutes: 20
---

The banker's algorithm is avoidance put into practice: before granting any request, the OS checks whether the state it would lead to is still safe. If it is, the request is granted; if not, the process waits even though the resource is free.

## The OS is a banker, processes are customers (slide 79)

- **Customers**: processes. **Units**: resources. **Banker**: the operating system.

A small-town banker has given credit lines to customers and keeps less cash than the lines add up to, because not everyone borrows their full line at once. *"The banker's algorithm considers each request as it occurs, seeing whether granting it leads to a safe state. If it does, the request is granted; otherwise, it is postponed until later."* To test a request, the banker pretends to grant it and runs the safety check from the previous lesson on the result.

## One resource: (a) and (b) are safe, (c) is not (slides 80 to 83, Fig. 6-11)

![10 units in total. (a) A 0/6, B 0/5, C 0/4, D 0/7, Free 10: safe. (b) A 1/6, B 1/5, C 2/4, D 4/7, Free 2: safe. (c) B has 2/5, Free 1: unsafe (slide 80)](courses/comp4736-p9/figures/bankers-single.png)

In (b), Free = 10 − (1 + 1 + 2 + 4) = 2, and the needs are A 5, B 4, C 2, D 3. Only C fits. It finishes and returns 4, so Free = 4, and now B fits. B returns 5, so Free = 5 and A fits. A returns 6, and D's 3 fits. The order is C, B, A, D: **safe** (slides 81 and 82).

```widget
safety-play
{ "preset": "slides 80-82: banker's (b), safe", "predict": true }
```

In (c), B has asked for one more unit and got it. Free is 1, and the needs are A 5, B 3, C 2, D 3: none fits. The state is **unsafe** (slide 83), so the banker should have postponed B's request. Choose "slide 83" in the example menu to step through it.

The same check as a program, with state (b). Change `has` to `{1, 2, 2, 4}` to try (c):

```cpp run pin safe.cpp
// predict: Write every line printed.
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    // slide 80, state (b): 10 units in total
    int total = 10;
    vector<string> name = {"A", "B", "C", "D"};
    vector<int> has = {1, 1, 2, 4};
    vector<int> max = {6, 5, 4, 7};

    int n = has.size(), free = total;
    for (int h : has) free -= h;
    cout << "free = " << free << "\n";

    vector<bool> done(n, false);
    string order;
    for (int round = 0; round < n; round++) {
        int pick = -1;
        for (int i = 0; i < n && pick < 0; i++)
            if (!done[i] && max[i] - has[i] <= free) pick = i;   // needs <= free
        if (pick < 0) break;
        free += has[pick];               // it gets its needs, finishes, returns max
        done[pick] = true;
        order += name[pick] + " ";
        cout << name[pick] << " can finish, free = " << free << "\n";
    }
    bool safe = true;
    for (bool d : done) if (!d) safe = false;
    cout << (safe ? "safe: " + order : "unsafe") << "\n";
}
```

`max[i] - has[i] <= free` is the test "its need fits". `free += has[pick];` is the net effect of giving the process its need and getting back its maximum: free − need + max = free + has.

## Several resources: the same check on matrices (slides 84 to 87, Fig. 6-12)

1. *"Look for a row, R, whose unmet resource needs are all smaller than or equal to A. If no such row exists, system will eventually deadlock."*
2. *"Assume the process of row chosen requests all resources needed and finishes. Mark that process as terminated, add its resources to the A vector."*
3. *"Repeat steps 1 and 2 until either all processes are marked terminated (safe state) or no process is left whose resource needs can be met (deadlock)."*

This is the detection algorithm again, with one difference: here R holds what each process **may still need** (maximum minus what it has), not what it is waiting for now. If a question gives a maximum matrix, compute R = Max − C first.

![C (resources assigned) and R (resources still needed) for processes A to E over tape drives, plotters, printers and CD-ROMs; E = (6342), P = (5322), A = (1020) (slide 85)](courses/comp4736-p9/figures/bankers-multiple.png)

**P** is the possessed resources, the column sums of C, so A = E − P = (6342) − (5322) = (1020). Only D's row, (0 0 1 0), fits. *"Process D can finish, and then processes A or E, followed by the rest."*

```widget
safety-play
{ "preset": "slides 85-87: banker's, four resources", "predict": true }
```

## The algorithm is rarely used in practice

Tanenbaum lists why (§6.5.4, not on the slides): processes rarely know their maximum needs in advance, the number of processes changes all the time, and resources can vanish, such as a drive that breaks. A past final asks for the drawback; the answer is all of these.

## Decide two new requests

E = (6, 5, 5) for resources X, Y, Z. The table gives what each process holds and its maximum.

| | Holds X Y Z | Max X Y Z |
|---|---|---|
| P0 | 1 1 0 | 4 2 2 |
| P1 | 2 0 1 | 3 2 2 |
| P2 | 1 2 2 | 2 2 3 |
| P3 | 0 1 1 | 2 2 2 |

Compute A and R = Max − Holds, then check the state.

```widget
safety-play
{ "predict": true, "data": {
  "name": "P0 to P3",
  "mode": "banker", "source": "E = (6, 5, 5); R = Max − Holds",
  "procs": ["P0", "P1", "P2", "P3"], "res": ["X", "Y", "Z"], "E": [6, 5, 5],
  "C": [[1, 1, 0], [2, 0, 1], [1, 2, 2], [0, 1, 1]],
  "R": [[3, 1, 2], [1, 2, 1], [1, 0, 1], [2, 1, 1]]
} }
```

```quiz
[
  {
    "q": "In that state, what is A?",
    "options": ["(2, 1, 1)", "(4, 4, 4)", "(1, 1, 1)", "(6, 5, 5)"],
    "answer": 0,
    "explain": "Column sums of Holds: (1 + 2 + 1 + 0, 1 + 0 + 2 + 1, 0 + 1 + 2 + 1) = (4, 4, 4). A = (6 − 4, 5 − 4, 5 − 4) = (2, 1, 1)."
  },
  {
    "q": "P0 requests (2, 1, 1). Should the banker grant it?",
    "options": ["No: afterwards A = (0, 0, 0) and no row of R fits", "Yes: it fits in A", "Yes: P0 is first"],
    "answer": 0,
    "explain": "Pretend to grant: P0 holds (3, 2, 1) and still needs (1, 0, 1); A = (0, 0, 0). Every remaining need has a nonzero entry, so the state is unsafe and the request is postponed."
  },
  {
    "q": "P3 requests (1, 0, 0) instead. Should the banker grant it?",
    "options": ["Yes: the new state is safe (P2, P1, P0, P3)", "No: it is unsafe"],
    "answer": 0,
    "explain": "After the grant, A = (1, 1, 1) and P3 needs (1, 1, 1). P2 (1, 0, 1) fits → A = (2, 3, 3). P1 (1, 2, 1) fits → (4, 3, 4). P0 (3, 1, 2) fits → (5, 4, 4). P3 (1, 1, 1) fits. Safe."
  }
]
```

```quiz
[
  {
    "q": "In the banker's analogy, the banker is:",
    "options": ["the operating system", "a process", "a resource", "the user"],
    "answer": 0,
    "explain": "Slide 79: customers are processes, units are resources, the banker is the OS."
  },
  {
    "q": "The banker's algorithm grants a request only if:",
    "options": ["granting it leads to a safe state", "the resource is free", "the process has the lowest number", "no process is waiting"],
    "answer": 0,
    "explain": "Slide 79. Otherwise it is postponed until later, even if the resource is free."
  },
  {
    "q": "In slide 80 (b), what is the safe order?",
    "options": ["C, B, A, D", "A, B, C, D", "D, C, B, A", "B, C, A, D"],
    "answer": 0,
    "explain": "Free 2 fits only C's need of 2. Then Free 4 fits B, Free 5 fits A, Free 6 fits D."
  },
  {
    "q": "In slide 80 (c), B has 2 of 5 and Free is 1. The state is:",
    "options": ["unsafe", "safe", "deadlocked"],
    "answer": 0,
    "explain": "No need fits in 1, so no order is guaranteed. Unsafe, not yet deadlocked."
  },
  {
    "q": "In slide 85, E = (6342) and P = (5322). What is A?",
    "options": ["(1020)", "(1122)", "(1022)", "(0000)"],
    "answer": 0,
    "explain": "E = P + A, so A = E − P = (6−5, 3−3, 4−2, 2−2) = (1020)."
  },
  {
    "q": "Which process can finish first in slide 85?",
    "options": ["D", "A", "B", "E"],
    "answer": 0,
    "explain": "Only D's row (0 0 1 0) is ≤ A = (1 0 2 0). Then A or E, followed by the rest."
  },
  {
    "q": "What is the drawback of the banker's algorithm?",
    "options": ["All of these", "Processes rarely know in advance how many resources they will need", "The number of processes changes as time progresses", "Resources once available can disappear"],
    "answer": 0,
    "explain": "Tanenbaum §6.5.4 lists all three. A past-final item."
  }
]
```
