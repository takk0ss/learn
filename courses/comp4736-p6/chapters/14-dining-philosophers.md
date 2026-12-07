---
title: The dining philosophers
minutes: 20
---

Five processes each need two of five shared resources at once. The obvious program can leave all five stuck forever. The solution checks both neighbours before taking anything.

## Five philosophers, five forks (slides 77 and 78)

![Lunch time in the Philosophy Department: five plates and five forks around a round table (slide 77)](courses/comp4736-p6/figures/dining-table.png)

*Five philosophers are seated around a circular table. Each philosopher has a plate of spaghetti. The spaghetti is so slippery that a philosopher needs two forks to eat it. Between each pair of plates is one fork.*

*A philosopher may eat if he can pick up the two forks adjacent to him. One fork may be picked up by any one of its adjacent philosophers, but not both.* The question: *Can you write a program for each philosopher that does what it is supposed to do and never gets stuck?*

## The nonsolution takes one fork at a time (slide 79)

```cpp pin philosopher_nonsolution.c
#define N 5                         /* number of philosophers */

void philosopher(int i)             /* i: philosopher number, from 0 to 4 */
{
    while (TRUE) {
        think();                    /* philosopher is thinking */
        take_fork(i);               /* take left fork */
        take_fork((i+1) % N);       /* take right fork; % is modulo operator */
        eat();                      /* yum-yum, spaghetti */
        put_fork(i);                /* put left fork back on the table */
        put_fork((i+1) % N);        /* put right fork back on the table */
    }
}
```

Philosopher i's left fork is fork i and its right fork is fork (i + 1) % 5. Philosopher 4's right fork is (4 + 1) % 5 = 0, which closes the circle. `take_fork` waits until the fork is free.

Suppose all five get hungry at the same moment and each runs `take_fork(i);`. Every fork is now in someone's left hand. Each then runs `take_fork((i+1) % N);` and waits for a fork its right neighbour holds and will never put down. **Nobody eats, ever: a deadlock.**

## The solution tracks each philosopher's state (slides 80 to 82)

```cpp pin philosopher_solution.c
#define N         5           /* number of philosophers */
#define LEFT      (i+N-1)%N   /* number of i's left neighbor */
#define RIGHT     (i+1)%N     /* number of i's right neighbor */
#define THINKING  0           /* philosopher is thinking */
#define HUNGRY    1           /* philosopher is trying to get forks */
#define EATING    2           /* philosopher is eating */
typedef int semaphore;
int state[N];                 /* array to keep track of everyone's state */
semaphore mutex = 1;          /* mutual exclusion for critical regions */
semaphore s[N];               /* one semaphore per philosopher */

void take_forks(int i)        /* i: philosopher number, from 0 to N-1 */
{
    down(&mutex);             /* enter critical region */
    state[i] = HUNGRY;        /* record fact that philosopher i is hungry */
    test(i);                  /* try to acquire 2 forks */
    up(&mutex);               /* exit critical region */
    down(&s[i]);              /* block if forks were not acquired */
}

void put_forks(i)             /* i: philosopher number, from 0 to N-1 */
{
    down(&mutex);             /* enter critical region */
    state[i] = THINKING;      /* philosopher has finished eating */
    test(LEFT);               /* see if left neighbor can now eat */
    test(RIGHT);              /* see if right neighbor can now eat */
    up(&mutex);               /* exit critical region */
}

void test(i)                  /* i: philosopher number, from 0 to N-1 */
{
    if (state[i] == HUNGRY && state[LEFT] != EATING && state[RIGHT] != EATING) {
        state[i] = EATING;
        up(&s[i]);
    }
}
```

Each philosopher runs `think(); take_forks(i); eat(); put_forks(i);` forever. The key line is the test:

- `state[i] == HUNGRY && state[LEFT] != EATING && state[RIGHT] != EATING`: **a philosopher eats only if neither neighbour is eating.** Both forks are then free, and they are taken together in one step.
- `LEFT` is `(i+N-1)%N` and `RIGHT` is `(i+1)%N`. For philosopher 0, LEFT = (0 + 5 − 1) % 5 = 4 and RIGHT = 1.
- In `take_forks`, `test(i)` runs `up(&s[i])` when the forks are free, so the following `down(&s[i])` passes straight through. Otherwise the philosopher blocks there.
- In `put_forks`, `test(LEFT)` and `test(RIGHT)` give each neighbour its chance. A hungry neighbour whose other side is not eating is set to EATING and woken.

`mutex` makes every look at `state` and every change to it a critical region, so two neighbours cannot both pass `test` at once.

### Watch both versions around the table

Pick "dining philosophers, nonsolution" in the scenario list to see all five take their left forks and stop.

```widget
sync-trace-play
{ "preset": "dining philosophers, solution", "predict": true }
```

## Decide who can eat

Use slide 81's `test`. Each item gives the state array, in the order philosophers 0 to 4. T is THINKING, H is HUNGRY and E is EATING.

```quiz
[
  {
    "q": "state = [T, H, T, E, T]. test(1) runs. Does philosopher 1 start eating?",
    "options": ["Yes", "No"],
    "answer": 0,
    "shuffle": false,
    "explain": "Philosopher 1 is H. LEFT = $(\\underbrace{1}_{i} + 5 - 1) \\% 5 = 0$, which is T. RIGHT = $(1 + 1) \\% 5 = 2$, which is T. Neither is E, so state[1] = EATING."
  },
  {
    "q": "state = [H, T, T, T, E]. test(0) runs. Does philosopher 0 start eating?",
    "options": ["No", "Yes"],
    "answer": 0,
    "shuffle": false,
    "explain": "LEFT of 0 = $(0 + 5 - 1) \\% 5 = 4$, and philosopher 4 is E. Philosopher 0 stays HUNGRY and blocks in down(&s[0])."
  },
  {
    "q": "What is LEFT for philosopher 3?",
    "type": "numeric",
    "answer": 2,
    "tolerance": 0,
    "explain": "$(\\underbrace{3}_{i} + \\underbrace{5}_{N} - 1) \\% 5 = 7 \\% 5 = 2$."
  },
  {
    "q": "state = [E, H, E, T, T]. Philosopher 2 calls put_forks(2). After its two tests, who is eating?",
    "options": ["Only philosopher 0", "Philosophers 0 and 1", "Philosophers 0 and 3", "Nobody"],
    "answer": 0,
    "explain": "state[2] = T. test(LEFT = 1): 1 is H, but its LEFT, 0, is E, so no. test(RIGHT = 3): 3 is T, not hungry. Only philosopher 0 still eats."
  },
  {
    "q": "With 5 philosophers and 5 forks, what is the most that can eat at the same time?",
    "type": "numeric",
    "answer": 2,
    "tolerance": 0,
    "explain": "Each eater needs 2 forks, and 5 ÷ 2 rounded down is 2. Two non-neighbours, such as 0 and 2, use 4 forks, and the fifth fork alone feeds nobody."
  }
]
```

```quiz
[
  {
    "q": "In the dining philosophers problem, how many forks does a philosopher need to eat?",
    "type": "numeric",
    "answer": 2,
    "tolerance": 0,
    "explain": "Slide 78: the spaghetti is so slippery that a philosopher needs two forks, the two adjacent to the plate."
  },
  {
    "q": "In slide 79's nonsolution, what happens if all five philosophers take their left fork at the same time?",
    "options": ["All wait forever for their right fork: deadlock", "Philosopher 0 eats first", "They take turns in order", "The forks are shared"],
    "answer": 0,
    "explain": "Every right fork is some neighbour's left fork, already held. Each waits for a fork that will never be put down."
  },
  {
    "q": "In slide 79, philosopher 4's right fork is fork number:",
    "type": "numeric",
    "answer": 0,
    "tolerance": 0,
    "explain": "take_fork((i+1) % N): $(\\underbrace{4}_{i} + 1) \\% 5 = 0$."
  },
  {
    "q": "In the solution, test(i) sets state[i] = EATING when:",
    "options": ["i is HUNGRY and neither neighbour is EATING", "i is HUNGRY", "both neighbours are HUNGRY", "i is THINKING and a fork is free"],
    "answer": 0,
    "explain": "Slide 82: `if (state[i] == HUNGRY && state[LEFT] != EATING && state[RIGHT] != EATING)`."
  },
  {
    "q": "In take_forks, what does down(&s[i]) do if test(i) did not let philosopher i eat?",
    "options": ["Blocks philosopher i until a neighbour's put_forks calls test(i)", "Passes straight through", "Takes one fork", "Releases mutex"],
    "answer": 0,
    "explain": "s[i] is still 0, so the down blocks. A neighbour's put_forks runs test on i, which does up(&s[i]) once i can eat."
  },
  {
    "q": "Why does take_forks call up(&mutex) before down(&s[i]), not after?",
    "options": ["A philosopher that blocks on s[i] must not hold mutex, or no neighbour could run put_forks to wake it", "To let the philosopher eat sooner", "mutex must be 0 while eating", "The order does not matter"],
    "answer": 0,
    "explain": "put_forks needs mutex. Blocking while holding it would stop every other philosopher, which is a deadlock."
  },
  {
    "q": "In the solution, a philosopher takes its two forks one at a time.",
    "type": "tf",
    "answer": false,
    "explain": "test checks both neighbours and sets EATING in one step inside the critical region. Taking both forks or none is what removes the nonsolution's deadlock."
  }
]
```
