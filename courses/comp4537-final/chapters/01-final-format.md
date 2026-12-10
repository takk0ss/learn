---
title: "Two hours, one letter sheet, lectures 1 to 12 and the term project"
minutes: 8
---

The final is the midterm's format again over twice the material: the same four kinds of question, the same one-tab rule, plus lectures 8 to 12 on HTTP, Express and API security, and your term project.

## Thursday Dec 10, 3:30 to 5:30 PM, on the Learning Hub

| Item | The instructor's email (Dec 4) |
|---|---|
| Where | *Learning Hub > Activities > Quizzes > Final*, opened at exam time; in person, on your own laptop |
| Time | *a maximum of two hours*; check the battery |
| Cheat sheet | *one cheat sheet letter-sized double sided (written, typed, scanned, imprint, etc are ok) and Your name at the top*; it stays with the invigilator |
| Rules | closed book; *one single tab in a browser*; no IDE, *no Chrome dev tools*; any pop-up, extra tab or add-on counts as cheating |
| Questions | none during the exam; if a question looks wrong, say so in one of the written answers |
| Kinds | *multiple choice questions + coding questions + short answers + medium or long answers* |
| Weight | 30 % of the course (course outline) |

## Cumulative, with lecture 7 cut back to the Node code

*The exam is cumulative, covering nearly all content from this course, including lecture material, in-class discussions, labs, quizzes, lectures from COMP4537-1 to COMP4537-12, and the sample source codes.*

| Lecture | In scope | Out of scope | Quizzes |
|---|---|---|---|
| [1 HTML, CSS, JS review, OOP, style](#/comp4537-l1/web-vs-desktop) | all | cPanel and registrar how-to | 1–4, 6 |
| [2 Architecture, JSON, Web Storage](#/comp4537-l2/architecture-and-its-patterns) | all | — | 5, part of 6 |
| [3 Web API anatomy, GET vs POST, REST](#/comp4537-l3/review-predicts) | all | Postman as a tool | 6, 7 |
| [4 Servers and Node.js](#/comp4537-l4/servers-and-server-side-scripting) | all but tooling | VS Code, cPanel, XAMPP | 7 |
| [5 AJAX, CORS, Node to MySQL](#/comp4537-l5/xmlhttprequest-four-steps) | all but tooling | XAMPP, phpMyAdmin, hosting | 10 |
| [6 Promises](#/comp4537-l6/idempotency-put-patch-post) | all | — | 8, 9 |
| [7 Databases](#/comp4537-l7/crud-from-node) | slides 1–5 (a review) and the labs' Node database code | slide 6 to the end: DB design, keys, writing SQL | 11, Node items only |
| [8 HTTP methods, status codes, modern architecture, Express](#/comp4537-l8/verbs-and-status-codes) | all | — | — |
| [9 Securing APIs 1: HttpOnly cookies](#/comp4537-l9/why-secure-and-authentication) | all | — | 12 |
| [10 Securing APIs 2: public and private keys, JWT](#/comp4537-l10/keys-and-signing) | all | — | 12 |
| [11 Securing APIs 3: SSL, OAuth, bearer tokens, documentation](#/comp4537-l11/ssl-oauth-bearer) | all but Swagger setup | how to set up Swagger | — |
| [12 Securing APIs 4: best practices](#/comp4537-l12/authentication-exposure-rate-limits) | all | — | 13 |

The email's exclusion says *Lecture 6 "COMP4537-7-CRUD and Database ..." slide 6 till the end*: the title is lecture 7's, so read it as lecture 7. That is wider than the midterm's cut, which kept slides 4–30. What survives is the Node side: *how to connect to a DB in nodejs, how to create tables or insert data in nodejs*. That is the [CRUD from Node lesson](#/comp4537-l7/crud-from-node) and Lab 5. You must still read a `CREATE TABLE` or `INSERT` string inside Node code; you will not write a query from scratch.

Also out everywhere: deploying (Heroku, cPanel, aaPanel, XAMPP, VS Code) and *how to host a pre-trained language model, or any AI related*.

The labs are in: Lab 1 (classes, coding style), Lab 2 (JSON, localStorage), Lab 3 (Postman, API reading), Lab 4 (a Node date-and-time server, `fs`) and Lab 5 (Node to MySQL).

## The term project: the methods, not the syntax

*While you don't need to memorize the exact syntax or functions, it's important to remember the methods you used.* Expect a question to name a threat or requirement and ask how your API handled it. For a team that built a JWT-cookie API, the answers come straight from lectures 8 to 12:

- **Login state**: a signed JWT in an HttpOnly, Secure cookie; the browser client sends it with `credentials: 'include'`.
- **Passwords**: hashed with a salt, never stored or returned in plain text.
- **SQL injection**: parameterized queries, placeholders bound to values.
- **Who may do what**: an ownership check on each record (object-level) and admin-only routes (function-level).
- **Mass assignment**: an allow-list of the fields a request may set.
- **Abuse**: rate limiting and a per-user API-usage table.
- **Contract**: versioned URIs (`/api/v1/...`), correct status codes, CORS for the client's origin, OpenAPI documentation.

Write down your own team's answer to each before the exam; the [term-project module](#/comp4537-term-project/requirements-and-architecture) walks through them, and its [drill](#/comp4537-term-project/explain-your-project) asks each one as a written answer.

## About 110 minutes of questions in 120

The email gives no item count. On the midterm's pace:

| Kind | Minutes each |
|---|---|
| Multiple choice, true/false | about 1 |
| What prints (promises, timers) | 2–3 |
| Short answer | 3 |
| Medium answer | 6 |
| Long coding answer | 15 |

Multiple choice follows the slide's wording, as on the midterm. Short and medium answers lead with the slide's definition, then the comparison, then one example; for security questions add the attack and the prevention. Coding answers start from the skeleton: for an Express route, `app.post(path, (req, res) => ...)`, read the body, run a parameterized query, send a status code and JSON.

```quiz
[
  {
    "q": "True or false: the cheat sheet may be typed and printed, on both sides of one letter-size page.",
    "type": "tf",
    "answer": true,
    "explain": "The email allows written, typed, scanned or printed, double-sided, with your name at the top. It stays with the invigilator."
  },
  {
    "q": "True or false: the final may ask you to write a SELECT with a JOIN.",
    "type": "tf",
    "answer": false,
    "explain": "No question asks you to write SQL. You do need the lab's Node database code: connecting, creating a table and inserting from Node."
  },
  {
    "q": "Which of these is in scope for the final?",
    "options": ["Inserting a row from a Node.js server, as in Lab 5", "Designing tables with primary and foreign keys", "Setting up Swagger in an Express project", "Deploying a Node app with cPanel"],
    "answer": 0,
    "explain": "The lab's DB activities from Node stay in. Lecture 7 from slide 6 (DB design), Swagger setup and deployment tools are excluded."
  },
  {
    "q": "What does the email say you need to know about the term project?",
    "options": ["The methods you used, not the exact syntax", "Every function name in your code", "How you deployed it", "How you hosted the language model"],
    "answer": 0,
    "explain": "*You don't need to memorize the exact syntax or functions, it's important to remember the methods you used.* Deployment and AI hosting are excluded."
  },
  {
    "q": "Which Learning Hub quiz covers the eight API vulnerabilities of lecture 12?",
    "options": ["Quiz 13", "Quiz 12", "Quiz 11", "Quiz 10"],
    "answer": 0,
    "explain": "Quiz 12 covers HttpOnly cookies, JWT and asymmetric keys (lectures 9 and 10); Quiz 13 covers the vulnerabilities."
  },
  {
    "q": "True or false: you may ask the invigilator to clarify a question during the exam.",
    "type": "tf",
    "answer": false,
    "explain": "No questions during the exam. If something looks wrong, note it in one of the written answers."
  }
]
```
