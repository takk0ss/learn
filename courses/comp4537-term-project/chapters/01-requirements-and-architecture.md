---
title: "The spec, and the support-ticket API your team built"
minutes: 12
---

The final includes the term project: *you don't need to memorize the exact syntax or functions, it's important to remember the methods you used*. This module is your team's build, in course terms. Learn the method and the lecture idea behind each choice; the file and function names are there so you can picture the code.

## What the spec asked for

Develop and deploy an AI-powered RESTful API server with: a client web app; registration, authentication and authorization; a database with CRUD; usage tracking and an admin dashboard; secure client-server communication; documentation, testing and deployment. **Client and API on two different origins.** Milestone 2 added: at least 8 endpoints (2 POST, 1 GET, 1 PUT or PATCH, 1 DELETE), full CRUD on project data, `/api/v1/`, a JWT in an HttpOnly cookie, two roles enforced on the backend, 20 free calls, two admin tables, hosted docs at `/doc/`. No third-party authentication; AI provider keys never in client JavaScript.

## What you built, in one minute

Users create, view, edit and delete **their own support tickets**. An AI suggests which of five departments should handle a ticket, **but cannot set it**: the user applies the suggestion or picks a department. A Decisions page sends a question to either of two AI models. The API handles login, permissions and usage counts.

| Part | Runs on |
|---|---|
| Website (static HTML, CSS, JS) | Cloudflare Pages: one origin |
| API and Swagger docs at `/doc/` | a Cloudflare Worker: a different origin and a different site |
| Database | Cloudflare D1 (SQLite): `users`, `tickets`, `api_usage` |
| Main AI | Jev, a third-party AI API; the key stays in a Worker secret |
| Self-hosted AI (bonus) | ModernBERT zero-shot classifier on a home PC, reached through a Cloudflare Tunnel |

## One request through the system: AI triage

```diagram
{ "type": "sequence", "title": "POST /api/v1/tickets/7/triage", "nodes": [ { "id": "c", "label": "website (tickets.js)", "kind": "lane" }, { "id": "w", "label": "API Worker", "kind": "lane" }, { "id": "d", "label": "D1", "kind": "lane" }, { "id": "j", "label": "Jev API", "kind": "lane" } ], "edges": [ { "from": "c", "to": "w", "label": "POST + session cookie (Origin, rate limit checked)" }, { "from": "w", "to": "d", "label": "requireUser: verify JWT, load user" }, { "from": "w", "to": "d", "label": "getTicket(id AND owner) else 404" }, { "from": "w", "to": "j", "label": "ticket text + 5 departments, server key" }, { "from": "j", "to": "w", "label": "answer: checked against allowed list" }, { "from": "w", "to": "d", "label": "saveSuggestion: suggested_* columns only" }, { "from": "w", "to": "d", "label": "insert api_usage row, count calls" }, { "from": "w", "to": "c", "label": "200 JSON + usage" } ], "hi": ["3", "6"], "caption": "Every lecture 8 to 12 idea in one request: CORS with credentials, the JWT cookie, object-level authorization, untrusted AI output, usage counting." }
```

1. `client/api.js` sends the request with `credentials: 'include'`; the browser sends a CORS preflight first if it has no cached answer.
2. `worker.js` rejects a disallowed `Origin`, matches `/tickets/7/triage` to `/tickets/:id/triage`, and checks the rate limit.
3. `requireUser()` reads the cookie, verifies the JWT, loads the user from D1.
4. `getTicket(db, userId, id)` finds the ticket by **id and owner**; no match is 404.
5. `runJev()` sends the text and the five departments; `decision.js` validates the answer.
6. `saveSuggestion()` writes only the `suggested_*` columns. **It cannot change `department`.**
7. `worker.js` records the call in `api_usage`, counts the user's calls, and adds `usage` to the response.

## The code is split by concern

| File | Job |
|---|---|
| `worker.js` | every request: CORS and Origin, routing, rate limit, errors, usage |
| `routes.js` | the 16 routes, plus `requireUser`, `requireAdmin`, `runJev` |
| `auth.js` | password hashing, JWTs, cookies |
| `db.js` | every SQL query |
| `tickets.js` | ticket input validation and the field allow-list |
| `decision.js`, `local.js` | call Jev / the self-hosted model and check the answer |
| `messages.js` (API and client) | user-facing strings, kept out of the logic (a spec rule) |

## The 16 endpoints: 7 GET, 7 POST, 1 PATCH, 1 DELETE

All under `/api/v1`.

| Endpoint | Who |
|---|---|
| `GET /health` | anyone |
| `POST /auth/register`, `POST /auth/login`, `POST /auth/logout` | anyone |
| `GET /me` | signed in: account and call count |
| `GET /tickets`, `POST /tickets` | signed in; the list holds only your tickets |
| `GET /tickets/:id`, `PATCH /tickets/:id`, `DELETE /tickets/:id` | the ticket's owner |
| `POST /tickets/:id/triage` | owner: AI department suggestion |
| `POST /decisions`, `POST /decisions/local` | signed in: Jev / self-hosted model |
| `GET /admin/endpoints`, `GET /admin/users`, `GET /admin/metrics` | admins: Table A, Table B, extra stats |

Why it is REST: paths name things (tickets), methods name actions, status codes report results, JSON both ways, a version in the path, and no server-side session: the JWT rides with each request. **PATCH not PUT** because an edit changes only the fields sent. **Triage and decisions are POST** because they start an action.

```quiz
[
  { "q": "Can the AI change a ticket's department?", "options": ["No: it saves a suggestion; the owner applies it with a PATCH", "Yes, directly", "Only for admins", "Only with the self-hosted model"], "answer": 0, "explain": "saveSuggestion writes only suggested_* columns." },
  { "q": "Why are the website and API a cross-origin pair?", "options": ["They are hosted on different domains (Pages and a Worker)", "They use different ports on one host", "The spec forbids two origins", "D1 is on another origin"], "answer": 0, "explain": "The spec required two origins; that drives CORS and the cookie settings." },
  { "q": "Someone opens another user's ticket id. What happens?", "options": ["404: the query matches id and owner, so nothing is found", "403", "200 with the ticket", "500"], "answer": 0, "explain": "404 also hides that the ticket exists." },
  { "q": "Why is editing a ticket PATCH rather than PUT?", "options": ["Only the fields sent change", "PUT is not REST", "PATCH skips authentication", "PUT cannot carry JSON"], "answer": 0, "explain": "Lecture 8." },
  { "q": "Where does the Jev API key live?", "options": ["In a Worker secret on the server", "In client/api.js", "In the JWT", "In D1's users table"], "answer": 0, "explain": "The spec: never expose provider keys to client JavaScript." }
]
```
