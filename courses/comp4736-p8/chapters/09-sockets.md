---
title: Sockets and socketpair
minutes: 15
---

Every mechanism so far works only between processes on one machine. A socket is the one that also works across a network, and the same calls serve both cases: the domain argument picks local or Internet.

## socket() returns a descriptor for one endpoint (slides 54 and 55)

*"socket - create an endpoint for communication"*; it *"returns a file descriptor that refers to that endpoint."* An **endpoint** is one end of a conversation. For example, a web browser's socket is one endpoint and the web server's socket is the other; each side reads and writes its own descriptor.

```cpp pin sys/socket.h
int socket(int domain, int type, int protocol);
int socketpair(int domain, int type, int protocol, int sv[2]);
```

| Parameter | Value | Meaning (slide 55) |
|---|---|---|
| `domain` | AF_UNIX | Local communication |
| | AF_LOCAL | Synonym for AF_UNIX |
| | AF_INET | IPv4 Internet protocols |
| | AF_INET6 | IPv6 Internet protocols |
| `type` | SOCK_STREAM | Sequenced, reliable, two-way, connection-based byte streams (**TCP**) |
| | SOCK_DGRAM | Datagrams: connectionless, unreliable messages of a fixed maximum length (**UDP**) |
| | SOCK_RDM | A reliable datagram layer that does not guarantee ordering |
| | SOCK_RAW | Raw network protocol access |
| `protocol` | 0 | |

`protocol` 0 lets the system choose the usual protocol for that domain and type. In `/etc/protocols` (slide 56), number 0 is `ip`, the *"internet protocol, pseudo protocol number"*. Slide 61 lists many more domains (AF_NETLINK, AF_PACKET, AF_CAN and others); the four above are the ones to know. The slide's own example writes `PF_LOCAL`, which has the same value as `AF_LOCAL`.

## A TCP server binds, listens and accepts; the client connects (slide 57)

![SOCKET-TCP: server socket, bind, listen, accept, read, write, close; client socket, connect, write, read, close. Red arrows connect → accept and write → read; a green arrow server write → client read (slide 57)](courses/comp4736-p8/figures/tcp-flow.png)

- **Server**: `socket()` → `bind()` gives the socket an address (for AF_INET, an IP and port) → `listen()` marks it as accepting connections → `accept()` blocks until a client connects and returns a new descriptor for that one client → `read()` the request → `write()` the reply → `close()`.
- **Client**: `socket()` → `connect()` to the server's address → `write()` → `read()` → `close()`.

Only the server calls `bind`, `listen` and `accept`; only the client calls `connect`. For example, a browser loading a page is the client: it connects to port 443, writes a request, and reads the page back.

## UDP has no connection: sendto and recvfrom (slide 58)

![SOCKET-UDP: server socket, bind, recvfrom, sendto, close; client socket, sendto, recvfrom, close (slide 58)](courses/comp4736-p8/figures/udp-flow.png)

The server still binds, so clients know where to send. There is no `listen`, `accept` or `connect`: each `sendto` names the destination, and each `recvfrom` reports who sent the datagram. That is what connectionless means.

## socketpair makes two connected sockets at once (slides 59 and 60)

*"The socketpair() system call facilitates the creation of a Unix socket that enables bidirectional communication, allowing data to be transmitted and received in both directions."* It *"creates an unnamed pair of connected sockets"* and returns them in `sv[0]` and `sv[1]`; *"The two sockets are indistinguishable."*

Compare a pipe: `fds[0]` only reads and `fds[1]` only writes. With a socket pair, either end can do both.

![The slide's program: socketpair(PF_LOCAL, SOCK_DGRAM, 0, sock); for i = 0 to 8 by 2 it writes "Message i" to sock[1], reads it from sock[0] and prints it, giving -> Message 0, 2, 4, 6, 8 (slide 60)](courses/comp4736-p8/figures/socketpair.png)

Slide 60 sends five messages through the pair, one per second: `i` takes 0, 2, 4, 6 and 8. This version steps `i` by 4 and has no `sleep`.

```cpp run pin sockpair.cpp
// predict: Write every line printed.
#include <cstdio>
#include <unistd.h>
#include <sys/socket.h>

int main() {
    int sock[2];
    char buf[16];
    if (socketpair(AF_UNIX, SOCK_DGRAM, 0, sock) < 0) {
        perror("socketpair");
        return 1;
    }
    for (int i = 1; i <= 9; i += 4) {
        snprintf(buf, sizeof buf, "Note %d", i);
        write(sock[1], buf, sizeof buf);
        read(sock[0], buf, sizeof buf);
        printf("-> %s\n", buf);
    }
    close(sock[0]);
    close(sock[1]);
    return 0;
}
```

`for (int i = 1; i <= 9; i += 4)` runs for $i = 1, 5, 9$: three messages. Each `write(sock[1], buf, sizeof buf);` sends one datagram of 16 bytes, and each `read(sock[0], buf, sizeof buf);` gets that one datagram back.

Both directions matter once two processes share the pair. Here the parent writes `ping` on `sv[0]` and the child answers `pong` on `sv[1]`, through the same two sockets.

```cpp run pin sockfork.cpp
// predict: Write both lines printed.
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <sys/wait.h>

int main() {
    int sv[2];
    socketpair(AF_UNIX, SOCK_STREAM, 0, sv);
    fflush(stdout);
    if (fork() == 0) {                       // child uses sv[1]
        close(sv[0]);
        char buf[32] = {0};
        read(sv[1], buf, sizeof buf - 1);
        printf("child got: %s\n", buf);
        fflush(stdout);
        write(sv[1], "pong", 5);
        close(sv[1]);
        return 0;
    }
    close(sv[1]);                            // parent uses sv[0]
    write(sv[0], "ping", 5);
    char buf[32] = {0};
    read(sv[0], buf, sizeof buf - 1);
    wait(NULL);
    printf("parent got: %s\n", buf);
    close(sv[0]);
    return 0;
}
```

With a pipe this would need two pipes, one per direction. The parent's `read(sv[0], buf, sizeof buf - 1);` blocks until the child's `write(sv[1], "pong", 5);`, so the child's line always prints first.

## Choose the socket for three jobs

New situations, the same table and flow charts.

```quiz
[
  {
    "q": "A sensor sends a reading to a collector on another machine every second; losing one now and then is fine and no connection should be set up. Which type?",
    "options": ["SOCK_DGRAM", "SOCK_STREAM", "SOCK_RAW", "a socketpair"],
    "answer": 0,
    "explain": "Connectionless messages of a fixed maximum length: datagrams, UDP. socketpair only connects sockets on one machine."
  },
  {
    "type": "reorder",
    "q": "Put a TCP client's calls in order.",
    "lines": ["socket()", "connect()", "write()", "read()", "close()"],
    "explain": "Slide 57. A client never calls bind, listen or accept."
  },
  {
    "q": "for (int i = 3; i < 20; i += 5) sends one message per pass through a socket pair. How many messages?",
    "type": "numeric",
    "answer": 4,
    "tolerance": 0,
    "explain": "i = 3, 8, 13, 18; the next value, 23, fails i < 20. $\\underbrace{4}_{\\text{passes}}$ messages."
  },
  {
    "q": "Two processes on different machines must exchange data. Which IPC mechanism can do it?",
    "options": ["sockets", "shared memory", "pipes", "named semaphores"],
    "answer": 0,
    "explain": "Pipes, shared memory and semaphores exist inside one kernel. An AF_INET socket reaches another machine."
  }
]
```

```quiz
[
  {
    "q": "socket() returns:",
    "options": ["a file descriptor that refers to the endpoint", "a pointer to shared memory", "a process id", "a System V key"],
    "answer": 0,
    "explain": "Slide 54: \"create an endpoint for communication / returns a file descriptor that refers to that endpoint\"."
  },
  {
    "q": "Which socket type provides sequenced, reliable, two-way, connection-based byte streams?",
    "options": ["SOCK_STREAM", "SOCK_DGRAM", "SOCK_RDM", "SOCK_RAW"],
    "answer": 0,
    "explain": "Slide 55: SOCK_STREAM, labelled TCP. SOCK_DGRAM is UDP."
  },
  {
    "q": "AF_LOCAL is a synonym for:",
    "options": ["AF_UNIX", "AF_INET", "AF_INET6", "SOCK_DGRAM"],
    "answer": 0,
    "explain": "Slide 55."
  },
  {
    "q": "In the TCP flow, which call does the server make right after listen()?",
    "options": ["accept()", "bind()", "connect()", "read()"],
    "answer": 0,
    "explain": "Slide 57: socket, bind, listen, accept, read, write, close."
  },
  {
    "q": "In the UDP flow, the client calls connect() before sendto().",
    "type": "tf",
    "answer": false,
    "explain": "Slide 58: client socket, sendto, recvfrom, close. UDP is connectionless."
  },
  {
    "q": "The two sockets returned by socketpair() are:",
    "options": ["indistinguishable, and either can send and receive", "one for reading, one for writing", "a server and a client", "named in the file system"],
    "answer": 0,
    "explain": "Slide 59: \"The two sockets are indistinguishable.\" A pipe's ends are the ones split into read and write."
  },
  {
    "q": "Slide 60's loop is for (int i = 0; i < 10; i += 2). What is the last line printed?",
    "options": ["-> Message 8", "-> Message 10", "-> Message 9", "-> Message 4"],
    "answer": 0,
    "explain": "i = 0, 2, 4, 6, 8; 10 fails i < 10. Five messages."
  }
]
```
