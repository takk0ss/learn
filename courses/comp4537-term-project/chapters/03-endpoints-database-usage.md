---
title: "Status codes, the three D1 tables, and counting the 20 free calls"
minutes: 15
---

## The status codes your API returns

| Code | When |
|---|---|
| 200 / 201 / 204 | success / created (register, new ticket) / CORS preflight |
| 400 | invalid input, e.g. an empty ticket subject |
| 401 | no cookie, fake or expired JWT, wrong login, deleted user |
| 403 | not an admin, or `Origin` not allowed |
| 404 | unknown path, or a ticket that is not yours |
| 405 | wrong method on a known path, with an `Allow` header (`DELETE /me` gets `Allow: GET`) |
| 409 | email already registered |
| 413 / 415 | body over 64 KB / body not JSON |
| 422 | Jev cannot process the request |
| 429 | rate limit hit |
| 500 | unexpected error: users see a general message, details go to the Worker log |
| 502 / 503 / 504 | AI service failed / AI or login not configured, or Jev rate-limited / AI timed out |

**If Jev answers 401, your API returns 502.** Jev's 401 means *the server's API key* was rejected. Passing 401 on would tell the website the *user* is logged out and bounce them to the login page.

## Three tables, one entity each

| Table | Holds | When a user is deleted |
|---|---|---|
| `users` | email (unique, case-insensitive), password hash, role, created date | |
| `tickets` | owner (`user_id` FK), subject, body, status, department, `suggested_*` AI fields, dates | their tickets are deleted (cascade) |
| `api_usage` | `user_id` FK **nullable**, method, endpoint, status, cost, date | rows stay, `user_id` set to NULL |

- One user has many tickets and many usage rows (1:M), as lecture 10's ERD rules require: account data and usage records are different entities.
- `user_id` in `api_usage` may be NULL so register, login and logout appear in Table A **without using anyone's free calls**, and so Table A's totals do not drop when a user is deleted.
- Every value goes into SQL through `?` placeholders and D1's `bind()`: no string-built queries (lecture 12, injection).
- `updateTicket()` uses `COALESCE(?, column)` so fields not sent keep their value (that is PATCH), and clears the AI suggestion **only if the text actually changed**.
- A `CHECK` rule limits `status` to allowed values; schema changes go in numbered **migrations**. Migration `0003` created `tickets` and rebuilt `api_usage`, copying the milestone 1 rows, because SQLite cannot drop a `NOT NULL` rule in place.

## Counting calls

After a signed-in request **reaches its route**, `worker.js` inserts one `api_usage` row, then counts that user's rows (including this one), and adds `usage` to the JSON. Two queries in sequence, as in lecture 10, slide 40.

- The count is decided on the server; the browser only displays it.
- **Not counted:** register, login, logout, docs, CORS preflight, `/health`, and requests stopped before the route (a 429 never reaches it).
- **Counted even if it fails**, once it reached the route: `requireUser()` sets the user first, so a later 404 or 400 still counts.
- Past 20, `exceeded` is true and the page shows: *"You have used all 20 free API calls. Your service will continue, but your free allowance has been exhausted."* It first appears at **call 21**, and the request is still served.
- Pages can make several calls: opening Tickets uses 2, the admin page 4, so a count can jump past 20.
- If saving usage fails, the error is logged and the user still gets their response, without `usage`.

**Free calls are not the rate limit.** POST, PATCH and DELETE share a limit of about **60 per minute per IP**, answered with 429, to protect the server (lecture 12, vulnerability 3). The 20-call allowance never blocks anything.

## The admin tables

- **Table A** groups `api_usage` by method and endpoint: **15** rows, because `/health` is not counted; unused endpoints show 0.
- **Table B** joins users to their usage: email, role, total calls.
- Their totals differ: Table A includes register, login and logout rows with no user, and rows of deleted users; Table B counts only current users' calls. They also load separately, so a new call can land between them.
- Both read D1 live (make a request, refresh, the number goes up), and neither returns passwords or tokens.

```quiz
[
  { "q": "Jev rejects the server's API key with 401. What does your API return, and why?", "options": ["502, because the failure is upstream, not the user's login", "401, passing it on", "403", "500 with Jev's error text"], "answer": 0, "explain": "401 would make the website log the user out." },
  { "q": "Why is api_usage.user_id nullable?", "options": ["So register, login and logout are recorded without using anyone's free calls, and history survives user deletion", "D1 cannot store integers", "Admins have no id", "To save space"], "answer": 0, "explain": "Deleted users' rows become NULL instead of disappearing." },
  { "q": "A user's call is rejected with 429. Does it count toward their 20?", "options": ["No: it never reached the route", "Yes", "Only for admins", "It counts double"], "answer": 0, "explain": "Counting happens after the route runs." },
  { "q": "At which call does the free-allowance warning first appear?", "options": ["21", "20", "19", "1"], "answer": 0, "explain": "Exceeded means more than 20." },
  { "q": "Why does Table A list 15 endpoints when the API has 16?", "options": ["GET /health is not counted", "PATCH is merged with GET", "Admin routes are hidden", "One endpoint is broken"], "answer": 0, "explain": "Unused endpoints still show 0." },
  { "q": "What does COALESCE do in updateTicket()?", "options": ["Keeps a column's value when the request did not send that field", "Joins two tables", "Hashes the text", "Counts rows"], "answer": 0, "explain": "That is what makes the update a PATCH." },
  { "q": "Which code does a request body over 64 KB get?", "options": ["413", "415", "400", "429"], "answer": 0, "explain": "415 is for a body that is not JSON." }
]
```
