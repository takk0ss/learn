---
title: "Mock final A: thirty-six items across lectures 1 to 12 and the term project"
minutes: 110
---

Thirty-six new items in the final's four kinds. About a third cover lectures 1 to 7, the rest lectures 8 to 12 and the term project, the half the midterm did not test. Take it cold and timed: about 100 minutes, with your printed cheat sheet (the exam allows it) and nothing else. Then review every miss through the lesson its explanation links.

| Part | Items | Minutes |
|---|---|---|
| Multiple choice and true/false | 1 to 26 | about 30 |
| What prints | 27 to 28 | about 6 |
| Short and medium answers | 29 to 34 | about 35 |
| Coding | 35 to 36 | about 25 |

## Multiple choice and true or false, items 1 to 26

```quiz
[
  { "q": "Which declaration is block-scoped and cannot be reassigned?", "options": ["`const`", "`var`", "`let`", "`function`"], "answer": 0, "explain": "Lecture 1: `let` and `const` are block-scoped; only `const` forbids reassignment." },
  { "q": "What does `JSON.parse(localStorage.getItem('cart'))` return when nothing was stored under `cart`?", "options": ["`null`", "`undefined`", "an empty object", "it throws"], "answer": 0, "explain": "Lecture 2: getItem returns null for a missing key, and JSON.parse(null) is null." },
  { "q": "In a REST API, which request reads one order?", "options": ["`GET /orders/1`", "`POST /orders/1/read`", "`GET /getOrder?id=1`", "`PUT /orders`"], "answer": 0, "explain": "Lectures 3 and 11: the URI names the resource; the method names the action." },
  { "q": "In Node, what does `res.writeHead(200, {'Content-Type': 'text/html'})` set?", "options": ["The status code and a response header", "The port", "The request body", "A cookie only"], "answer": 0, "explain": "Lecture 4: the port goes to `listen`." },
  { "q": "A page on `https://a.com` calls `https://b.com/api` with XHR, and the response lacks `Access-Control-Allow-Origin`. What happens?", "options": ["The browser blocks the page from reading the response", "The server refuses the request", "The request is never sent", "The response is read normally"], "answer": 0, "explain": "Lecture 5: CORS is enforced by the browser on the response." },
  { "q": "What does `Promise.resolve(1).then(x => x + 1).then(x => { throw x; }).catch(x => x * 10)` resolve to?", "options": ["20", "2", "10", "it rejects"], "answer": 0, "explain": "Lecture 6: 1 to 2, throw 2, catch returns 20 and the chain is fulfilled." },
  { "q": "True or false: `finally` receives the resolved value as its argument.", "type": "tf", "answer": false, "explain": "Lecture 6: finally takes no argument; it runs on either outcome." },
  { "q": "Which Node module call opens a connection to MySQL in the labs?", "options": ["`mysql.createConnection({...})` then `db.connect(cb)`", "`http.createServer()`", "`fs.readFile()`", "`require('mysql').listen()`"], "answer": 0, "explain": "Lecture 7 and the labs; lecture 11, slide 28." },
  { "q": "Which HTTP method should *only retrieve data*?", "options": ["GET", "POST", "PATCH", "DELETE"], "answer": 0, "explain": "Lecture 8, slide 6." },
  { "q": "A POST creates a new patient. Which status fits best?", "options": ["201 Created", "200 OK", "204 No Content", "302 Found"], "answer": 0, "explain": "Lecture 8: 201 for a created resource." },
  { "q": "Which architecture processes data close to the user's device to reduce latency?", "options": ["Edge computing", "Headless", "DDD", "Serverless"], "answer": 0, "explain": "Lecture 8, slides 16 and 17." },
  { "q": "Which architecture lets one backend serve web, mobile and IoT frontends through APIs, popular in CMS systems?", "options": ["Headless", "Edge computing", "DOMA", "Microservices"], "answer": 0, "explain": "Lecture 8." },
  { "q": "Which type of authentication sends the username and password encoded in a header of every request?", "options": ["Basic", "Token-based", "OAuth", "Multi-factor"], "answer": 0, "explain": "Lecture 9, slide 9." },
  { "q": "A server sets an HttpOnly cookie. What happens when page JavaScript reads `document.cookie`?", "options": ["The HttpOnly cookie is not in it", "It throws an error", "It shows the cookie", "It deletes the cookie"], "answer": 0, "explain": "Lecture 9." },
  { "q": "For a credentialed cross-origin request, which `Access-Control-Allow-Origin` value is refused by the browser?", "options": ["`*`", "the exact client origin", "an https origin", "the same origin"], "answer": 0, "explain": "Lecture 9, slide 30." },
  { "q": "Which key does Tom use to read a message Amir encrypted for him with Tom's public key?", "options": ["Tom's private key", "Amir's public key", "Amir's private key", "Tom's public key"], "answer": 0, "explain": "Lecture 10: what the public key locks, only the matching private key opens." },
  { "q": "Which part of a JWT names the signing algorithm?", "options": ["The header", "The payload", "The signature", "The cookie"], "answer": 0, "explain": "Lecture 10." },
  { "q": "Which token best practice mitigates XSS stealing the token?", "options": ["HttpOnly", "SameSite", "Uniqueness", "Short expiry"], "answer": 0, "explain": "Lecture 10, slide 21: HttpOnly blocks JavaScript access." },
  { "q": "What does `Max-Age=0` on a Set-Cookie do?", "options": ["Deletes the cookie now (logout)", "Makes it permanent", "Makes it HttpOnly", "Sends it only over HTTPS"], "answer": 0, "explain": "Lecture 10, slide 32." },
  { "q": "What does the server's SSL certificate give the browser?", "options": ["The server's public key, used for authentication", "The server's private key", "A JWT", "The user's password hash"], "answer": 0, "explain": "Lecture 11, slide 4." },
  { "q": "True or false: in OAuth the app receives the user's Google password.", "type": "tf", "answer": false, "explain": "Lecture 11, slide 6: access is delegated without giving the password." },
  { "q": "What is Swagger used for?", "options": ["Describing and documenting a REST API in JSON", "Hashing passwords", "Rate limiting", "Hosting the API"], "answer": 0, "explain": "Lecture 11, slide 13." },
  { "q": "An endpoint takes a student id and returns all of that student's grades, expecting the client app to show only one course. Which vulnerability?", "options": ["Excessive data exposure", "Mass assignment", "Injection", "Broken function level authorization"], "answer": 0, "explain": "Lecture 12, slide 9: filter on the server." },
  { "q": "A user sends `{\"name\":\"Ann\",\"isAdmin\":true}` to an update-profile route that saves `req.body` whole. Which vulnerability?", "options": ["Mass assignment", "Broken user authentication", "Security misconfiguration", "Lack of resources"], "answer": 0, "explain": "Lecture 12, slide 21." },
  { "q": "In your term project, why did the cookie need `SameSite=None`?", "options": ["The website and API were on different sites, so Strict would never send it", "None is the most secure", "To stop CSRF", "Browsers require it for HttpOnly"], "answer": 0, "explain": "Term project, login lesson." },
  { "q": "In your term project, what happened on a user's 21st counted call?", "options": ["It was served, and the response flagged the free allowance as used", "It was refused with 429", "The user was logged out", "It was refused with 402"], "answer": 0, "explain": "The spec: continue providing the service after the threshold." }
]
```

## What prints, items 27 and 28

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
(async () => { console.log('D'); await null; console.log('E'); })();
console.log('F');
```

```quiz
[
  { "type": "free", "q": "Item 27: what does the code above print, in order? Explain the position of B.", "model": "A D F C E B. A, D and F run synchronously (the async function runs until its first await). Then the microtask queue: C, then E (the continuation after await). B is a timer callback (a macrotask), so it runs only after all microtasks, even with 0 ms.", "points": ["A D F first (synchronous)", "C before E (microtask order)", "B last: timers wait for microtasks"], "rows": 4, "explain": "Lecture 6 and lecture 9's async/await review." }
]
```

```js
function check(n) {
  return new Promise((resolve, reject) => {
    if (n > 0) resolve(n * 2); else reject('bad');
  });
}
check(3)
  .then(v => { console.log(v); return check(v - 6); })
  .then(v => console.log('ok', v))
  .catch(e => console.log('error', e))
  .finally(() => console.log('done'));
```

```quiz
[
  { "type": "free", "q": "Item 28: what does the code above print?", "model": "6, then error bad, then done. check(3) resolves 6; the first then logs 6 and returns check(0), which rejects 'bad'; the second then is skipped; catch logs error bad; finally logs done.", "points": ["6", "second then skipped", "error bad", "done"], "rows": 3, "explain": "Lecture 6 and lecture 11's chained queries." }
]
```

## Short and medium answers, items 29 to 34

```quiz
[
  { "type": "free", "q": "Item 29 (short): what is the difference between PUT and PATCH?", "model": "PUT replaces the whole resource with the body sent; PATCH changes only the fields sent and keeps the rest.", "points": ["PUT replaces all", "PATCH partial"], "rows": 2, "explain": "Lecture 8." },
  { "type": "free", "q": "Item 30 (short): why must an API key for an AI provider never be in client-side JavaScript?", "model": "Anything sent to the browser can be read by any user (view source, dev tools), so they could copy the key and use the provider at the owner's cost or beyond its limits. The backend keeps the key in an environment variable and calls the provider itself.", "points": ["client code is readable by anyone", "key could be stolen and misused", "keep it on the server, env variable"], "rows": 3, "explain": "Term project spec; lecture 12, misconfiguration." },
  { "type": "free", "q": "Item 31 (short): name four of lecture 12's eight vulnerabilities.", "model": "Any four of: broken user authentication; excessive data exposure; lack of resources due to no rate limiting; broken function level authorization; broken object level authorization; mass assignment; security misconfiguration; injection.", "points": ["four correct names"], "rows": 2, "explain": "Lecture 12." },
  { "type": "free", "q": "Item 32 (short): what makes a JWT 'stateless', and what is the trade-off?", "model": "The token carries its own signed claims (user id, expiry), so the server verifies it with its secret and needs no stored session. The trade-off: it cannot easily be revoked before it expires, so expiry is kept short.", "points": ["self-contained signed claims", "no server session state", "hard to revoke, keep expiry short"], "rows": 3, "explain": "Lecture 10." },
  { "type": "free", "q": "Item 33 (medium): explain how an attacker uses the input `Sara brown' union select * from patient -- ` against a route that builds `WHERE name = '...'` from user input, and how to fix the route.", "model": "The program wraps the input in quotes. The attacker's quote closes the string early, union select * from patient appends a query returning every row, and '-- ' comments out the program's closing quote so the SQL stays valid. One row was expected; the whole table comes back, and the same trick could modify or delete data. Fix: a parameterized query, WHERE name = ? with the value passed separately, so the library escapes it and it is never read as SQL.", "points": ["quote closes the string", "UNION SELECT adds rows", "-- comments out the trailing quote", "whole table leaked", "fix: ? placeholder, value separate"], "rows": 6, "explain": "Lecture 12, slides 27 to 29." },
  { "type": "free", "q": "Item 34 (medium): describe how your term project kept a user logged in across requests from a website on a different site, and one limit of that design.", "model": "Login checked the password against a salted slow hash (PBKDF2, 100,000 iterations), then signed an HS256 JWT holding only the user id and a 2-hour expiry with a secret kept outside the code, and set it in a cookie that is HttpOnly, Secure, SameSite=None, Path=/api/v1. The website sent every request with credentials: 'include'; the API answered CORS with the exact origin and Allow-Credentials: true, verified the token on protected routes and read the role from the database; a disallowed Origin got 403 against CSRF. Limit: the third-party cookie can be blocked by Safari or Incognito; or a copied token stays valid until it expires after logout.", "points": ["hashed password check", "signed JWT with id and expiry, secret outside code", "HttpOnly, Secure, SameSite=None cookie", "credentials: 'include' + exact Allow-Origin + Allow-Credentials", "token verified per request, role from DB", "Origin check", "a real limit"], "rows": 8, "explain": "Term project, login lesson." }
]
```

## Coding, items 35 and 36

```quiz
[
  { "type": "free", "q": "Item 35: write Express middleware that blocks a fourth login attempt from the same IP within the server's lifetime with 429, and counts failed attempts in the login route.", "model": "const loginAttempts = {};\napp.use('/login', (req, res, next) => {\n  if ((loginAttempts[req.ip] || 0) >= 3) {\n    return res.status(429).json({ message: 'Too many login attempts. Try again later.' });\n  }\n  next();\n});\napp.post('/login', async (req, res) => {\n  const ok = await checkPassword(req.body.email, req.body.password);\n  if (!ok) {\n    loginAttempts[req.ip] = (loginAttempts[req.ip] || 0) + 1;\n    return res.status(401).json({ error: 'Wrong email or password' });\n  }\n  loginAttempts[req.ip] = 0;\n  res.json({ message: 'Logged in' });\n});", "points": ["per-IP counter object", "middleware on /login checks >= 3", "429 with a message, no next()", "next() otherwise", "increment on failure, reset on success"], "rows": 12, "explain": "Lecture 12, slide 7." },
  { "type": "free", "q": "Item 36: write `GET /api/v1/tickets/:id` that returns the ticket only if it belongs to the logged-in user (`req.user.id`, set by earlier middleware), using a parameterized query; anything else is 404.", "model": "app.get('/api/v1/tickets/:id', requireUser, (req, res) => {\n  db.query('SELECT * FROM tickets WHERE id = ? AND user_id = ?',\n    [req.params.id, req.user.id], (err, rows) => {\n      if (err) return res.status(500).json({ error: 'Server error' });\n      if (rows.length === 0) return res.status(404).json({ error: 'Not found' });\n      res.json(rows[0]);\n    });\n});", "points": ["requireUser before the handler", "WHERE id = ? AND user_id = ?", "values array", "404 when empty", "500 on error", "res.json(rows[0])"], "rows": 12, "explain": "Lecture 12 #5; term project." }
]
```
