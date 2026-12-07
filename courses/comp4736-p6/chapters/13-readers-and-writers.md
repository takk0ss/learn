---
title: The readers and writers problem
minutes: 18
---

A plain mutex around a database lets only one process in at a time, even when all of them only read. The readers and writers solution lets readers share while keeping writers alone.

## Many readers, one writer (slide 70)

The model is *an airline reservation system, with many competing processes wishing to read and write it.*

- *It is acceptable to have multiple processes reading the database at the same time.*
- *If one process is updating (writing) the database, no other processes may have access to the database, not even readers.*

For example, a whiteboard in a meeting room. Any number of people can read it together, but while someone is erasing and rewriting it, nobody should be copying from it.

## Only the first reader locks the database (slides 71 and 72)

```cpp pin readers_writers.c
typedef int semaphore;            /* use your imagination */
semaphore mutex = 1;              /* controls access to 'rc' */
semaphore db = 1;                 /* controls access to the database */
int rc = 0;                       /* # of processes reading or wanting to */

void reader(void)
{
    while (TRUE) {                /* repeat forever */
        down(&mutex);             /* get exclusive access to 'rc' */
        rc = rc + 1;              /* one reader more now */
        if (rc == 1) down(&db);   /* if this is the first reader ... */
        up(&mutex);               /* release exclusive access to 'rc' */
        read_data_base();         /* access the data */
        down(&mutex);             /* get exclusive access to 'rc' */
        rc = rc - 1;              /* one reader fewer now */
        if (rc == 0) up(&db);     /* if this is the last reader ... */
        up(&mutex);               /* release exclusive access to 'rc' */
        use_data_read();          /* noncritical region */
    }
}

void writer(void)
{
    while (TRUE) {                /* repeat forever */
        think_up_data();          /* noncritical region */
        down(&db);                /* get exclusive access */
        write_data_base();        /* update the data */
        up(&db);                  /* release exclusive access */
    }
}
```

Two semaphores and a counter:

- `semaphore db = 1;` guards the database. The writer takes it for every write.
- `int rc = 0;` counts the readers reading or wanting to.
- `semaphore mutex = 1;` guards `rc`, because every reader changes it.

The readers hold `db` as a group. `if (rc == 1) down(&db);` means **only the first reader locks the database**, and `if (rc == 0) up(&db);` means **only the last reader unlocks it**. Readers in between just add 1 to `rc` and walk in. For example, the first person into a library turns the "open" sign on and the last one out turns it off.

## The walkthrough (slides 73 to 76)

Three readers and one writer run the code above. Reader 1 runs first:

![Reader 1 has run down(&mutex), rc = rc + 1 and down(&db): mutex = 0, rc = 1, db = 0. Reader 2 sleeps on mutex (slide 74)](courses/comp4736-p6/figures/readers-writers-74.png)

Reader 1's `down(&mutex)`, `rc = rc + 1` and `down(&db)` leave `mutex` = 0, `rc` = 1 and `db` = 0. Reader 2 arriving now sleeps in `down(&mutex)`.

![Same state: db = 0, so the writer's down(&db) sleeps (slide 75)](courses/comp4736-p6/figures/readers-writers-75.png)

The writer's `down(&db)` finds 0 and sleeps. It stays asleep as long as any reader is in.

![Reader 1 has run up(&mutex): mutex = 1, rc = 1, db = 0, and Reader 2 can now get the mutex (slide 76)](courses/comp4736-p6/figures/readers-writers-76.png)

After Reader 1's `up(&mutex)`, Reader 2 gets the mutex. It finds `rc` becomes 2, skips the `down(&db)`, and reads alongside Reader 1.

### Readers share, the writer waits for the last one out

The stepper continues past slide 76: both readers leave, the last one's `up(&db)` wakes the writer, and the writer writes alone.

```widget
sync-trace-play
{ "preset": "readers and writers", "predict": true }
```

:::warn This version favours readers
While at least one reader is inside, a new reader always gets in, because it only needs `mutex`. If readers keep arriving faster than they leave, `rc` never reaches 0 and the writer starves.
:::

## Track rc, mutex and db through a new run

Use slides 71-72's code: `mutex` = 1, `db` = 1, `rc` = 0. Readers R1, R2 and R3 and one writer W.

```quiz
[
  {
    "q": "R1, R2 and R3 have all entered and are reading. What are rc and db?",
    "options": ["rc = 3, db = 0", "rc = 3, db = 1", "rc = 1, db = 0", "rc = 0, db = 0"],
    "answer": 0,
    "explain": "Each reader adds 1: rc = 3. Only the first reader called down(&db), taking db from 1 to 0. R2 and R3 skipped it."
  },
  {
    "q": "Continuing: W calls down(&db). What happens?",
    "options": ["W sleeps until the last reader leaves", "W writes at once", "W waits for mutex", "One reader is stopped"],
    "answer": 0,
    "explain": "db is 0 while any reader is inside. W sleeps on db."
  },
  {
    "q": "Continuing: R2 and R3 finish reading and leave. What is rc, and is W still asleep?",
    "options": ["rc = 1, and W is still asleep", "rc = 0, and W is awake", "rc = 1, and W is awake", "rc = 2, and W is still asleep"],
    "answer": 0,
    "explain": "rc = $\\underbrace{3}_{\\text{readers in}} - \\underbrace{2}_{\\text{left}} = 1$. Only the last reader, the one that makes rc 0, calls up(&db)."
  },
  {
    "q": "Continuing: R1 leaves too. Which line wakes W?",
    "options": ["if (rc == 0) up(&db);", "up(&mutex);", "if (rc == 1) down(&db);", "rc = rc - 1;"],
    "answer": 0,
    "explain": "R1 makes rc 0, so it is the last reader and runs up(&db). W completes its down(&db) and writes."
  },
  {
    "q": "W is now writing (db = 0). R4 arrives. Where does R4 sleep?",
    "options": ["In down(&db), after setting rc = 1", "In down(&mutex)", "Nowhere; it reads alongside W", "In up(&mutex)"],
    "answer": 0,
    "explain": "R4 gets mutex (it is 1), sets rc = 1, and as the first reader calls down(&db), which is 0. It sleeps there holding mutex, so any other reader now waits on mutex."
  }
]
```

```quiz
[
  {
    "q": "In the readers and writers problem:",
    "options": ["multiple readers may read at once, but a writer needs the database alone", "only one reader may read at a time", "readers and writers may all access the database together", "writers may write together"],
    "answer": 0,
    "explain": "Slide 70: reading together is acceptable; while one process is writing, no other process may have access, not even readers."
  },
  {
    "q": "What does the semaphore mutex protect in slide 71's solution?",
    "options": ["The reader count rc", "The database", "The writer", "The buffer"],
    "answer": 0,
    "explain": "`semaphore mutex = 1; /* controls access to 'rc' */`. db controls access to the database."
  },
  {
    "q": "Which reader calls down(&db)?",
    "options": ["Only the first reader (rc == 1)", "Every reader", "Only the last reader", "No reader; only the writer"],
    "answer": 0,
    "explain": "`if (rc == 1) down(&db); /* if this is the first reader ... */`. The others enter while db is already held for the group."
  },
  {
    "q": "Which reader calls up(&db)?",
    "options": ["Only the last reader (rc == 0)", "Every reader", "Only the first reader", "The writer"],
    "answer": 0,
    "explain": "`if (rc == 0) up(&db); /* if this is the last reader ... */`."
  },
  {
    "q": "On slide 74, after Reader 1's first three lines, what are mutex, rc and db?",
    "options": ["mutex = 0, rc = 1, db = 0", "mutex = 1, rc = 1, db = 0", "mutex = 0, rc = 0, db = 1", "mutex = 1, rc = 0, db = 1"],
    "answer": 0,
    "explain": "down(&mutex): 1 → 0. rc = 0 + 1 = 1. rc == 1, so down(&db): 1 → 0. Reader 1 has not yet run up(&mutex)."
  },
  {
    "q": "On slide 75, the writer calls down(&db) while db = 0. The writer sleeps.",
    "type": "tf",
    "answer": true,
    "explain": "\"db = 0 writer -> sleep\". It sleeps until the last reader's up(&db)."
  },
  {
    "q": "This solution can starve the writer if readers keep arriving.",
    "type": "tf",
    "answer": true,
    "explain": "A new reader needs only mutex while rc > 0, so a steady stream of readers keeps rc above 0 and db is never released."
  }
]
```
