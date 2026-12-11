---
title: "Redis is an in-memory key-value store: a shared, distributed cache with microsecond reads, expiry and optional persistence"
minutes: 12
---

## A key-value store held in memory

Slide 2: Redis is an *in-memory data store* used for **caching and real-time** work, and slide 3 notes it is common on Azure, AWS and GCP in distributed systems. Slide 4 lists four facts:

- an **in-memory key–value store**;
- **microsecond-level latency**;
- **multiple data structures**;
- **open-source**, with cloud-managed options such as Azure Cache for Redis.

![Application → Redis, an in-memory key-value DB (W13 Redis, slide 4)](courses/comp4976-w13/figures/redis-app.png)

Reading from memory is why it is fast. A product page that waits 50 ms on SQL Server gets the same JSON from Redis in well under a millisecond. Unlike `IMemoryCache`, Redis runs as its own server, so every copy of a load-balanced web app reads the same cache.

## One thread, client and server

Slide 5: Redis runs a **single-threaded event loop**, follows the **client–server model**, offers **optional persistence (RDB, AOF)**, and supports **replication and clustering**.

![Redis Client → Redis Server (single thread) → Persistence (RDB, AOF) (W13 Redis, slide 5)](courses/comp4976-w13/figures/redis-architecture.png)

Single-threaded means commands run one at a time, so no two clients can interleave inside one command. An `INCR` on a counter from two clients always ends 2 higher.

## Five data structures, each with a typical use

Slide 6 and its notes:

| Structure | Typical use |
|---|---|
| **Strings** | a cached value, a counter, a JSON blob |
| **Hashes** | user profiles (field → value) |
| **Lists** | queues, recent items |
| **Sets & Sorted Sets** | unique tags; **leaderboards** (sorted by score) |
| **Streams** | event logs |

## Cache-aside: check Redis, then the database

Slide 7's reasons: **reduce database load, speed up responses, set a TTL for automatic expiration, and store sessions.** Slide 8 draws the pattern the lab code follows, called cache-aside:

![Application → Check Redis (cache hit)? yes → Return Data; no → Query Database → Return Data (W13 Redis, slide 8)](courses/comp4976-w13/figures/redis-cache-aside.png)

On a miss the application also writes the result into Redis, so the next request is a hit. The application, not Redis, does the database query.

## RDB snapshots or an append-only file

Memory is lost on restart unless Redis writes it to disk (slide 9):

![Redis → RDB (snapshot) and AOF (append) (W13 Redis, slide 9)](courses/comp4976-w13/figures/redis-persistence.png)

| Option | How | Trade-off |
|---|---|---|
| **RDB** (Redis Database) | periodic snapshots | lightweight, but not real-time: writes since the last snapshot are lost |
| **AOF** (Append-Only File) | logs every write | safer, but slower |
| **Hybrid** | both | the common choice |

Slide 9's summary is **speed vs durability**. With RDB every 5 minutes, a crash at minute 4 loses 4 minutes of writes; AOF, which logs each write, loses little or nothing.

## Replicas for failover, a cluster for size

![Client → Master 1 → Replica 1 and Master 2 → Replica 2 (W13 Redis, slide 10)](courses/comp4976-w13/figures/redis-scaling.png)

Slide 10:

- **master–replica replication**: replicas copy a master and can serve reads;
- **Redis Sentinel** handles **failover**, promoting a replica when a master dies;
- **Redis Cluster** handles **sharding**, splitting keys across masters;
- the result is **horizontal scaling** for large datasets.

## Never expose Redis to the internet

![Application → Private Network (VNet) → Redis with AUTH + TLS + ACLs (W13 Redis, slide 11)](courses/comp4976-w13/figures/redis-security.png)

Slide 11: **enable AUTH and ACLs (Access Control Lists), use TLS, don't expose Redis to the internet, and monitor memory and eviction policies.** A Redis server open on port 6379 with no password lets anyone read every cached value.

```quiz
[
  { "q": "What kind of store is Redis?", "options": ["An in-memory key-value store", "A relational database on disk", "A document store that requires SQL", "A message broker only"], "answer": 0, "explain": "Slide 4." },
  { "q": "How does the Redis server process commands?", "options": ["A single-threaded event loop", "One thread per client", "A thread pool of 16", "One process per key"], "answer": 0, "explain": "Slide 5." },
  { "q": "Which Redis structure suits a game leaderboard?", "options": ["Sorted set", "String", "List", "Stream"], "answer": 0, "explain": "Slide 6 notes: sorted sets are ordered by score." },
  { "q": "In the cache-aside flow, what happens on a cache miss?", "options": ["The application queries the database and returns the data", "Redis queries the database itself", "The request fails", "Redis waits for the next snapshot"], "answer": 0, "explain": "Slide 8." },
  { "q": "Which persistence option takes periodic snapshots?", "options": ["RDB", "AOF", "Sentinel", "Cluster"], "answer": 0, "explain": "Slide 9; AOF appends every write." },
  { "q": "What does Redis Sentinel provide?", "options": ["Failover", "Sharding", "TLS", "Snapshots"], "answer": 0, "explain": "Slide 10; Cluster provides sharding." },
  { "q": "Which is a slide 11 security practice?", "options": ["Keep Redis on a private network with AUTH, TLS and ACLs", "Open port 6379 to the internet for speed", "Disable passwords on cloud Redis", "Store secrets in keys named public:*"], "answer": 0, "explain": "Slide 11." },
  { "type": "tf", "q": "True or false: AOF persistence is safer than RDB but slower.", "answer": true, "explain": "Slide 9 notes." },
  { "type": "match", "q": "Match each Redis feature to what it gives you.", "pairs": [["TTL", "automatic expiration"], ["Replication", "copies of a master"], ["Cluster", "sharding across masters"], ["Hash", "a user profile's fields"]], "explain": "Slides 6, 7, 10." }
]
```
