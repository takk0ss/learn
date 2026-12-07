---
title: Message queues
minutes: 14
---

A pipe carries a stream of bytes with no boundaries, and it vanishes when the last process closes it. A message queue carries separate messages, and it lives in the kernel until someone deletes it, so a sender can finish and exit before the receiver even starts.

## A message queue passes data in units called messages (slide 36)

From the man page: *"System V message queues allow data to be exchanged in units called messages."* A **message** is a block the receiver gets whole: one `msgsnd` puts one message in, one `msgrcv` takes one message out. For example, if a sender sends "MSG 1" and then "MSG 2", the receiver's first `msgrcv` returns exactly "MSG 1", never "MSG 1MS" or half a message.

![Process A sends into a row of message slots; Process B receives from the other end (slide 36)](courses/comp4736-p8/figures/message-queue.png)

The System V calls follow the same pattern as shared memory:

| Call | Slide wording |
|---|---|
| `msgget` | Create a new message queue or obtain the ID of an existing message queue. Returns an identifier used in the remaining APIs. |
| `msgsnd` | Add a message to a queue. |
| `msgrcv` | Remove a message from a queue. |
| `msgctl` | Perform various control operations on a queue, including deletion. |

A message is a struct whose first field is a `long` type number greater than 0, followed by the data. `msgrcv` with type 0 takes the oldest message of any type; with a positive type it takes the oldest message of that type.

## The POSIX queue calls all start with mq_ (slide 37)

| Call | What it does |
|---|---|
| `mq_open` | create a new queue or open an existing one |
| `mq_close` | close a message queue descriptor |
| `mq_unlink` | remove a message queue |
| `mq_send` | send a message |
| `mq_receive` | receive a message |
| `mq_notify` | register for notification when a message is available |
| `mq_getattr`, `mq_setattr` | get or set queue attributes |

## The queue outlives its sender (slides 38 and 39)

Slide 38 runs a sender, `./ww`, that turns each typed line into a message until the user types `end`. The user types MSG 1 to MSG 5, and `ipcs -q` in a second terminal shows the queue holding them.

![./ww reads MSG 1 to MSG 5; ipcs -q shows key 0x42051a1a, msqid 1, perms 777, used-bytes 35, messages 5 (slide 38)](courses/comp4736-p8/figures/msgq-send.png)

The 35 bytes are $\underbrace{5}_{\text{messages}} \times \underbrace{7}_{\text{bytes each}} = 35$: each line is "MSG n", 5 characters, plus its newline and the terminating `'\0'`. Slide 39 runs the receiver, `./rr`, which prints them in the order sent. A second `ipcs -q` shows used-bytes 0 and messages 0, but msqid 1 is still listed: an empty queue still exists.

![./rr prints received: "MSG 1" to "MSG 5"; ipcs -q before shows 35 bytes and 5 messages, after shows 0 and 0 with the queue still there (slide 39)](courses/comp4736-p8/figures/msgq-receive.png)

Step through both programs. The stepper asks where the messages are while no receiver runs, and which one comes out first.

```widget
sync-trace-play
{ "preset": "message queue", "predict": true }
```

## A child sends three orders, the parent receives them

This program does slides 38 and 39 in one run. `IPC_PRIVATE` makes a new queue only this family uses; the child inherits its id.

```cpp run pin msgq.cpp
// predict: Write every line printed.
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/ipc.h>
#include <sys/msg.h>
#include <sys/wait.h>

struct message {
    long mtype;          // must be first and > 0
    char mtext[32];
};

int main() {
    int qid = msgget(IPC_PRIVATE, IPC_CREAT | 0600);
    if (qid == -1) { perror("msgget"); return 1; }
    fflush(stdout);
    if (fork() == 0) {                          // child: sender
        for (int i = 1; i <= 3; i++) {
            message m;
            m.mtype = 1;
            snprintf(m.mtext, sizeof m.mtext, "order %d", i * 10);
            msgsnd(qid, &m, strlen(m.mtext) + 1, 0);
        }
        return 0;
    }
    wait(NULL);
    struct msqid_ds info;
    msgctl(qid, IPC_STAT, &info);
    printf("messages waiting: %lu\n", (unsigned long) info.msg_qnum);
    for (int i = 0; i < 3; i++) {               // parent: receiver
        message m;
        msgrcv(qid, &m, sizeof m.mtext, 0, 0);
        printf("received: %s\n", m.mtext);
    }
    msgctl(qid, IPC_RMID, NULL);
    return 0;
}
```

The parent receives nothing until `wait(NULL);` returns, so the child has already exited when the parent looks. The three messages are still there: `msgctl(qid, IPC_STAT, &info);` reads the queue's status, and `info.msg_qnum` is the `messages` column of `ipcs -q`. Each `msgrcv(qid, &m, sizeof m.mtext, 0, 0);` removes the oldest message, so "order 10" comes out first. The final `msgctl(qid, IPC_RMID, NULL);` deletes the queue; without it the queue would stay in the kernel after the program ends.

## Read three more queue states

New queues, same rules.

```quiz
[
  {
    "q": "A sender puts 4 messages of 12 bytes each on a new queue; a receiver then removes 1. What does ipcs -q show under used-bytes?",
    "type": "numeric",
    "answer": 36,
    "tolerance": 0,
    "explain": "$(\\underbrace{4}_{\\text{sent}} - \\underbrace{1}_{\\text{received}}) \\times \\underbrace{12}_{\\text{bytes each}} = 36$ bytes, messages 3."
  },
  {
    "q": "A sender sends A, B, C in that order and exits. A receiver started later calls msgrcv with type 0 twice. What does it get?",
    "options": ["A, then B", "C, then B", "A, then A", "nothing: the queue died with the sender"],
    "answer": 0,
    "explain": "Messages leave in the order they arrived, and each msgrcv removes the one it returns. The queue survives the sender."
  },
  {
    "q": "A receiver has removed every message and exited. Nobody has called msgctl. What does ipcs -q list?",
    "options": ["the queue, with 0 used-bytes and 0 messages", "nothing", "the queue, with its old message count", "an error"],
    "answer": 0,
    "explain": "Slide 39: emptying a queue does not delete it. Only msgctl with IPC_RMID (or ipcrm) does."
  }
]
```

```quiz
[
  {
    "q": "System V message queues allow data to be exchanged in units called:",
    "options": ["messages", "segments", "pages", "streams"],
    "answer": 0,
    "explain": "Slide 36, the man page."
  },
  {
    "q": "Which System V call removes a message from a queue?",
    "options": ["msgrcv", "msgsnd", "msgctl", "msgget"],
    "answer": 0,
    "explain": "Slide 36: msgsnd adds, msgrcv removes, msgctl controls and deletes the whole queue, msgget creates or finds it."
  },
  {
    "q": "Which call deletes a System V message queue?",
    "options": ["msgctl", "msgrcv", "mq_close", "msgget"],
    "answer": 0,
    "explain": "msgctl \"Perform various control operations on a queue, including deletion\" (with IPC_RMID)."
  },
  {
    "q": "Which POSIX call registers for notification when a message is available?",
    "options": ["mq_notify", "mq_getattr", "mq_receive", "mq_open"],
    "answer": 0,
    "explain": "Slide 37."
  },
  {
    "q": "In slide 38, after five lines are sent, ipcs -q shows how many messages?",
    "type": "numeric",
    "answer": 5,
    "tolerance": 0,
    "explain": "One message per line typed: messages 5, used-bytes 35."
  },
  {
    "q": "After ./rr in slide 39 reads all five messages, the queue no longer exists.",
    "type": "tf",
    "answer": false,
    "explain": "ipcs -q still lists msqid 1, with used-bytes 0 and messages 0."
  }
]
```
