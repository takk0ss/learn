---
title: "Login: PBKDF2, an HS256 JWT in an HttpOnly cookie, CORS and the Origin check"
minutes: 15
---

Your login is lectures 9 and 10 built for real, on two sites. Each choice below has a reason a marker can ask about.

## Passwords: PBKDF2, not bcrypt

`hashPassword()` in `auth.js` uses **PBKDF2-SHA256, 100,000 iterations, a random 16-byte salt**, from the Web Crypto API built into Workers. D1 stores one string per user:

```text
pbkdf2$100000$<salt>$<hash>
```

Login re-runs PBKDF2 on the typed password with the stored salt and iterations and compares. The password itself is never stored or returned.

Why not `bcrypt.hash(pw, 10)` as in lecture 11? PBKDF2 is built in, and in local tests it used about **15 ms of CPU against about 105 ms** for bcryptjs at cost 10, which matters on a Worker's per-request CPU limit. Same idea as bcrypt: a salt so equal passwords hash differently, and many rounds so guessing is slow. (The spec said a library "such as bcrypt"; you used the platform's built-in one.)

## Register and log in

- **Register** checks the email and password, ignores any `role` in the body (new users are always `user`: mass assignment), stores the hash, returns **201** with the user's details and **no token in the body**. An email already registered (unique, ignoring case) gets **409**.
- **Login** checks the hash and sets the cookie. A wrong email or password gets **401**.

## The JWT: HS256, only `sub` and `exp`

- The payload holds only the user id (`sub`) and the expiry (`exp`), **2 hours** after login.
- Signed with **HS256** using `JWT_SECRET`, stored as a Worker secret, never in the code.
- **Signed, not encrypted**: signing stops tampering, but anyone with the token can read the payload, so nothing private goes in.
- `verifyToken()` **accepts only HS256**, then checks the signature and expiry. That blocks the `"alg": "none"` trick, where an attacker sends an unsigned token claiming no algorithm.
- The **role is read from D1 on every request**, not stored in the token, so promoting or demoting a user applies on the next request.

## The cookie

```text
Set-Cookie: session=<jwt>; HttpOnly; Secure; SameSite=None; Path=/api/v1; Max-Age=7200
```

| Attribute | Why |
|---|---|
| `HttpOnly` | page JavaScript cannot read it; `document.cookie` in the console does not show `session` |
| `Secure` | HTTPS only; browsers require it with `SameSite=None` |
| `SameSite=None` | the website and API are **different sites**, so `Strict` would never send the cookie |
| `Path=/api/v1` | sent only to API routes, not to `/doc/` |
| `Max-Age=7200` | 2 hours, the same as the JWT's `exp` |

**Origin vs site:** an origin is scheme + host + port. A site is the registrable domain (with special rules for shared domains like `pages.dev`). Your website and API differ in both, so the login cookie is a **third-party cookie**: it works in Chrome with third-party cookies allowed, and may fail in Safari or Incognito.

**Why you switched from Strict to None:** the final deployment put the two on different sites. Keeping `Strict` would mean moving both under one domain (two subdomains of one site).

**Logout** returns the same cookie with `Max-Age=0`. It clears the browser's copy; a JWT copied elsewhere still works until its 2 hours are up. Fixing that would need a token blacklist or server-side sessions.

## CORS: one allowed origin, with credentials

The Worker answers preflight `OPTIONS` with **204** and sends `Access-Control-Allow-Origin` set to the website's exact origin (`CLIENT_ORIGIN`, no trailing slash), never `*`, plus `Access-Control-Allow-Credentials: true`. The client's shared `api.js` uses `credentials: 'include'` on every call.

## CSRF: the Origin check

`SameSite=None` gives **no** CSRF protection. So `worker.js` **rejects any request whose `Origin` is not allowed with 403, before the route runs**. Browsers always send `Origin` on cross-site POST, PATCH and DELETE, so another site cannot create, edit or delete tickets as your user.

- CORS alone would not do this: it stops other sites *reading* responses, not *sending* requests.
- Requests with **no** `Origin` (plain `curl`) are allowed through, but still need a valid cookie on protected routes.
- Known gap: some cross-site GETs carry no `Origin`. They cannot change tickets or read the response, but could use up a user's free calls.

## Admin routes

`requireAdmin` checks the role loaded from D1 and returns **403**; hiding the Admin link in the page is not the protection.

```quiz
[
  { "q": "What does D1 store for a password?", "options": ["`pbkdf2$iterations$salt$hash`", "the password", "the password encrypted with the JWT secret", "a bcrypt hash and the password"], "answer": 0, "explain": "PBKDF2-SHA256, 100,000 iterations, 16-byte salt." },
  { "q": "Why read the user's role from D1 on each request instead of putting it in the JWT?", "options": ["A role change applies on the next request", "JWTs cannot hold strings", "It makes tokens shorter", "HS256 forbids it"], "answer": 0, "explain": "A role in a token would stay valid until the token expires." },
  { "q": "What does accepting only HS256 in verifyToken() stop?", "options": ["Tokens that claim alg none and carry no signature", "XSS", "CSRF", "SQL injection"], "answer": 0, "explain": "The algorithm is fixed by the server, not read from the token." },
  { "q": "Why is the cookie SameSite=None and not Strict?", "options": ["The website and API are different sites, so Strict would never send it", "None is more secure", "Strict breaks HttpOnly", "Strict needs HTTP"], "answer": 0, "explain": "Strict would need both on one site." },
  { "q": "What stops another website from POSTing to the API with the user's cookie?", "options": ["The Worker rejects disallowed Origin headers with 403 before the route", "SameSite=None", "HttpOnly", "Max-Age"], "answer": 0, "explain": "Browsers send Origin on cross-site POST, PATCH and DELETE." },
  { "q": "True or false: after logout, a copied JWT stops working immediately.", "type": "tf", "answer": false, "explain": "Logout clears the browser cookie; the token is valid until exp (2 hours)." },
  { "q": "Why might login fail in Safari or Incognito?", "options": ["The session cookie is a third-party cookie, which they block", "They do not support HTTPS", "They block CORS", "They lack Web Crypto"], "answer": 0, "explain": "Different sites make it third-party." }
]
```
