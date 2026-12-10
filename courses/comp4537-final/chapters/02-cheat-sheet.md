---
title: "The cheat sheet: lectures 1 to 8 on side 1, security and the term project on side 2"
minutes: 10
---

The final allows *one cheat sheet letter-sized double sided (written, typed, scanned, imprint, etc are ok) and Your name at the top*. The sheet stays with the invigilator. This sheet is typed, three columns a side, and prints to exactly two letter pages.

[Open the print page](/courses/comp4537-final/sheet/index.html) or the [saved PDF](/courses/comp4537-final/sheet/sheet.pdf).

## Printing it on one double-sided page

- Print at **100 % scale (Actual size)**, not "Fit to page". Letter paper, **two-sided, flip on long edge**, margins left at the page's own setting.
- Write your name in the box at the top of side 1 before you hand it in.
- Print one copy tonight and read a code block at arm's length; if any part is hard to read, say which and it can be enlarged by cutting elsewhere.
- Leave room in pen for anything the mock finals show you still miss.

## Side 1: lectures 1 to 8 and the Node code

Short and dense, because the midterm already examined most of it:

- **JS core**: types, `==` vs `===`, falsy values, `var`/`let`/`const` scope and hoisting, the event-queue order (sync, microtasks, one timer).
- **HTML, CSS, OOP, hosting**, **JSON and Web Storage**, **architectures** (monolith to microservices, plus lecture 8's serverless, API-first, edge, headless, DDD, DOMA).
- **GET vs POST**, idempotency, REST's five constraints.
- **Node**: PHP's four steps vs Node's three, the restaurant analogy, an `http` server, **XHR** with readyState 0 to 4, **CORS** and the preflight.
- **Promises**: the rules, an ordering example, a chain and its async/await twin.
- **MySQL from Node** (connect, create table, insert with `?`), the **promise wrapper** for running SQL in sequence, `package.json`, `bcrypt.hash(…, 10)`.
- **Lecture 8**: the six verbs, a status-code table, the patients endpoint table, and an Express server with the CORS middleware, `req.params`, and the `data`/`end` body stream.

## Side 2: API security and the term project

- **Lecture 9**: why to secure (TLS, man in the middle), hashing vs encryption, the four kinds of authentication, HttpOnly cookies with a table of every cookie attribute, the cookie server code, and `withCredentials` with the questions from the slides (the stray OPTIONS request, the undefined cookie, the `null` origin).
- **Lecture 10**: symmetric vs asymmetric keys, the Amir-to-Tom double signing, JWT (parts, purpose, `jwt.sign` with its two classic mistakes fixed), the eight token best practices, CSRF and its defences, and the API key and usage tables.
- **Lecture 11**: SSL certificates, OAuth onboarding and the bearer-token flow, Swagger as a concept, URI design and versioning.
- **Lecture 12**: all eight vulnerabilities, each as example then fix, and the SQL injection string taken apart beside the parameterized version.
- **Term project**: your stack (Pages, one Worker, D1, Jev, ModernBERT), then each requirement or threat mapped to what you built: PBKDF2 at 100,000 iterations, the `session` cookie's attributes, the Origin check returning 403, the owner-scoped ticket lookup returning 404, the 60-a-minute rate limit kept apart from the 20 free calls, and Jev's 401 turned into 502.
- **Auth code** for the coding questions: a `fetch` with `credentials: 'include'`, registration with `bcrypt.hash` and a fixed role, the login steps, and the `requireUser` and `requireAdmin` middleware on an admin-only route.

## What the sheet leaves out on purpose

Lecture 7 from slide 6 on (DB design, keys, writing SQL), Swagger setup, deployment tools and AI model hosting are excluded from the final, so they are not on the sheet. The sheet is a reference; the lessons explain the why.

```quiz
[
  {
    "q": "What must be at the top of the cheat sheet?",
    "options": ["Your name", "Your student number and the course code", "The invigilator's signature", "Nothing; it is anonymous"],
    "answer": 0,
    "explain": "The email: *Your name at the top please*. The sheet is handed in to the invigilator before you leave."
  },
  {
    "q": "Which print setting keeps the sheet on exactly two letter pages?",
    "options": ["Actual size (100 %), two-sided, flip on long edge", "Fit to page, single-sided", "Two pages per sheet", "Landscape, 80 %"],
    "answer": 0,
    "explain": "The page is laid out for letter at 100 %. Scaling to fit or putting two pages per side shrinks the text below readable size."
  },
  {
    "q": "True or false: a typed and printed cheat sheet is allowed.",
    "type": "tf",
    "answer": true,
    "explain": "Written, typed, scanned or printed are all allowed, on both sides of one letter-size sheet."
  }
]
```
