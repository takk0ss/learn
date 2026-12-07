// COMP 4736 Parts 6-7 widget (IPC 1): sync-trace-play steps two or more processes through shared code,
// one action per step, with the shared variables, each process's state and an optional picture
// (the spooler directory, the buffer, the philosophers' table). Every scenario on the slides is a
// preset; facts and wording come from courses/comp4736-p6/_SOURCE-NOTES.md.
// Draws one frame per onFrame(pos) on the shared playback bar (app/playback.js).
import { el } from "./dom.js";
import { createPlayback } from "./playback.js";

const SVG_NS = "http://www.w3.org/2000/svg";
function svgEl(tag, attrs = {}, text) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text != null) e.textContent = text;
  return e;
}
const sty = (e, css) => { e.style.cssText = css; return e; };
const setText = (node, t) => { if (node.textContent !== t) node.textContent = t; };
const PCOL = ["var(--blue)", "var(--green)", "var(--purple)", "var(--hl)", "var(--red)"];
const STATUS = {
  ready: ["ready", "var(--ink-dim)"], run: ["running", "var(--blue)"], spin: ["busy waiting", "var(--hl)"],
  sleep: ["asleep", "var(--red)"], cr: ["in critical region", "var(--green)"], out: ["non-critical region", "var(--ink-2)"],
  done: ["done", "var(--ink-dim)"], read: ["reading", "var(--green)"], write: ["writing", "var(--green)"],
  eat: ["eating", "var(--green)"], phase2: ["phase 2", "var(--green)"], new: ["not started", "var(--ink-dim)"], ended: ["terminated", "var(--red)"],
};

// ---------- presets ----------
// A step: p (process index that acts), line (1-based in its listing, or [from, to]; null for a
// clock interrupt), set { var: value, "arr[k]": value }, st { procIndex: status }, at { procIndex: line }
// (moves other processes' markers), text (caption, slide wording), ask [question, right, [wrong, why], ...].
const PETERSON = [
  "other = 1 - process;",
  "interested[process] = TRUE;",
  "turn = process;",
  "while (turn == process && interested[other] == TRUE) ;",
  "critical_region();",
  "interested[process] = FALSE;   /* leave_region */",
];
const PRODUCER_SLEEP = ["while (TRUE) {", "    item = produce_item();", "    if (count == N) sleep();", "    insert_item(item);", "    count = count + 1;", "    if (count == 1) wakeup(consumer);", "}"];
const CONSUMER_SLEEP = ["while (TRUE) {", "    if (count == 0) sleep();", "    item = remove_item();", "    count = count - 1;", "    if (count == N - 1) wakeup(producer);", "    consume_item(item);", "}"];

export const PRESETS = {
  "print spooler race": {
    source: "Slides 4-5: the spooler directory has out = 4 (next file to print) and in = 7 (next free slot).",
    view: "spooler",
    hide: ["dir"],
    listings: { "A and B": ["next_free_slot = in;", "spooler_dir[next_free_slot] = my_file;", "in = next_free_slot + 1;"] },
    procs: [{ name: "A", code: "A and B" }, { name: "B", code: "A and B" }],
    vars: { out: 4, in: 7, "A next_free_slot": "–", "B next_free_slot": "–", dir: { 4: "abc", 5: "prog.c", 6: "prog.n", 7: "" } },
    steps: [
      { p: 0, line: 1, set: { "A next_free_slot": 7 }, text: "Process A reads in = 7 into its local variable next_free_slot." },
      { p: 1, line: null, text: "A clock interrupt occurs. The CPU switches to process B before A has stored anything; A still holds 7.",
        ask: ["B now reads in. What value does B get?", "7", ["8", "A never reached the line that updates in, so in is still 7."]] },
      { p: 1, line: 1, set: { "B next_free_slot": 7 }, text: "Process B reads in = 7 too: local variable next_free_slot = 7." },
      { p: 1, line: 2, set: { "dir[7]": "processB" }, text: "B stores the name of its file in slot 7." },
      { p: 1, line: 3, set: { in: 8 }, text: "B sets in = next_free_slot + 1 = 8 and goes off to do other things." },
      { p: 0, line: null, text: "A clock interrupt occurs. Process A runs again from where it left off, with next_free_slot = 7.",
        ask: ["Which slot does A write its file name into?", "Slot 7", ["Slot 8", "A does not read in again: it uses its local next_free_slot, which still holds 7."]] },
      { p: 0, line: 2, set: { "dir[7]": "processA" }, text: "A writes its file name in slot 7, over B's entry." },
      { p: 0, line: 3, set: { in: 8 }, st: { 0: "done", 1: "done" }, text: "A sets in = 7 + 1 = 8. The directory looks consistent, but process B will never receive any output." },
    ],
  },
  "lock variable": {
    source: "Slides 18-19: one shared variable lock, initially 0. 0 means free, 1 means a process is inside.",
    listings: { "A and B": ["while (lock != 0) ;   /* wait */", "lock = 1;", "critical_region();", "lock = 0;"] },
    procs: [{ name: "A", code: "A and B" }, { name: "B", code: "A and B" }],
    vars: { lock: 0 },
    steps: [
      { p: 0, line: 1, text: "Process A tests lock: it is 0, so A's while loop ends. A has not yet set lock to 1." },
      { p: 1, line: null, text: "A clock interrupt occurs between A's test and A's store, so lock is still 0.",
        ask: ["B tests lock now. What does it see?", "0", ["1", "A read the 0 but was interrupted before lock = 1, so lock was never set."]] },
      { p: 1, line: 1, text: "Process B tests lock: 0, so B passes the test too." },
      { p: 1, line: 2, set: { lock: 1 }, text: "B sets lock = 1." },
      { p: 1, line: 3, st: { 1: "cr" }, text: "B enters its critical region." },
      { p: 0, line: null, text: "A clock interrupt occurs while B is inside. A resumes right after its test, at lock = 1.",
        ask: ["Does A test lock again before it enters?", "No", ["Yes", "A's while loop already finished before the interrupt. A continues at lock = 1 and never looks at lock again."]] },
      { p: 0, line: 2, set: { lock: 1 }, text: "A sets lock = 1. It was already 1; A acts on the 0 it read before the interrupt." },
      { p: 0, line: 3, st: { 0: "cr" }, text: "A enters its critical region. Result: two processes are in their critical regions at the same time." },
    ],
  },
  "strict alternation": {
    source: "Slides 20-21: turn starts at 0. Process 0's non-critical region takes longer than process 1's.",
    listings: {
      "Process 0": ["while (TRUE) {", "    while (turn != 0)      /* loop */ ;", "    critical_region();", "    turn = 1;", "    noncritical_region();", "}"],
      "Process 1": ["while (TRUE) {", "    while (turn != 1)      /* loop */ ;", "    critical_region();", "    turn = 0;", "    noncritical_region();", "}"],
    },
    procs: [{ name: "P0", code: "Process 0" }, { name: "P1", code: "Process 1" }],
    vars: { turn: 0 },
    steps: [
      { p: 0, line: 2, text: "turn is 0, so process 0's while (turn != 0) ends at once." },
      { p: 0, line: 3, st: { 0: "cr" }, text: "Process 0 enters its critical region." },
      { p: 0, line: 4, set: { turn: 1 }, st: { 0: "run" }, text: "Process 0 leaves its critical region and sets turn to 1." },
      { p: 0, line: 5, st: { 0: "out" }, text: "Process 0 enters its non-critical region. It is slow and will be here a long time." },
      { p: 1, line: 2, text: "Process 1 tests turn: it is 1, so process 1 does not wait." },
      { p: 1, line: 3, st: { 1: "cr" }, text: "Process 1 enters its critical region." },
      { p: 1, line: 4, set: { turn: 0 }, st: { 1: "run" }, text: "Process 1 leaves its critical region and sets turn to 0." },
      { p: 1, line: 5, st: { 1: "out" }, text: "Process 1 enters its non-critical region and quickly finishes its job." },
      { p: 1, line: 2, st: { 1: "spin" }, text: "Since turn is 0, process 1 has to wait for process 0 to finish its non-critical region. Process 0 is outside its critical region yet blocks process 1: this violates condition 3.",
        ask: ["Process 1 is back at while (turn != 1). Can it enter its critical region now?", "No, it spins", ["Yes", "turn is 0. Only process 0 sets turn to 1, after its next critical region."]] },
    ],
  },
  "Peterson, process 0 first": {
    source: "Slide 25: interested = [FALSE, FALSE]. Process 0 calls enter_region(0); process 1 arrives while 0 is inside.",
    listings: { "enter_region / leave_region": PETERSON },
    procs: [{ name: "P0", code: "enter_region / leave_region" }, { name: "P1", code: "enter_region / leave_region" }],
    vars: { turn: 0, interested: ["FALSE", "FALSE"], "P0 other": "–", "P1 other": "–" },
    steps: [
      { p: 0, line: 1, set: { "P0 other": 1 }, text: "Process 0 calls enter_region(0): other = 1 − 0 = 1." },
      { p: 0, line: 2, set: { "interested[0]": "TRUE" }, text: "interested[0] = TRUE: process 0 shows it is interested." },
      { p: 0, line: 3, set: { turn: 0 }, text: "turn = 0." },
      { p: 0, line: 4, text: "turn == 0 is true but interested[1] is FALSE, so the condition is false and the loop ends at once.",
        ask: ["Process 0 tests turn == 0 && interested[1] == TRUE. Does it wait?", "No, it enters", ["Yes, it spins", "interested[1] is FALSE: process 1 is not interested, so the whole condition is false."]] },
      { p: 0, line: 5, st: { 0: "cr" }, text: "Process 0 is in its critical region." },
      { p: 1, line: 1, set: { "P1 other": 0 }, text: "Process 1 calls enter_region(1) while process 0 is inside: other = 0." },
      { p: 1, line: 2, set: { "interested[1]": "TRUE" }, text: "interested[1] = TRUE." },
      { p: 1, line: 3, set: { turn: 1 }, text: "turn = 1." },
      { p: 1, line: 4, st: { 1: "spin" }, text: "turn == 1 and interested[0] == TRUE: both are true, so process 1 busy waits.",
        ask: ["Process 1 tests turn == 1 && interested[0] == TRUE. Does it enter?", "No, it spins", ["Yes", "Both parts are true: turn is 1 and process 0 is still interested."]] },
      { p: 0, line: 6, set: { "interested[0]": "FALSE" }, st: { 0: "done" }, text: "Process 0 calls leave_region(0): interested[0] = FALSE." },
      { p: 1, line: 4, st: { 1: "run" }, text: "interested[0] is FALSE now, so process 1's condition is false and its loop ends.",
        ask: ["Process 1 tests its condition again. Does it enter now?", "Yes", ["No", "interested[0] is FALSE, so turn == 1 && interested[0] == TRUE is false."]] },
      { p: 1, line: 5, st: { 1: "cr" }, text: "Process 1 is in its critical region." },
      { p: 1, line: 6, set: { "interested[1]": "FALSE" }, st: { 1: "done" }, text: "Process 1 calls leave_region(1): interested[1] = FALSE." },
    ],
  },
  "Peterson, both at once": {
    source: "Both processes call enter_region at almost the same time; each store is interleaved with the other's.",
    listings: { "enter_region / leave_region": PETERSON },
    procs: [{ name: "P0", code: "enter_region / leave_region" }, { name: "P1", code: "enter_region / leave_region" }],
    vars: { turn: 0, interested: ["FALSE", "FALSE"], "P0 other": "–", "P1 other": "–" },
    steps: [
      { p: 0, line: 1, set: { "P0 other": 1 }, text: "Process 0: other = 1." },
      { p: 1, line: 1, set: { "P1 other": 0 }, text: "Process 1: other = 0." },
      { p: 0, line: 2, set: { "interested[0]": "TRUE" }, text: "Process 0: interested[0] = TRUE." },
      { p: 1, line: 2, set: { "interested[1]": "TRUE" }, text: "Process 1: interested[1] = TRUE. Both are interested." },
      { p: 0, line: 3, set: { turn: 0 }, text: "Process 0 stores turn = 0." },
      { p: 1, line: 3, set: { turn: 1 }, text: "Process 1 stores turn = 1, overwriting process 0's 0. Process 1 stored last.",
        ask: ["Both stored into turn. Which value is in it now?", "1", ["0", "Process 1's store came second and replaced process 0's 0."]] },
      { p: 0, line: 4, text: "Process 0 tests turn == 0: turn is 1, so the condition is false and process 0 does not wait.",
        ask: ["Process 0 tests turn == 0 && interested[1] == TRUE. Does it wait?", "No, it enters", ["Yes", "turn is 1, so turn == 0 is false and the whole condition is false."]] },
      { p: 0, line: 5, st: { 0: "cr" }, text: "Process 0 is in its critical region." },
      { p: 1, line: 4, st: { 1: "spin" }, text: "Process 1 tests turn == 1 && interested[0] == TRUE: both true, so it spins. The process that sets turn last is the one that waits.",
        ask: ["Process 1 tests turn == 1 && interested[0] == TRUE. Does it enter?", "No, it spins", ["Yes", "turn is 1 and process 0 is interested: both parts are true."]] },
      { p: 0, line: 6, set: { "interested[0]": "FALSE" }, st: { 0: "done" }, text: "Process 0 calls leave_region(0): interested[0] = FALSE." },
      { p: 1, line: 4, st: { 1: "run" }, text: "interested[0] is FALSE, so process 1's loop ends." },
      { p: 1, line: 5, st: { 1: "cr" }, text: "Process 1 is in its critical region: one at a time, and neither waited forever." },
    ],
  },
  "TSL": {
    source: "Slides 27-28: LOCK = 0 means free, 1 means busy. TSL reads LOCK and sets it to 1 in one indivisible step.",
    listings: { "A and B": ["enter_region:", "    TSL REGISTER,LOCK", "    CMP REGISTER,#0", "    JNE enter_region", "    RET", "    ... critical region ...", "leave_region:", "    MOVE LOCK,#0", "    RET"] },
    procs: [{ name: "A", code: "A and B" }, { name: "B", code: "A and B" }],
    vars: { LOCK: 0, "A REGISTER": "–", "B REGISTER": "–" },
    steps: [
      { p: 0, line: 2, set: { "A REGISTER": 0, LOCK: 1 }, text: "TSL copies LOCK (0) into A's register and sets LOCK to 1. The CPU locks the memory bus, so no other CPU can touch LOCK in between." },
      { p: 0, line: 3, text: "CMP REGISTER,#0: A's register holds 0, the old value of LOCK.",
        ask: ["A's register is 0. Does JNE jump back to enter_region?", "No", ["Yes", "JNE jumps only when the register is not 0. It holds 0: the lock was free."]] },
      { p: 0, line: [4, 6], st: { 0: "cr" }, text: "JNE falls through and RET returns: A is in its critical region." },
      { p: 1, line: 2, set: { "B REGISTER": 1, LOCK: 1 }, text: "B runs TSL: its register gets 1 (lock busy), and LOCK is set to 1 again." },
      { p: 1, line: [3, 4], st: { 1: "spin" }, text: "CMP finds 1, so JNE jumps back to enter_region: lock was set, so loop.",
        ask: ["B's register holds 1. What does JNE do?", "Jumps back to enter_region", ["Falls through to RET", "JNE jumps when the register is not equal to 0, and 1 is not 0."]] },
      { p: 1, line: 2, set: { "B REGISTER": 1 }, text: "B runs TSL again and gets 1 again. Testing over and over is busy waiting: a spin lock." },
      { p: 0, line: 8, set: { LOCK: 0 }, st: { 0: "done" }, text: "A leaves: MOVE LOCK,#0 stores a 0 in lock." },
      { p: 1, line: 2, set: { "B REGISTER": 0, LOCK: 1 }, st: { 1: "run" }, text: "B's next TSL reads 0 and sets LOCK to 1 in the same instruction.",
        ask: ["LOCK is 0 when B runs TSL. What ends up in B's register, and in LOCK?", "Register 0, LOCK 1", ["Register 0, LOCK 0", "TSL always stores 1 into LOCK; only the register keeps the old value."]] },
      { p: 1, line: [3, 6], st: { 1: "cr" }, text: "CMP finds 0, JNE falls through, RET: B is in its critical region." },
    ],
  },
  "lost wakeup": {
    source: "Slides 33-36: N = 100 slots, count = 0. The consumer is stopped between reading count and calling sleep().",
    view: "buffer", N: 100, bufVar: "count",
    listings: { producer: PRODUCER_SLEEP, consumer: CONSUMER_SLEEP },
    procs: [{ name: "producer", code: "producer" }, { name: "consumer", code: "consumer" }],
    vars: { count: 0, N: 100, "count the consumer read": "–" },
    steps: [
      { p: 1, line: 2, set: { "count the consumer read": 0 }, text: "The buffer is empty and the consumer has just read count to see if it is 0. It read 0." },
      { p: 0, line: null, text: "At that instant, the scheduler decides to stop running the consumer temporarily and start running the producer. The consumer has not called sleep() yet." },
      { p: 0, line: 2, text: "The producer generates an item." },
      { p: 0, line: 3, text: "count is 0, not N, so the producer does not sleep." },
      { p: 0, line: 4, text: "The producer inserts the item in the buffer." },
      { p: 0, line: 5, set: { count: 1 }, text: "count = 0 + 1 = 1." },
      { p: 0, line: 6, text: "count is 1. Reasoning that count was just 0, and thus the consumer must be sleeping, the producer calls wakeup. The consumer is not yet logically asleep, so the wakeup signal is lost.",
        ask: ["The producer calls wakeup(consumer). Is the consumer asleep?", "No, so the wakeup is lost", ["Yes, so it wakes up", "The consumer was stopped before its sleep() call. A wakeup sent to a process that is not asleep does nothing."]] },
      { p: 1, line: 2, st: { 1: "sleep" }, text: "When the consumer next runs, it tests the value of count it previously read, finds it to be 0, and goes to sleep.",
        ask: ["The consumer resumes. count in memory is 1. What does it do?", "Goes to sleep", ["Removes the item", "It finishes the test it started before the interrupt, with the 0 it read then, and calls sleep()."]] },
      { p: 0, line: [2, 6], set: { count: 100 }, text: "The producer goes round its loop 99 more times. Nobody consumes, so count climbs to N = 100." },
      { p: 0, line: 3, st: { 0: "sleep" }, text: "count == N, so the producer goes to sleep. Both will sleep forever." },
    ],
  },
  "semaphores": {
    source: "Slides 39-40: mutex = 1, empty = N = 100, full = 0. The consumer runs first.",
    view: "buffer", N: 100, bufVar: "items in buffer",
    listings: {
      producer: ["while (TRUE) {", "    item = produce_item();", "    down(&empty);", "    down(&mutex);", "    insert_item(item);", "    up(&mutex);", "    up(&full);", "}"],
      consumer: ["while (TRUE) {", "    down(&full);", "    down(&mutex);", "    item = remove_item();", "    up(&mutex);", "    up(&empty);", "    consume_item(item);", "}"],
    },
    procs: [{ name: "producer", code: "producer" }, { name: "consumer", code: "consumer" }],
    vars: { mutex: 1, empty: 100, full: 0, "items in buffer": 0 },
    steps: [
      { p: 1, line: 2, st: { 1: "sleep" }, text: "full = 0, so down(&full) puts the consumer to sleep. The test and the sleep are one atomic operation: no wakeup can slip in between.",
        ask: ["The consumer calls down(&full) and full is 0. What happens?", "The consumer sleeps", ["full becomes −1", "P(s): if s == 0, sleep. The value never goes below 0."], ["It removes an item", "full counts full slots, and there are none."]] },
      { p: 0, line: 2, text: "The producer generates an item." },
      { p: 0, line: 3, set: { empty: 99 }, text: "down(&empty): empty was 100, so it becomes 99. One empty slot is reserved." },
      { p: 0, line: 4, set: { mutex: 0 }, text: "down(&mutex): mutex 1 → 0. The producer is in the critical region." },
      { p: 0, line: 5, set: { "items in buffer": 1 }, text: "insert_item puts the item in the buffer." },
      { p: 0, line: 6, set: { mutex: 1 }, text: "up(&mutex): mutex 0 → 1. The producer leaves the critical region." },
      { p: 0, line: 7, set: { full: 1 }, st: { 1: "ready" }, text: "up(&full): full becomes 1, and the consumer sleeping on full is woken.",
        ask: ["up(&full) runs while the consumer sleeps on full. What happens?", "full becomes 1 and the consumer wakes", ["Nothing: the signal is lost", "A semaphore counts. The up is kept in its value, so it is never lost."]] },
      { p: 1, line: 2, set: { full: 0 }, text: "The consumer completes its down(&full): full 1 → 0." },
      { p: 1, line: 3, set: { mutex: 0 }, text: "down(&mutex): mutex 1 → 0. The consumer is in the critical region." },
      { p: 1, line: 4, set: { "items in buffer": 0 }, text: "remove_item takes the item out of the buffer." },
      { p: 1, line: 5, set: { mutex: 1 }, text: "up(&mutex): mutex 0 → 1." },
      { p: 1, line: 6, set: { empty: 100 }, text: "up(&empty): empty 99 → 100. The slot is free again." },
      { p: 1, line: 7, text: "The consumer does something with the item, outside the critical region." },
    ],
  },
  "condition variables": {
    source: "Slides 47-49: a one-item buffer (0 means empty). The consumer thread runs first.",
    listings: {
      producer: ["pthread_mutex_lock(&the_mutex);", "while (buffer != 0) pthread_cond_wait(&condp, &the_mutex);", "buffer = i;", "pthread_cond_signal(&condc);", "pthread_mutex_unlock(&the_mutex);"],
      consumer: ["pthread_mutex_lock(&the_mutex);", "while (buffer == 0) pthread_cond_wait(&condc, &the_mutex);", "buffer = 0;", "pthread_cond_signal(&condp);", "pthread_mutex_unlock(&the_mutex);"],
    },
    procs: [{ name: "producer", code: "producer" }, { name: "consumer", code: "consumer" }],
    vars: { the_mutex: "unlocked", buffer: 0, "waiting on condc": "nobody", "waiting on condp": "nobody" },
    steps: [
      { p: 1, line: 1, set: { the_mutex: "consumer" }, text: "The consumer locks the_mutex: exclusive access to buffer." },
      { p: 1, line: 2, set: { the_mutex: "unlocked", "waiting on condc": "consumer" }, st: { 1: "sleep" }, text: "buffer == 0, so pthread_cond_wait releases the mutex and puts the consumer to sleep on condc.",
        ask: ["buffer is 0, so the consumer calls pthread_cond_wait(&condc, &the_mutex). What does it do?", "Releases the mutex and sleeps", ["Sleeps holding the mutex", "Then the producer could never lock the mutex to fill the buffer. cond_wait releases it."]] },
      { p: 0, line: 1, set: { the_mutex: "producer" }, text: "The producer locks the_mutex. It is free because the waiting consumer released it." },
      { p: 0, line: 2, text: "buffer is 0, so the producer does not wait." },
      { p: 0, line: 3, set: { buffer: 1 }, text: "buffer = 1: the producer puts its first item in." },
      { p: 0, line: 4, set: { "waiting on condc": "nobody" }, st: { 1: "ready" }, text: "pthread_cond_signal(&condc) wakes the consumer. It cannot continue until it gets the mutex back." },
      { p: 0, line: 5, set: { the_mutex: "unlocked" }, text: "The producer unlocks the_mutex." },
      { p: 1, line: 2, set: { the_mutex: "consumer" }, text: "The consumer returns from pthread_cond_wait holding the mutex again, and retests: buffer == 0 is false now." },
      { p: 1, line: 3, set: { buffer: 0 }, text: "buffer = 0: the item is taken out." },
      { p: 1, line: 4, text: "Nobody waits on condp, so this signal is lost. Condition variables have no memory. It does no harm here: the producer checks buffer before it ever waits.",
        ask: ["The consumer signals condp, but the producer is not waiting on it. What happens to the signal?", "It is lost", ["It is saved for the producer's next wait", "Condition variables, unlike semaphores, have no memory."]] },
      { p: 1, line: 5, set: { the_mutex: "unlocked" }, text: "The consumer unlocks the_mutex." },
    ],
  },
  "monitor": {
    source: "Slides 56-59: the Java monitor our_monitor, N = 100, count = 0. The consumer calls remove() first.",
    view: "buffer", N: 100, bufVar: "count",
    listings: {
      "insert (producer)": ["public synchronized void insert(int val) {", "    if (count == N) go_to_sleep();", "    buffer [hi] = val;", "    hi = (hi + 1) % N;", "    count = count + 1;", "    if (count == 1) notify();", "}"],
      "remove (consumer)": ["public synchronized int remove() {", "    if (count == 0) go_to_sleep();", "    val = buffer [lo];", "    lo = (lo + 1) % N;", "    count = count - 1;", "    if (count == N - 1) notify();", "    return val;"],
    },
    procs: [{ name: "producer", code: "insert (producer)" }, { name: "consumer", code: "remove (consumer)" }],
    vars: { "inside the monitor": "nobody", count: 0, lo: 0, hi: 0 },
    steps: [
      { p: 1, line: 1, set: { "inside the monitor": "consumer" }, text: "The consumer calls remove(). The method is synchronized, so the consumer is now the one process active in the monitor." },
      { p: 1, line: 2, set: { "inside the monitor": "nobody" }, st: { 1: "sleep" }, text: "count == 0, so the consumer goes to sleep. wait() leaves the monitor, and the consumer really is asleep now." },
      { p: 0, line: 1, set: { "inside the monitor": "producer" }, text: "The producer calls insert() and enters the monitor.",
        ask: ["Could the producer have entered insert() between the consumer's test of count and its wait()?", "No", ["Yes", "Only one process can be active in a monitor at any instant. The producer is kept out until the consumer's wait is finished."]] },
      { p: 0, line: 3, text: "buffer[0] = val." },
      { p: 0, line: 4, set: { hi: 1 }, text: "hi = (0 + 1) % 100 = 1: the slot to place the next item in." },
      { p: 0, line: 5, set: { count: 1 }, text: "count = 0 + 1 = 1." },
      { p: 0, line: 6, st: { 1: "ready" }, text: "count == 1, so notify() wakes the consumer. The signal is not lost: the consumer is truly waiting." },
      { p: 0, line: 7, set: { "inside the monitor": "nobody" }, st: { 0: "done" }, text: "insert() returns and the producer leaves the monitor." },
      { p: 1, line: 3, set: { "inside the monitor": "consumer" }, text: "The consumer re-enters the monitor after its wait and fetches buffer[0]." },
      { p: 1, line: 4, set: { lo: 1 }, text: "lo = (0 + 1) % 100 = 1: the slot to fetch the next item from." },
      { p: 1, line: 5, set: { count: 0 }, text: "count = 1 − 1 = 0." },
      { p: 1, line: 7, set: { "inside the monitor": "nobody" }, st: { 1: "done" }, text: "count is 0, not N − 1 = 99, so there is no notify. remove() returns the item and the consumer leaves the monitor." },
    ],
  },
  "barrier": {
    source: "Slides 67-68: four processes A, B, C and D. No process may start phase 2 until all four finish phase 1.",
    listings: { "A, B, C and D": ["compute_phase_1();", "pthread_barrier_wait(&barrier);   /* count = 4 */", "compute_phase_2();"] },
    procs: [{ name: "A", code: "A, B, C and D" }, { name: "B", code: "A, B, C and D" }, { name: "C", code: "A, B, C and D" }, { name: "D", code: "A, B, C and D" }],
    vars: { "arrived at barrier": 0, count: 4 },
    steps: [
      { p: 0, line: 1, at: { 1: 1, 2: 1, 3: 1 }, st: { 1: "run", 2: "run", 3: "run" }, text: "(a) All four processes compute phase 1, approaching the barrier." },
      { p: 0, line: 2, set: { "arrived at barrier": 1 }, st: { 0: "sleep" }, text: "A reaches the barrier first and blocks: 1 of 4 have arrived." },
      { p: 1, line: 2, set: { "arrived at barrier": 2 }, st: { 1: "sleep" }, text: "B arrives and blocks: 2 of 4." },
      { p: 3, line: 2, set: { "arrived at barrier": 3 }, st: { 3: "sleep" }, text: "(b) D arrives and blocks: 3 of 4. All processes but one are blocked at the barrier; C is slow." },
      { p: 2, line: 2, set: { "arrived at barrier": 4 }, st: { 0: "ready", 1: "ready", 3: "ready" }, text: "(c) C, the last process, arrives at the barrier, so all of them are let through.",
        ask: ["A, B and D wait at the barrier. C arrives. What happens?", "All four are let through", ["Only C passes", "The barrier releases everyone once the count of arrivals reaches 4."], ["C blocks like the others", "C is the fourth arrival, so the count is reached."]] },
      { p: 2, line: 3, at: { 0: 3, 1: 3, 3: 3 }, set: { "arrived at barrier": 0 }, st: { 0: "phase2", 1: "phase2", 2: "phase2", 3: "phase2" }, text: "All four processes start phase 2 together." },
    ],
  },
  "readers and writers": {
    source: "Slides 73-76: mutex = 1 (guards rc), db = 1 (guards the database), rc = 0 readers.",
    listings: {
      reader: ["down(&mutex);", "rc = rc + 1;", "if (rc == 1) down(&db);", "up(&mutex);", "read_data_base();", "down(&mutex);", "rc = rc - 1;", "if (rc == 0) up(&db);", "up(&mutex);", "use_data_read();"],
      writer: ["think_up_data();", "down(&db);", "write_data_base();", "up(&db);"],
    },
    procs: [{ name: "Reader 1", code: "reader" }, { name: "Reader 2", code: "reader" }, { name: "Writer", code: "writer" }],
    vars: { mutex: 1, db: 1, rc: 0 },
    steps: [
      { p: 0, line: 1, set: { mutex: 0 }, text: "Reader 1: down(&mutex), mutex 1 → 0. It has exclusive access to rc." },
      { p: 0, line: 2, set: { rc: 1 }, text: "rc = 0 + 1 = 1: one reader now." },
      { p: 0, line: 3, set: { db: 0 }, text: "rc == 1, so Reader 1 is the first reader: down(&db), db 1 → 0." },
      { p: 1, line: 1, st: { 1: "sleep" }, text: "mutex = 0, so Reader 2's down(&mutex) sleeps.",
        ask: ["mutex is 0. Reader 2 calls down(&mutex). What happens?", "Reader 2 sleeps", ["Reader 2 continues", "down on a semaphore that is 0 sleeps until someone calls up."]] },
      { p: 2, line: 2, st: { 2: "sleep" }, text: "db = 0, so the writer's down(&db) sleeps.",
        ask: ["db is 0. The writer calls down(&db). What happens?", "The writer sleeps", ["The writer writes", "A reader holds db; nobody may write while anyone reads."]] },
      { p: 0, line: 4, set: { mutex: 1 }, st: { 1: "ready" }, text: "Reader 1: up(&mutex), mutex 0 → 1. Reader 2, sleeping on mutex, is woken." },
      { p: 1, line: 1, set: { mutex: 0 }, text: "Reader 2 completes down(&mutex): mutex 1 → 0." },
      { p: 1, line: 2, set: { rc: 2 }, text: "rc = 1 + 1 = 2." },
      { p: 1, line: 3, text: "rc is 2, not 1, so Reader 2 does not touch db. Only the first reader locks it.",
        ask: ["rc is 2. Does Reader 2 call down(&db)?", "No", ["Yes", "Only the first reader (rc == 1) locks db. Later readers come straight in."]] },
      { p: 1, line: 4, set: { mutex: 1 }, text: "Reader 2: up(&mutex), mutex 0 → 1." },
      { p: 1, line: 5, at: { 0: 5 }, st: { 0: "read", 1: "read" }, text: "Both readers are in the database at once. The writer still sleeps on db." },
      { p: 0, line: [6, 9], set: { rc: 1 }, st: { 0: "done" }, text: "Reader 1 finishes: down(&mutex), rc = 1, rc is not 0 so no up(&db), up(&mutex)." },
      { p: 1, line: [6, 7], set: { rc: 0 }, st: { 1: "run" }, text: "Reader 2 finishes: down(&mutex), rc = 1 − 1 = 0." },
      { p: 1, line: 8, set: { db: 1 }, st: { 2: "ready" }, text: "rc == 0: Reader 2 is the last reader, so up(&db) wakes the writer.",
        ask: ["rc is now 0. What does Reader 2's up(&db) do?", "Wakes the writer", ["Nothing, the writer has given up", "The writer is asleep on db, and up wakes a sleeper."]] },
      { p: 2, line: 2, set: { db: 0 }, st: { 1: "done" }, text: "The writer completes down(&db): db 1 → 0." },
      { p: 2, line: 3, st: { 2: "write" }, text: "The writer updates the database alone." },
      { p: 2, line: 4, set: { db: 1 }, st: { 2: "done" }, text: "up(&db): db 0 → 1. The database is free." },
    ],
  },
  "dining philosophers, nonsolution": {
    source: "Slide 79: each philosopher takes the left fork (fork i), then the right fork (fork (i+1) % 5).",
    view: "table", hide: [],
    listings: { "philosopher(i)": ["think();", "take_fork(i);", "take_fork((i+1) % N);", "eat();", "put_fork(i);", "put_fork((i+1) % N);"] },
    procs: [0, 1, 2, 3, 4].map((i) => ({ name: `P${i}`, code: "philosopher(i)" })),
    vars: { fork: ["–", "–", "–", "–", "–"] },
    steps: [
      { p: 0, line: 2, set: { "fork[0]": "P0" }, text: "Philosopher 0 takes its left fork, fork 0." },
      { p: 1, line: 2, set: { "fork[1]": "P1" }, text: "Philosopher 1 takes fork 1." },
      { p: 2, line: 2, set: { "fork[2]": "P2" }, text: "Philosopher 2 takes fork 2." },
      { p: 3, line: 2, set: { "fork[3]": "P3" }, text: "Philosopher 3 takes fork 3." },
      { p: 4, line: 2, set: { "fork[4]": "P4" }, text: "Philosopher 4 takes fork 4. Every fork is now in someone's left hand." },
      { p: 0, line: 3, st: { 0: "sleep" }, text: "Philosopher 0 reaches for fork (0 + 1) % 5 = 1. Philosopher 1 holds it, so philosopher 0 waits.",
        ask: ["Philosopher 0 reaches for its right fork, (0 + 1) % 5 = 1. Who holds it?", "Philosopher 1", ["Nobody", "Philosopher 1 took fork 1 as its own left fork."]] },
      { p: 4, line: 3, at: { 1: 3, 2: 3, 3: 3 }, st: { 1: "sleep", 2: "sleep", 3: "sleep", 4: "sleep" }, text: "The same happens to all five: each waits for a fork its neighbour will never put down. Nobody eats, ever: a deadlock.",
        ask: ["Philosophers 1 to 4 reach for their right forks. How many of them get one?", "None", ["One", "Each right fork is the left fork of the next philosopher, and all five are taken."]] },
    ],
  },
  "dining philosophers, solution": {
    source: "Slides 80-82: state[i] is THINKING, HUNGRY or EATING; mutex = 1; s[i] = 0. A philosopher eats only if neither neighbour is eating.",
    view: "table",
    listings: { "take_forks(i) and put_forks(i)": [
      "down(&mutex);  state[i] = HUNGRY;", "test(i);   /* EATING if neither neighbour eats */", "up(&mutex);", "down(&s[i]);   /* block if forks not acquired */", "eat();",
      "down(&mutex);  state[i] = THINKING;", "test(LEFT);  test(RIGHT);", "up(&mutex);",
    ] },
    procs: [0, 1, 2, 3, 4].map((i) => ({ name: `P${i}`, code: "take_forks(i) and put_forks(i)" })),
    vars: { state: ["THINKING", "THINKING", "THINKING", "THINKING", "THINKING"], s: [0, 0, 0, 0, 0], mutex: 1 },
    steps: [
      { p: 0, line: 1, set: { "state[0]": "HUNGRY", mutex: 0 }, text: "Philosopher 0 gets hungry: down(&mutex), state[0] = HUNGRY." },
      { p: 0, line: 2, set: { "state[0]": "EATING", "s[0]": 1 }, text: "test(0): neighbours 4 and 1 are THINKING, so state[0] = EATING and up(&s[0]).",
        ask: ["test(0): philosopher 0 is HUNGRY and neighbours 4 and 1 are THINKING. Does it get the forks?", "Yes", ["No", "test needs only that neither neighbour is EATING."]] },
      { p: 0, line: [3, 5], set: { mutex: 1, "s[0]": 0 }, st: { 0: "eat" }, text: "up(&mutex); down(&s[0]) passes straight through because test already raised s[0]. Philosopher 0 eats." },
      { p: 1, line: 1, set: { "state[1]": "HUNGRY", mutex: 0 }, text: "Philosopher 1 gets hungry: state[1] = HUNGRY." },
      { p: 1, line: 2, text: "test(1): its LEFT neighbour, philosopher 0, is EATING, so nothing changes.",
        ask: ["test(1): philosopher 1's left neighbour, 0, is EATING. Does philosopher 1 get the forks?", "No", ["Yes", "A philosopher eats only if neither neighbour is eating."]] },
      { p: 1, line: [3, 4], set: { mutex: 1 }, st: { 1: "sleep" }, text: "up(&mutex), then down(&s[1]): s[1] is 0, so philosopher 1 blocks." },
      { p: 2, line: [1, 5], set: { "state[2]": "EATING" }, st: { 2: "eat" }, text: "Philosopher 2 gets hungry. Neighbour 1 is HUNGRY and neighbour 3 THINKING; neither eats, so philosopher 2 eats.",
        ask: ["Philosopher 2's neighbours are 1 (HUNGRY) and 3 (THINKING). Can philosopher 2 eat?", "Yes", ["No", "test checks only for EATING neighbours. Hungry is not eating."]] },
      { p: 0, line: 6, set: { "state[0]": "THINKING", mutex: 0 }, st: { 0: "run" }, text: "Philosopher 0 finishes: down(&mutex), state[0] = THINKING." },
      { p: 0, line: [7, 8], set: { mutex: 1 }, st: { 0: "done" }, text: "test(4): 4 is THINKING, not hungry. test(1): 1 is HUNGRY but its RIGHT neighbour, 2, is EATING. Nobody new eats.",
        ask: ["Philosopher 0 puts its forks down and runs test(1). Can philosopher 1 eat now?", "No, philosopher 2 is eating", ["Yes", "Philosopher 1 needs both neighbours not eating, and 2 still eats."]] },
      { p: 2, line: [6, 7], set: { "state[2]": "THINKING", "state[1]": "EATING", "s[1]": 1 }, st: { 2: "done", 1: "ready" }, text: "Philosopher 2 finishes. test(1): neighbours 0 and 2 are both THINKING now, so state[1] = EATING and up(&s[1]) wakes philosopher 1." },
      { p: 1, line: [4, 5], set: { "s[1]": 0 }, st: { 1: "eat" }, text: "Philosopher 1's down(&s[1]) completes and it eats. Nobody waited forever." },
    ],
  },
  "pipe, parent to child": {
    source: "Part 8 slides 14-15: the pipe is made before fork(), so both processes inherit both ends. The parent writes, the child reads.",
    start: ["ready", "new"],
    listings: {
      parent: ["pipe(pipefd);", "pid = fork();", "close(pipefd[0]);   /* parent never reads */", "write(pipefd[1], message, strlen(message) + 1);", "close(pipefd[1]);", "wait(NULL);"],
      child: ["close(pipefd[1]);   /* child never writes */", "num_bytes = read(pipefd[0], buffer, BUFFER_SIZE);", "printf(\"Child: Received message from parent: %s\\n\", buffer);", "close(pipefd[0]);", "exit(EXIT_SUCCESS);"],
    },
    procs: [{ name: "parent", code: "parent" }, { name: "child", code: "child" }],
    vars: { "pipe holds": "–", "parent's ends": "–", "child's ends": "–", num_bytes: "–" },
    steps: [
      { p: 0, line: 1, set: { "pipe holds": "nothing", "parent's ends": "fd[0] fd[1]" }, text: "pipe() makes one pipe and two descriptors: pipefd[0] reads, pipefd[1] writes (3 and 4 in a fresh process)." },
      { p: 0, line: 2, set: { "child's ends": "fd[0] fd[1]" }, st: { 1: "ready" }, text: "fork() copies the parent, open descriptors included. Both processes now hold both ends of the same pipe (slide 14, top).",
        ask: ["After fork(), which ends of the pipe does the child hold?", "Both fd[0] and fd[1]", ["None: the parent made the pipe", "fork copies every open file descriptor, so the child inherits both ends."], ["Only fd[0]", "Nothing is closed yet. Each side closes the end it does not use next."]] },
      { p: 1, line: 1, set: { "child's ends": "fd[0]" }, text: "The child closes its write end. It will only read." },
      { p: 1, line: 2, st: { 1: "sleep" }, text: "The pipe is empty and a write end is still open (the parent's), so read() blocks the child.",
        ask: ["The child calls read() on the empty pipe while the parent still holds fd[1]. What happens?", "The child blocks until data arrives", ["read returns 0", "read returns 0 only when the pipe is empty and every write end is closed."], ["read returns −1", "An empty pipe is not an error. The reader waits."]] },
      { p: 0, line: 3, set: { "parent's ends": "fd[1]" }, text: "The parent closes its read end (slide 14, bottom: the crossed-out fd[0]). Data can now flow one way only, parent to child." },
      { p: 0, line: 4, set: { "pipe holds": "\"Hello from parent!\\0\" (19 bytes)" }, st: { 1: "ready" }, text: "write() puts strlen(\"Hello from parent!\") + 1 = 18 + 1 = 19 bytes into the pipe, the '\\0' included. The blocked child is woken." },
      { p: 1, line: 2, set: { "pipe holds": "nothing", num_bytes: 19 }, text: "The child's read() returns 19. Reading takes the bytes out of the pipe." },
      { p: 1, line: 3, text: "The child prints: Child: Received message from parent: Hello from parent!" },
      { p: 0, line: 5, set: { "parent's ends": "none" }, text: "The parent closes its write end. A reader that came back for more would now get 0 (end of file)." },
      { p: 0, line: 6, st: { 0: "sleep" }, text: "wait(NULL) blocks the parent until the child exits." },
      { p: 1, line: 4, set: { "child's ends": "none" }, text: "The child closes its read end." },
      { p: 1, line: 5, st: { 1: "done", 0: "ready" }, text: "The child exits, which wakes the parent's wait()." },
      { p: 0, line: 6, st: { 0: "done" }, text: "wait() returns and the parent exits." },
    ],
  },
  "message queue": {
    source: "Part 8 slides 38-39: ./ww sends five typed lines, then ./rr receives them. The slides show the terminals and ipcs -q, not the code; the listings are a sketch of the System V calls.",
    start: ["ready", "new"],
    listings: {
      "./ww (sender)": ["qid = msgget(key, 0666 | IPC_CREAT);", "fgets(msg.text, MAX, stdin);   /* \"end\" stops */", "msgsnd(qid, &msg, strlen(msg.text) + 1, 0);", "return 0;"],
      "./rr (receiver)": ["qid = msgget(key, 0666 | IPC_CREAT);", "msgrcv(qid, &msg, MAX, 0, 0);   /* oldest out */", "printf(\"received: \\\"%s\\\"\\n\", msg.text);", "msgctl(qid, IPC_RMID, NULL);   /* delete it */"],
    },
    procs: [{ name: "./ww", code: "./ww (sender)" }, { name: "./rr", code: "./rr (receiver)" }],
    vars: { queue: [], messages: 0, "used-bytes": 0, "queue exists": "no" },
    steps: [
      { p: 0, line: 1, set: { "queue exists": "yes, msqid 1" }, text: "msgget with IPC_CREAT makes a queue for the key (or finds the existing one) and returns its id. ipcs -q now lists msqid 1, empty." },
      { p: 0, line: [2, 3], set: { queue: ["MSG 1"], messages: 1, "used-bytes": 7 }, text: "The user types MSG 1. msgsnd adds it: \"MSG 1\\n\" is 6 characters, + '\\0' = 7 bytes." },
      { p: 0, line: [2, 3], set: { queue: ["MSG 1", "MSG 2"], messages: 2, "used-bytes": 14 }, text: "MSG 2 goes in behind it." },
      { p: 0, line: [2, 3], set: { queue: ["MSG 1", "MSG 2", "MSG 3"], messages: 3, "used-bytes": 21 }, text: "MSG 3. Nobody is receiving yet; the messages wait in the queue.",
        ask: ["No receiver is running. Where are MSG 1 to MSG 3?", "In the queue, in the kernel", ["Lost", "A message queue keeps messages until someone removes them."], ["In the sender's memory", "msgsnd copied them into the queue. The sender's buffer is reused for the next line."]] },
      { p: 0, line: [2, 3], set: { queue: ["MSG 1", "MSG 2", "MSG 3", "MSG 4"], messages: 4, "used-bytes": 28 }, text: "MSG 4." },
      { p: 0, line: [2, 3], set: { queue: ["MSG 1", "MSG 2", "MSG 3", "MSG 4", "MSG 5"], messages: 5, "used-bytes": 35 }, text: "MSG 5. ipcs -q: used-bytes 35, messages 5 (slide 38): 5 × 7 = 35." },
      { p: 0, line: [2, 4], st: { 0: "done" }, text: "The user types end and ./ww exits. The queue does not go with it.",
        ask: ["./ww has exited. What does ipcs -q show now?", "msqid 1 with 5 messages, 35 bytes", ["No queue", "A System V queue lives in the kernel until msgctl(IPC_RMID) deletes it."], ["msqid 1 with 0 messages", "Only msgrcv removes messages."]] },
      { p: 1, line: 1, st: { 1: "run" }, text: "./rr starts. msgget with the same key finds the same queue, msqid 1." },
      { p: 1, line: [2, 3], set: { queue: ["MSG 2", "MSG 3", "MSG 4", "MSG 5"], messages: 4, "used-bytes": 28 }, text: "msgrcv removes the oldest message: received: \"MSG 1\".",
        ask: ["Which message does the first msgrcv (type 0) return?", "MSG 1", ["MSG 5", "Messages come out in the order they went in."]] },
      { p: 1, line: [2, 3], set: { queue: ["MSG 3", "MSG 4", "MSG 5"], messages: 3, "used-bytes": 21 }, text: "received: \"MSG 2\"" },
      { p: 1, line: [2, 3], set: { queue: ["MSG 4", "MSG 5"], messages: 2, "used-bytes": 14 }, text: "received: \"MSG 3\"" },
      { p: 1, line: [2, 3], set: { queue: ["MSG 5"], messages: 1, "used-bytes": 7 }, text: "received: \"MSG 4\"" },
      { p: 1, line: [2, 3], set: { queue: [], messages: 0, "used-bytes": 0 }, text: "received: \"MSG 5\". ipcs -q: msqid 1, used-bytes 0, messages 0 (slide 39). Empty, but it still exists." },
      { p: 1, line: 4, set: { "queue exists": "no" }, st: { 1: "done" }, text: "msgctl(qid, IPC_RMID, NULL) deletes the queue. Only now does ipcs -q stop listing it." },
    ],
  },
  "signals: handler, SIG_IGN, SIG_DFL": {
    source: "Part 8 slides 50-52: one program run three times, with line 11 set to user_proc, SIG_IGN, then SIG_DFL. The signals come from a second terminal.",
    listings: {
      "./a.out": ["pid = getpid();", "signal(SIGINT, disposition);   /* line 11 on the slides */", "while (1) {", "    printf(\"pid = %d\\n\", pid);  printf(\"First example!\\n\");", "    sleep(1);", "}", "void user_proc(int signum) {", "    printf(\"\\nThe caught signal number is %d. \\n\", signum);", "    exit(1);"],
      "other terminal": ["kill -s SIGINT 1121", "kill -2 1680", "kill -9 1680", "kill -2 1813"],
    },
    procs: [{ name: "a.out", code: "./a.out" }, { name: "shell", code: "other terminal" }],
    vars: { run: "slide 50", pid: "–", disposition: "default", "signal arriving": "–", "last printed": "–" },
    steps: [
      { p: 0, line: 1, set: { pid: 1121 }, text: "Slide 50. The program reads its own pid, 1121." },
      { p: 0, line: 2, set: { disposition: "user_proc" }, text: "signal(SIGINT, user_proc) installs a handler. Nothing runs yet: this only records what to do when SIGINT arrives." },
      { p: 0, line: [3, 4], set: { "last printed": "pid = 1121 / First example!" }, text: "The loop prints the pid and First example!" },
      { p: 0, line: 5, st: { 0: "sleep" }, text: "sleep(1). Every second it wakes and prints the two lines again." },
      { p: 1, line: 1, set: { "signal arriving": "SIGINT (2)" }, text: "From another terminal: kill -s SIGINT 1121. Pressing Ctrl+C in the program's own terminal sends the same signal.",
        ask: ["SIGINT arrives and the disposition is user_proc. What happens?", "user_proc(2) runs", ["The process ends at once", "That is the default action. Installing a handler replaces it."], ["Nothing", "That is SIG_IGN."]] },
      { p: 0, line: [7, 8], set: { "signal arriving": "–", "last printed": "The caught signal number is 2." }, st: { 0: "run", 1: "ready" }, text: "The kernel cuts the sleep short and runs the handler with signum = 2. It prints The caught signal number is 2." },
      { p: 0, line: 9, st: { 0: "ended" }, text: "exit(1) ends the program. Without the exit, the handler would return and the loop would carry on." },
      { p: 0, line: [1, 2], set: { run: "slide 51", pid: 1680, disposition: "SIG_IGN", "last printed": "–" }, st: { 0: "run", 1: "ready" }, text: "Slide 51. The same program with line 11 changed to signal(SIGINT, SIG_IGN). New run, pid 1680. user_proc is still in the file but never installed." },
      { p: 0, line: [3, 5], set: { "last printed": "pid = 1680 / First example!" }, st: { 0: "sleep" }, text: "It prints and sleeps, as before." },
      { p: 1, line: 2, set: { "signal arriving": "SIGINT (2)" }, text: "kill -2 1680: signal number 2 is SIGINT.",
        ask: ["SIGINT arrives and the disposition is SIG_IGN. What happens?", "Nothing: the signal is discarded", ["user_proc runs", "signal() was given SIG_IGN, so no handler is installed."], ["The process terminates", "That is SIG_DFL."]] },
      { p: 0, line: [3, 5], set: { "signal arriving": "–", "last printed": "pid = 1680 / First example!" }, st: { 0: "sleep", 1: "ready" }, text: "The program keeps printing every second as if nothing happened. Ctrl+C would do nothing either." },
      { p: 1, line: 3, set: { "signal arriving": "SIGKILL (9)" }, text: "kill -9 1680 sends SIGKILL.",
        ask: ["The program ignores SIGINT. Does that protect it from kill -9?", "No: SIGKILL cannot be caught or ignored", ["Yes", "SIG_IGN was set for SIGINT only, and SIGKILL cannot be ignored at all."]] },
      { p: 1, line: 3, set: { "signal arriving": "–", "last printed": "Killed" }, st: { 0: "ended" }, text: "The kernel ends the process without running any of its code. The shell reports Killed." },
      { p: 0, line: [1, 2], set: { run: "slide 52", pid: 1813, disposition: "SIG_DFL", "last printed": "–" }, st: { 0: "run", 1: "ready" }, text: "Slide 52. Line 11 is now signal(SIGINT, SIG_DFL): the default action. New run, pid 1813." },
      { p: 0, line: [3, 5], set: { "last printed": "pid = 1813 / First example!" }, st: { 0: "sleep" }, text: "It prints and sleeps." },
      { p: 1, line: 4, set: { "signal arriving": "SIGINT (2)" }, text: "kill -2 1813.",
        ask: ["SIGINT arrives and the disposition is SIG_DFL. What happens?", "The process terminates", ["user_proc runs", "No handler is installed."], ["Nothing", "That is SIG_IGN. The default for SIGINT is to terminate."]] },
      { p: 1, line: 4, set: { "signal arriving": "–" }, st: { 0: "ended" }, text: "The default action for SIGINT terminates the process. No caught line is printed; the terminal is back at its prompt." },
    ],
  },
  "deadlock, opposite lock order": {
    source: "Part 9 slides 15-16 (Fig. 6-2 b): process B takes the two resources in the opposite order. Both semaphores start at 1.",
    listings: {
      process_A: ["down(&resource_1);", "down(&resource_2);", "use_both_resources( );", "up(&resource_2);", "up(&resource_1);"],
      process_B: ["down(&resource_2);", "down(&resource_1);", "use_both_resources( );", "up(&resource_1);", "up(&resource_2);"],
    },
    procs: [{ name: "A", code: "process_A" }, { name: "B", code: "process_B" }],
    vars: { resource_1: 1, resource_2: 1 },
    steps: [
      { p: 0, line: 1, set: { resource_1: 0 }, text: "Process A acquires resource 1: resource_1 goes from 1 to 0." },
      { p: 1, line: 1, set: { resource_2: 0 }, text: "The scheduler switches to B before A's next line. Process B acquires resource 2.",
        ask: ["B calls down(&resource_2) while A holds only resource 1. What happens?", "B gets resource 2", ["B blocks", "resource_2 is still 1: nobody holds it yet."]] },
      { p: 0, line: 2, st: { 0: "sleep" }, text: "A calls down(&resource_2). It is 0, so A sleeps until B releases it." },
      { p: 1, line: 2, st: { 1: "sleep" }, text: "B calls down(&resource_1). It is 0, so B sleeps too. Each one will now block when trying to acquire the other one. Neither process will ever run again.",
        ask: ["B calls down(&resource_1), which A holds, while A sleeps waiting for resource 2. What happens?", "Deadlock: B sleeps too", ["B gets resource 1", "A holds it and will not release it while it sleeps."], ["A wakes up", "Only an up wakes a sleeper, and neither process can reach its up."]] },
    ],
  },
  "livelock, polite processes": {
    source: "Part 9 slides 99-102 (Fig. 6-16): two processes on two CPUs. try_lock never blocks; on failure each politely releases its lock and waits a fixed time.",
    listings: {
      "process A (CPU 1)": ["acquire_lock(&resource_1);", "while (try_lock(&resource_2) == FAIL) {", "    release_lock(&resource_1);", "    wait_fixed_time();", "    acquire_lock(&resource_1);", "}", "use_both_resources( );"],
      "process B (CPU 2)": ["acquire_lock(&resource_2);", "while (try_lock(&resource_1) == FAIL) {", "    release_lock(&resource_2);", "    wait_fixed_time();", "    acquire_lock(&resource_2);", "}", "use_both_resources( );"],
    },
    procs: [{ name: "A", code: "process A (CPU 1)" }, { name: "B", code: "process B (CPU 2)" }],
    vars: { resource_1: "free", resource_2: "free", "times round the loop": 0 },
    steps: [
      { p: 0, line: 1, set: { resource_1: "A" }, st: { 0: "run", 1: "run" }, text: "Step 1 on CPU 1: A acquires resource 1." },
      { p: 1, line: 1, set: { resource_2: "B" }, text: "Step 1 on CPU 2, at the same moment: B acquires resource 2." },
      { p: 0, line: 2, text: "Step 2: A's try_lock(&resource_2) fails, because B holds it. try_lock returns FAIL instead of blocking.",
        ask: ["A calls try_lock(&resource_2) while B holds resource 2. What happens?", "It returns FAIL and A keeps running", ["A blocks until B releases it", "That is acquire_lock. try_lock never blocks."], ["A gets resource 2", "B holds it."]] },
      { p: 1, line: 2, text: "Step 2 on CPU 2: B's try_lock(&resource_1) fails, because A holds it." },
      { p: 0, line: 3, set: { resource_1: "free" }, text: "Step 3: A politely releases resource 1." },
      { p: 1, line: 3, set: { resource_2: "free" }, text: "B politely releases resource 2, at the same time." },
      { p: 0, line: 4, text: "Step 4: A waits a fixed time." },
      { p: 1, line: 4, text: "B waits the same fixed time." },
      { p: 0, line: 5, set: { resource_1: "A" }, text: "Step 5: A re-acquires resource 1." },
      { p: 1, line: 5, set: { resource_2: "B", "times round the loop": 1 }, text: "B re-acquires resource 2. They are exactly where they started.",
        ask: ["Both waited the same fixed time and took back their first lock. What happens next?", "The same steps again, forever", ["One of them now gets both locks", "Each try_lock fails again, because the other holds that lock again."], ["They deadlock and block", "Neither ever blocks: try_lock just returns FAIL."]] },
      { p: 0, line: [2, 5], set: { "times round the loop": 2 }, text: "Round 2: try_lock fails, release, wait, re-acquire. B does the same on its CPU." },
      { p: 1, line: [2, 5], set: { "times round the loop": 3 }, text: "Round 3, and so on. Neither process is blocked, both are running, yet neither makes progress: livelock. A random wait instead of a fixed one would usually break the tie." },
    ],
  },
};

// ---------- trace ----------
/** Snapshots before each step and after the last: { vars, status, line, changed }. Pure, so it can be checked without a DOM. */
export function buildTrace(pr) {
  const clone = (v) => JSON.parse(JSON.stringify(v));
  let cur = { vars: clone(pr.vars), status: pr.start ? pr.start.slice() : pr.procs.map(() => "ready"), line: pr.procs.map(() => null), changed: [] };
  const snaps = [cur];
  for (const s of pr.steps) {
    const nx = { vars: clone(cur.vars), status: cur.status.slice(), line: cur.line.slice(), changed: [] };
    if (nx.status[s.p] === "ready") { nx.status.forEach((v, k) => { if (v === "run" && k !== s.p) nx.status[k] = "ready"; }); nx.status[s.p] = "run"; }
    if (s.line != null) nx.line[s.p] = Array.isArray(s.line) ? s.line[1] : s.line;
    for (const [k, v] of Object.entries(s.at || {})) nx.line[+k] = v;
    for (const [k, v] of Object.entries(s.set || {})) {
      const m = k.match(/^(.+)\[(\d+)\]$/);
      if (m) { if (!(m[1] in nx.vars)) throw new Error(`unknown variable ${m[1]}`); nx.vars[m[1]][m[2]] = v; nx.changed.push(m[1]); }
      else { if (!(k in nx.vars)) throw new Error(`unknown variable ${k}`); nx.vars[k] = v; nx.changed.push(k); }
    }
    for (const [k, v] of Object.entries(s.st || {})) { if (!STATUS[v]) throw new Error(`unknown status ${v}`); nx.status[+k] = v; }
    snaps.push(nx); cur = nx;
  }
  return snaps;
}

function fmtVal(v) {
  if (Array.isArray(v)) return `[${v.join(", ")}]`;
  return String(v);
}

// ---------- pictures ----------
function drawSpooler(svg, vars, changed) {
  const slots = Object.keys(vars.dir).map(Number);
  const rows = [...slots, Math.max(...slots) + 1];
  svg.setAttribute("viewBox", `0 0 360 ${24 + rows.length * 24}`);
  svg.append(svgEl("text", { x: 150, y: 14, "text-anchor": "middle", "font-size": 11, fill: "var(--ink-dim)" }, "Spooler directory"));
  rows.forEach((k, r) => {
    const y = 22 + r * 24, name = vars.dir[k] ?? "", hot = changed.includes("dir") && (k === 7);
    svg.append(svgEl("rect", { x: 90, y, width: 120, height: 22, fill: hot ? "var(--hl-soft)" : "var(--paper)", stroke: "var(--rule-strong)" }));
    svg.append(svgEl("text", { x: 80, y: y + 15, "text-anchor": "end", "font-size": 11, fill: "var(--ink-dim)" }, String(k)));
    svg.append(svgEl("text", { x: 150, y: y + 15, "text-anchor": "middle", "font-size": 11, fill: /process/.test(name) ? "var(--red)" : "var(--ink)" }, name));
    if (vars.out === k) svg.append(svgEl("text", { x: 220, y: y + 15, "font-size": 11, fill: "var(--blue)" }, `← out = ${k}`));
    if (vars.in === k) svg.append(svgEl("text", { x: 220, y: y + 15, "font-size": 11, fill: changed.includes("in") ? "var(--hl)" : "var(--green)" }, `← in = ${k}`));
  });
}
function drawBuffer(svg, vars, pr) {
  const n = vars[pr.bufVar || "count"], N = pr.N || 100;
  svg.setAttribute("viewBox", "0 0 360 52");
  svg.append(svgEl("text", { x: 20, y: 14, "font-size": 11, fill: "var(--ink-dim)" }, `Buffer: ${n} of ${N} slots full`));
  svg.append(svgEl("rect", { x: 20, y: 22, width: 320, height: 18, fill: "var(--paper)", stroke: "var(--rule-strong)" }));
  const w = 320 * Math.min(1, n / N);
  if (n > 0) svg.append(svgEl("rect", { x: 20, y: 22, width: Math.max(6, w), height: 18, fill: "var(--hl)" }));
}
function drawTable(svg, vars, snap, pr) {
  svg.setAttribute("viewBox", "0 0 360 220");
  const cx = 180, cy = 110, ang = (i) => ((-90 + i * 72) * Math.PI) / 180;
  svg.append(svgEl("circle", { cx, cy, r: 62, fill: "var(--paper-2)", stroke: "var(--rule)" }));
  const st = (i) => (vars.state ? vars.state[i] : snap.status[i] === "eat" ? "EATING" : "THINKING");
  // fork k lies between philosopher k-1 and philosopher k (it is philosopher k's left fork)
  for (let k = 0; k < 5; k++) {
    let holder = vars.fork ? vars.fork[k] : null;
    if (!vars.fork) for (const i of [k, (k + 4) % 5]) if (st(i) === "EATING") holder = `P${i}`;
    let a = ang(k) - (36 * Math.PI) / 180;
    if (holder && holder !== "–") { const h = +holder.slice(1); a = ang(h) + (h === k ? -1 : 1) * (14 * Math.PI) / 180; }
    const r1 = 30, r2 = 52;
    svg.append(svgEl("line", { x1: cx + r1 * Math.cos(a), y1: cy + r1 * Math.sin(a), x2: cx + r2 * Math.cos(a), y2: cy + r2 * Math.sin(a), stroke: holder && holder !== "–" ? PCOL[+holder.slice(1)] : "var(--ink-dim)", "stroke-width": 3, "stroke-linecap": "round" }));
  }
  for (let i = 0; i < 5; i++) {
    const a = ang(i), x = cx + 84 * Math.cos(a), y = cy + 84 * Math.sin(a), s = st(i);
    const fill = s === "EATING" ? "var(--green-soft)" : s === "HUNGRY" ? "var(--hl-soft)" : "var(--paper)";
    const asleep = snap.status[i] === "sleep";
    svg.append(svgEl("circle", { cx: x, cy: y, r: 20, fill, stroke: asleep ? "var(--red)" : PCOL[i], "stroke-width": asleep ? 2.5 : 1.5, "stroke-dasharray": asleep ? "4 3" : "" }));
    svg.append(svgEl("text", { x, y: y + 4, "text-anchor": "middle", "font-size": 12, "font-weight": 600, fill: "var(--ink)" }, `P${i}`));
    const lab = vars.state ? s.toLowerCase() : asleep ? "waiting" : "";
    if (lab) svg.append(svgEl("text", { x, y: y + (y > cy ? 34 : -26), "text-anchor": "middle", "font-size": 10, fill: "var(--ink-dim)" }, lab));
    svg.append(svgEl("circle", { cx: cx + 44 * Math.cos(a), cy: cy + 44 * Math.sin(a), r: 9, fill: "var(--paper)", stroke: "var(--rule-strong)" }));
  }
}

// ---------- widget ----------
function shuffled(opts, seed) {
  const a = opts.slice();
  let x = seed * 9301 + 49297;
  for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function syncTracePlay(box, cfg) {
  let name = PRESETS[cfg.preset] ? cfg.preset : "lock variable";
  let pr = PRESETS[name], snaps = buildTrace(pr), pb = null;
  box.append(el("h4", null, cfg.title || "Step the processes, watch the shared variables"));
  const sel = document.createElement("select");
  for (const k of Object.keys(PRESETS)) { const o = el("option", null, k); o.value = k; if (k === name) o.selected = true; sel.append(o); }
  const prow = el("div", "unit-row");
  sty(sel, "max-width:100%");
  prow.append(el("label", null, "scenario"), sel);
  const pcheck = el("label", "playback-check");
  const cb = document.createElement("input");
  cb.type = "checkbox"; cb.checked = !!cfg.predict;
  pcheck.append(cb, " Predict each key step before it runs");
  const chips = sty(el("div"), "display:flex;flex-wrap:wrap;gap:6px;margin:8px 0");
  const panes = sty(el("div"), "display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;align-items:start");
  const right = sty(el("div"), "min-width:0");
  const varsBox = sty(el("div"), "display:grid;grid-template-columns:auto 1fr;gap:2px 10px;font-family:var(--mono);font-size:12px;background:var(--paper);border:1px solid var(--rule);border-radius:6px;padding:6px 8px");
  const svg = svgEl("svg", { viewBox: "0 0 360 60", class: "curve-svg net-svg", role: "img" });
  sty(svg, "margin:6px 0 0;max-width:420px;display:block");
  const warn = sty(el("div"), "color:var(--red);font-weight:600;font-size:13px;margin-top:6px");
  right.append(varsBox, svg, warn);
  const caption = el("p", "playback-caption");
  caption.setAttribute("aria-live", "polite");
  const ask = el("div", "viz-btn-row playback-ask");
  ask.hidden = true;
  box.append(prow, pcheck, chips, panes, caption, ask);

  // predict state: steps with an ask hold the playback until answered
  const P = { answered: new Set(), first: 0, asked: 0, wrong: null, missed: false };
  const asks = () => pr.steps.map((s, i) => (s.ask ? i : -1)).filter((i) => i >= 0);
  const nextAsk = () => (cb.checked ? asks().find((i) => !P.answered.has(i)) : undefined);
  const limit = () => { const k = nextAsk(); return k == null ? pr.steps.length : k; };

  let listingEls = {};
  function build() {
    panes.innerHTML = ""; listingEls = {};
    for (const [title, lines] of Object.entries(pr.listings)) {
      const wrap = sty(el("div"), "min-width:0");
      const users = pr.procs.filter((p) => p.code === title).map((p) => p.name).join(", ");
      wrap.append(sty(el("div", null, title === users ? title : `${title}  ·  ${users}`), "font-size:11px;color:var(--ink-dim);margin:0 0 2px"));
      const code = sty(el("div"), "background:var(--paper);border:1px solid var(--rule);border-radius:6px;font-family:var(--mono);font-size:12px;line-height:1.5;padding:4px 0");
      const rows = lines.map((t, k) => {
        const row = sty(el("div"), "display:flex;gap:6px;padding:0 8px 0 0;border-left:3px solid transparent");
        const no = sty(el("span", null, String(k + 1)), "width:1.8em;flex-shrink:0;text-align:right;color:var(--ink-dim);user-select:none");
        const marks = sty(el("span"), "display:flex;gap:1px;flex-shrink:0;min-width:26px");
        row.append(no, marks, sty(el("span", null, t), "white-space:pre-wrap;word-break:break-word;min-width:0;color:var(--ink-2)"));
        code.append(row);
        return { row, marks };
      });
      wrap.append(code);
      panes.append(wrap);
      listingEls[title] = rows;
    }
    panes.append(right);
  }
  function frame(pos) {
    const N = pr.steps.length, k = nextAsk();
    const asking = k != null && Math.abs(pos - k) < 1e-6;
    const s = asking ? k : Math.ceil(pos - 1e-9) - 1;
    const step = s >= 0 ? pr.steps[s] : null, snap = asking ? snaps[k] : snaps[s + 1];
    // listings
    for (const rows of Object.values(listingEls)) rows.forEach(({ row, marks }) => { row.style.background = ""; row.style.borderLeftColor = "transparent"; marks.innerHTML = ""; });
    if (step && step.line != null) {
      const rows = listingEls[pr.procs[step.p].code], L = Array.isArray(step.line) ? step.line : [step.line, step.line];
      for (let j = L[0]; j <= L[1]; j++) if (rows[j - 1]) { rows[j - 1].row.style.background = "var(--hl-soft)"; rows[j - 1].row.style.borderLeftColor = PCOL[step.p % PCOL.length]; }
    }
    pr.procs.forEach((p, i) => {
      const ln = snap.line[i];
      if (ln == null) return;
      const rows = listingEls[p.code];
      if (rows[ln - 1]) rows[ln - 1].marks.append(sty(el("span", null, p.name.replace(/^Reader /, "R").replace(/^producer$/, "P").replace(/^consumer$/, "C").replace(/^Writer$/, "W")), `font-size:9.5px;padding:0 3px;border-radius:3px;background:${PCOL[i % PCOL.length]};color:#10141c;line-height:1.5`));
    });
    // chips
    chips.innerHTML = "";
    pr.procs.forEach((p, i) => {
      const [lab, col] = STATUS[snap.status[i]];
      const acting = step && step.p === i && !asking;
      const c = sty(el("span"), `display:inline-flex;gap:6px;align-items:center;font-size:12px;padding:2px 8px;border-radius:999px;border:1.5px solid ${acting ? "var(--hl)" : "var(--rule)"};background:var(--paper)`);
      c.append(sty(el("span", null, p.name), `font-weight:600;color:${PCOL[i % PCOL.length]}`), sty(el("span", null, lab), `color:${col}`));
      chips.append(c);
    });
    // variables
    varsBox.innerHTML = "";
    const hide = new Set(pr.hide || (pr.view === "spooler" ? ["dir"] : []));
    for (const [key, v] of Object.entries(snap.vars)) {
      if (hide.has(key)) continue;
      const hot = !asking && s >= 0 && snap.changed.includes(key);
      varsBox.append(sty(el("span", null, key), "color:var(--ink-dim)"), sty(el("span", null, fmtVal(v)), hot ? "background:var(--hl-soft);color:var(--ink);font-weight:600;border-radius:3px;padding:0 3px;justify-self:start" : "color:var(--ink)"));
    }
    // picture
    svg.innerHTML = "";
    svg.style.display = pr.view ? "block" : "none";
    if (pr.view === "spooler") drawSpooler(svg, snap.vars, asking ? [] : snap.changed);
    else if (pr.view === "buffer") drawBuffer(svg, snap.vars, pr);
    else if (pr.view === "table") drawTable(svg, snap.vars, snap, pr);
    const inCR = snap.status.filter((v) => v === "cr").length;
    setText(warn, inCR > 1 ? "Two processes are in their critical regions at the same time." : "");
    // caption and question
    let text;
    if (asking) text = `Step ${k + 1} of ${N}. ${step.ask[0]}`;
    else if (s < 0) text = `${pr.source} Press Play, or step forward one action at a time.`;
    else text = step.text + (s === N - 1 && pos >= N - 1e-9 && P.asked ? ` ${P.first} of ${P.asked} right on the first try.` : "");
    setText(caption, text);
    renderAsk(asking ? k : null);
  }
  let askKey = "";
  function renderAsk(k) {
    const key = k == null ? "" : `${name}|${k}|${P.wrong}`;
    if (key === askKey) return;
    askKey = key; ask.innerHTML = ""; ask.hidden = k == null;
    if (k == null) return;
    const a = pr.steps[k].ask;
    const opts = shuffled([{ label: a[1], ok: true }, ...a.slice(2).map(([label, why]) => ({ label, why }))], k + 1);
    for (const o of opts) {
      const b = el("button", "viz-btn" + (o.label === P.wrong ? " playback-wrong" : ""), o.label);
      b.type = "button";
      b.addEventListener("click", () => {
        if (!P.missed && P.wrong == null) P.asked++;
        if (!o.ok) { P.missed = true; P.wrong = o.label; frame(pb.pos()); return; }
        if (!P.missed) P.first++;
        P.missed = false; P.wrong = null; P.answered.add(k);
        pb.next();
      });
      ask.append(b);
    }
    const w = opts.find((o) => o.label === P.wrong);
    if (w) ask.append(el("span", "playback-feedback", `Not ${w.label}. ${w.why}`));
  }
  function restart() {
    pr = PRESETS[name]; snaps = buildTrace(pr);
    P.answered.clear(); P.first = 0; P.asked = 0; P.wrong = null; P.missed = false;
    build();
    pb.reset(pr.steps.length);
  }
  build();   // the bar draws its first frame on creation, so the listings must exist already
  pb = createPlayback({ count: pr.steps.length, unit: "step", onFrame: frame, stepMs: () => cfg.stepMs || 1600, limit,
    onBlocked: () => { ask.classList.remove("playback-nudge"); void ask.offsetWidth; ask.classList.add("playback-nudge"); } });
  box.append(pb.el);
  sel.addEventListener("change", () => { name = sel.value; restart(); });
  cb.addEventListener("change", () => { const p = pb.pos(); P.answered.clear(); for (const i of asks()) if (i < Math.ceil(p - 1e-9)) P.answered.add(i); pb.set(p); });
  restart();
}

export const WIDGETS = { "sync-trace-play": syncTracePlay };
