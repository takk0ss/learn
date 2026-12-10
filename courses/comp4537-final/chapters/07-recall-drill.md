---
title: "Recall drill: every fixed list in lectures 8 to 12 and the term project (closed book)"
minutes: 25
---

Closed book: answer each block from memory, with no slides, notes or cheat sheet open, then check yourself. These are the lists the final can ask for word for word. For lectures 1 to 7, run the midterm's [recall drill](#/comp4537-midterm/recall-drill-all) too.

## Lecture 8: verbs, status classes, architectures

```quiz
[
  { "type": "fill", "q": "Slide 6's six HTTP methods, written in capitals, in the slide's order.", "code": "1. ___   only retrieve data\n2. ___   same as 1, without the body\n3. ___   submit an entity; often creates\n4. ___   replace all current representations\n5. ___   partial modification\n6. ___   delete the resource", "answer": ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"], "explain": "[Lecture 8: verbs](#/comp4537-l8/verbs-and-status-codes)" },
  { "type": "match", "q": "Match each status class with its meaning.", "pairs": [["1xx", "informational"], ["2xx", "success"], ["3xx", "redirection"], ["4xx", "client error"], ["5xx", "server error"]], "explain": "Lecture 8." },
  { "type": "match", "q": "Match each code with when an API returns it.", "pairs": [["201", "a POST created a resource"], ["204", "success with no body, e.g. the preflight reply"], ["401", "not authenticated"], ["403", "authenticated but not allowed"], ["429", "too many requests"], ["500", "unexpected server error"]], "explain": "Lecture 8." },
  { "type": "match", "q": "Match each architecture with its one-line definition.", "pairs": [["Microservices", "small independent services, one per function, talking over APIs"], ["Serverless", "the cloud provider deploys and scales; you write business logic"], ["API-first", "the API is designed first, as the primary focus"], ["Edge computing", "process data near its source to cut latency"], ["Headless", "one backend, many frontends (web, mobile, IoT)"], ["DDD", "bounded contexts"], ["DOMA", "microservices grouped into domains (Uber)"]], "explain": "[Lecture 8: architectures](#/comp4537-l8/modern-architectures)" }
]
```

## Lecture 9: authentication

```quiz
[
  { "type": "match", "q": "Match each authentication type with how it works.", "pairs": [["Basic", "credentials encoded in a header of every request"], ["Token-based", "server issues a token with user info and expiry; client sends it back"], ["OAuth", "grant another site limited access without sharing your password"], ["Multi-factor", "something you know, have, or are"]], "explain": "[Lecture 9](#/comp4537-l9/why-secure-and-authentication)" },
  { "type": "match", "q": "Match each threat from slide 7 with its defence.", "pairs": [["Man in the middle", "TLS (HTTPS)"], ["Stolen password table", "hash, don't encrypt"], ["Script reading the token", "HttpOnly cookie"], ["Cross-origin cookie not sent", "withCredentials + Allow-Credentials"]], "explain": "Lecture 9." }
]
```

## Lecture 10: keys, tokens, cookies

```quiz
[
  { "type": "reorder", "q": "Slide 21's eight best practices for tokens, in order.", "lines": ["Secure generation", "Uniqueness", "Transmission security (HTTPS)", "HttpOnly (against XSS)", "SameSite (against CSRF)", "Secure", "Expiration (short, refreshed)", "Storage (hashed on the server)"], "explain": "[Lecture 10: JWT](#/comp4537-l10/jwt)" },
  { "type": "match", "q": "Match each use of a key with the key.", "pairs": [["only Tom can read it", "Tom's public key encrypts"], ["Tom reads it", "Tom's private key decrypts"], ["proves Amir sent it", "Amir's private key signs"], ["anyone checks Amir sent it", "Amir's public key verifies"]], "explain": "[Lecture 10: keys](#/comp4537-l10/keys-and-signing)" },
  { "type": "match", "q": "Match each JWT part with what it holds.", "pairs": [["Header", "the algorithm, e.g. HS256"], ["Payload", "the claims: user id, exp"], ["Signature", "header and payload signed with the secret"]], "explain": "Lecture 10." },
  { "type": "match", "q": "Match each Set-Cookie attribute with its job.", "pairs": [["HttpOnly", "JavaScript cannot read it"], ["Secure", "HTTPS only"], ["SameSite=None", "sent cross-site (needs Secure)"], ["Path=/", "sent to every path"], ["Max-Age=0", "delete it now"]], "explain": "[Lecture 10: login review](#/comp4537-l10/login-review-and-csrf)" },
  { "type": "reorder", "q": "Slide 3's four rules for tables, in order.", "lines": ["Do not use the same table for two entities", "Do not use the same column for two purposes", "Connect related tables explicitly with foreign keys", "Combining entities may be faster but violates 2NF and invites anomalies"], "explain": "[Lecture 10: API keys](#/comp4537-l10/api-keys-and-usage)" }
]
```

## Lecture 11: SSL, OAuth, design

```quiz
[
  { "type": "reorder", "q": "OAuth onboarding, slide 8, in order.", "lines": ["The app owner logs in to the developer console and enters the app's details", "The owner lists what user information the app needs", "Google creates a client key/ID and a secret key", "The app shows the Login with Google button using those keys"], "explain": "[Lecture 11](#/comp4537-l11/ssl-oauth-bearer)" },
  { "type": "reorder", "q": "OAuth login flow, slides 9 and 10, in order.", "lines": ["The app redirects the user to Google with its client id", "The user logs in; Google shows the consent screen", "On Allow, Google issues a bearer token and redirects back", "The app sends the token with each request for the user's data"], "explain": "Lecture 11." },
  { "type": "match", "q": "Match each part of `http://example.com/api/orders/1?name=value`.", "pairs": [["example.com", "domain: the physical server"], ["/api/orders/1", "URI: maps to a script or method"], ["?name=value", "query string: values for a GET"]], "explain": "[Lecture 11: design](#/comp4537-l11/swagger-and-api-design)" },
  { "type": "match", "q": "Slide 25: match each versioning question with its answer.", "pairs": [["Where does the version go?", "in the URI, /v1/catalog"], ["What does /catalog map to?", "the latest, via a 3xx redirect"], ["When do you start?", "before the first release"], ["When is a new version needed?", "only for a breaking change"]], "explain": "Lecture 11." },
  { "type": "match", "q": "Match each package.json field with its meaning.", "pairs": [["name", "the app's name, lower case"], ["main", "the entry point"], ["dependencies", "external modules needed to run"]], "explain": "[Lecture 11: package.json](#/comp4537-l11/sql-promises-and-hashing)" }
]
```

## Lecture 12: the eight vulnerabilities

```quiz
[
  { "type": "reorder", "q": "The eight vulnerabilities in the lecture's order.", "lines": ["Broken user authentication", "Excessive data exposure", "Lack of resources (no rate limiting)", "Broken function level authorization", "Broken object level authorization", "Mass assignment", "Security misconfiguration", "Injection"], "explain": "[Lecture 12](#/comp4537-l12/misconfiguration-and-injection)" },
  { "type": "match", "q": "Match each vulnerability with its key prevention.", "pairs": [["Broken user authentication", "MFA, session timeout, lockout"], ["Excessive data exposure", "filter on the server, cherry-pick fields"], ["Lack of resources", "rate limiting, throttling, validation"], ["Function level authorization", "server-side role check, 403"], ["Object level authorization", "object-level access control"], ["Mass assignment", "whitelist the properties"], ["Security misconfiguration", "disable extras, no plain-text secrets"], ["Injection", "parameterized queries"]], "explain": "Lecture 12." },
  { "type": "match", "q": "Match each piece of the injected input with what it does.", "pairs": [["' after Sara brown", "closes the program's string"], ["union select * from patient", "appends a query returning every row"], ["-- (with a space)", "comments out the closing quote"], ["? placeholder", "the fix: the value is escaped"]], "explain": "Lecture 12, slide 28." }
]
```

## The term project

```quiz
[
  { "type": "match", "q": "Match each failure in your API with its status code.", "pairs": [["no or expired cookie", "401"], ["not an admin, or Origin not allowed", "403"], ["someone else's ticket", "404"], ["email already registered", "409"], ["body over 64 KB", "413"], ["body not JSON", "415"], ["too many requests", "429"], ["the AI provider failed or rejected the key", "502"]], "explain": "[Term project: status codes](#/comp4537-term-project/endpoints-database-usage)" },
  { "type": "match", "q": "Match each threat with your project's method.", "pairs": [["Stolen password table", "PBKDF2, 100,000 iterations, salt"], ["XSS stealing the token", "HttpOnly cookie"], ["CSRF", "Origin allow-list, 403"], ["SQL injection", "? placeholders with bind()"], ["Role escalation at register", "role ignored, always 'user'"], ["AI changing data", "saved only as a suggestion"]], "explain": "[Term project: security](#/comp4537-term-project/security-checklist)" }
]
```
