---
title: "A bug you fixed, the known limits, and how you would change things"
minutes: 12
---

Markers and exam questions like "describe a bug you found" and "how would you change X". These are your team's real answers.

## The ticket mix-up: a race condition

1. **Symptom:** start AI triage on ticket 1, open ticket 2 before it finishes, then click Save after triage returns. **Ticket 2's text could be saved into ticket 1.**
2. **Cause:** the page kept the open ticket in one variable, `current`. The late triage response set it back to ticket 1 while the form still showed ticket 2. No test covered overlapping actions.
3. **How it was found:** an AI coding assistant (Claude Code) flagged it while reviewing the tickets page; the team reproduced it by running the real page code against fake API responses with the triage response delayed. Disclose the AI help, as the spec requires, and be able to explain the code yourself.
4. **Fix:** `ticketAction()` lets only one action (open, save, triage, apply, delete) run at a time, with a `busy` flag; the Open buttons are disabled meanwhile and re-enabled in `finally`, so an error cannot leave them stuck.
5. **Test:** a new test that failed before the fix and passes after.

A second one: a **late response** for call 20 could arrive after call 21 and hide the warning. `showUsage()` now ignores a count lower than the one already shown.

Both are lecture 6's lesson in practice: asynchronous results arrive in any order, so code must not assume the order it sent them in.

## Known limits: say them, with the fix

| Limit | Better design |
|---|---|
| Third-party cookie: login may fail in Safari or Incognito | put website and API on one site and go back to `SameSite=Strict` |
| Some cross-site GETs could use a user's free calls | same fix: one site, `Strict` |
| Admins do not see the 20-call banner (their calls are still counted) | show the warning to every user, as the spec says |
| Logout does not revoke a copied JWT | a revoked-token list or server-side sessions |
| Minimum password length is 3 (to fit the spec's demo password) | require longer passwords |
| The self-hosted model depends on one home PC and a temporary tunnel | a hosted server, or a tunnel with a fixed address |
| AI suggestions can be wrong; accuracy measured on 60 tickets | a larger labelled test set |

## How you would change things

| Change | Where |
|---|---|
| Show the warning to admins | `worker.js`: drop `&& ctx.user.role !== 'admin'`; update its test and the docs |
| Free calls 20 to 30 | `FREE_API_CALLS` in `worker.js`, the warning text, stats in `db.js`, page text, docs, tests (20 appears in several places) |
| Login lasts 1 hour | `SESSION_TTL_SEC` in `auth.js`: sets both the JWT `exp` and the cookie `Max-Age` |
| Subject limit 200 to 100 | the server check in `tickets.js` first, then messages, the client's `LIMITS`, the form, docs, tests |
| Add a `closed` status | a **new migration** to change the `CHECK` rule (SQLite rebuilds the table); never edit a migration already applied |
| Add a GET route | add to `routes.js`, call `requireUser(ctx)` for private data, SQL in `db.js`, docs, tests; it appears in Table A by itself |

## Debugging: first thing to check

| Symptom | Check |
|---|---|
| login 200, next page back at login | the browser blocked the third-party cookie |
| CORS error in the console | the `OPTIONS` request and `CLIENT_ORIGIN`: exact origin, no trailing `/` |
| CSP blocked the request | `connect-src` in the website's `_headers` |
| 401 / 403 / 404 on a ticket that exists | missing or expired cookie / role or Origin / which user owns it |
| only the local model gives 502 | the inference service, the tunnel, the tunnel URL and token secrets |

```quiz
[
  { "q": "What caused the ticket mix-up bug?", "options": ["A late triage response reset the shared 'current ticket' while another ticket was open", "SQL injection", "A CORS error", "An expired JWT"], "answer": 0, "explain": "A race between asynchronous actions." },
  { "q": "Why are the Open buttons re-enabled in `finally`?", "options": ["So they come back even if the action throws", "finally runs first", "To speed up the request", "To log the user out"], "answer": 0, "explain": "Lecture 6: finally runs after resolve or reject." },
  { "q": "Which change sets both the JWT expiry and the cookie Max-Age?", "options": ["SESSION_TTL_SEC in auth.js", "FREE_API_CALLS", "CLIENT_ORIGIN", "a new migration"], "answer": 0, "explain": "One constant keeps them equal." },
  { "q": "How would you add a `closed` ticket status?", "options": ["A new migration that updates the CHECK rule", "Edit migration 0003", "Change only the client menu", "Add it to the JWT"], "answer": 0, "explain": "Never edit an applied migration; the server check matters most." },
  { "q": "What would remove both the third-party-cookie and cross-site-GET limits?", "options": ["Hosting website and API on one site with SameSite=Strict", "Longer passwords", "A bigger rate limit", "Switching to bcrypt"], "answer": 0, "explain": "Same-site requests carry a Strict cookie; cross-site ones do not." }
]
```
