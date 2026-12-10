---
title: "Mock final B: a second paper, thirty-six new items"
minutes: 110
---

The second paper, with the same mix and timing as [mock A](#/comp4537-final/mock-final-a) but new items. Take it after you have reviewed A's misses; aim for 80 % or better on the scored items, and treat your written answers as right only if they hit every key point.

## Multiple choice and true or false, items 1 to 26

```quiz
[
  { "q": "Which values are all falsy?", "options": ["`0`, `''`, `null`, `NaN`", "`0`, `'0'`, `[]`, `false`", "`{}`, `[]`, `''`", "`null`, `'false'`, `undefined`"], "answer": 0, "explain": "Lecture 1: undefined, null, 0, false, NaN, ''. A non-empty string and any object are truthy." },
  { "q": "What does `JSON.stringify({a: 1, b: undefined})` return?", "options": ["`'{\"a\":1}'`", "`'{\"a\":1,\"b\":undefined}'`", "`'{\"a\":1,\"b\":null}'`", "it throws"], "answer": 0, "explain": "Lecture 2: properties whose value is undefined are left out." },
  { "q": "Which tool from lecture 3 sends test requests to an API without writing a client?", "options": ["Postman", "Swagger Editor", "MySQL Workbench", "npm"], "answer": 0, "explain": "Lecture 3 and lab 3." },
  { "q": "What does `module.exports` do in a Node file?", "options": ["Makes values available to files that `require` it", "Starts the server", "Imports a module", "Sets a header"], "answer": 0, "explain": "Lecture 4." },
  { "q": "Which request triggers a CORS preflight?", "options": ["A PUT with `Content-Type: application/json`", "A plain GET with no custom headers", "A form POST with text/plain", "A same-origin request"], "answer": 0, "explain": "Lecture 5 and lecture 8: non-simple methods or headers preflight." },
  { "q": "Inside an async function, what does `await p` do when `p` rejects?", "options": ["Throws the rejection reason at that line", "Returns undefined", "Ignores it", "Retries p"], "answer": 0, "explain": "Lecture 6: wrap it in try/catch." },
  { "q": "True or false: an async function always returns a promise.", "type": "tf", "answer": true, "explain": "Lecture 9, slide 3: `return 'Hello'` is the same as `return Promise.resolve('Hello')`." },
  { "q": "Which describes lecture 7's role on the final?", "options": ["Only its first slides and the labs' Node DB code are in scope", "All of it is in scope", "None of it is in scope", "Only writing SQL is in scope"], "answer": 0, "explain": "[The exam](#/comp4537-final/final-format)." },
  { "q": "Which method replaces all current representations of the target resource?", "options": ["PUT", "PATCH", "POST", "HEAD"], "answer": 0, "explain": "Lecture 8." },
  { "q": "What does HEAD return?", "options": ["The same headers as GET, without a body", "Only the body", "Nothing at all", "The OPTIONS reply"], "answer": 0, "explain": "Lecture 8." },
  { "q": "Which status class means the client made an error?", "options": ["4xx", "2xx", "3xx", "5xx"], "answer": 0, "explain": "Lecture 8." },
  { "q": "Which architecture *grew from hundreds of overlapping microservices* and groups them into domains?", "options": ["DOMA", "DDD", "Headless", "API-first"], "answer": 0, "explain": "Lecture 8: Uber's Domain-Oriented Microservice Architecture." },
  { "q": "Where should an Express server read its database password from?", "options": ["`process.env`", "a constant in the route", "the client request", "package.json"], "answer": 0, "explain": "Lecture 8 and lecture 10, slide 22." },
  { "q": "Which is an example of multi-factor authentication?", "options": ["A password plus a code from your phone", "Two passwords", "A password sent twice", "A JWT and a cookie"], "answer": 0, "explain": "Lecture 9: something you know plus something you have." },
  { "q": "What does `xhr.withCredentials = true` do?", "options": ["Includes cookies and auth headers in a cross-origin XHR", "Encrypts the request", "Disables CORS", "Adds an API key"], "answer": 0, "explain": "Lecture 9, slide 30." },
  { "q": "Which key signs a message so others can verify the sender?", "options": ["The sender's private key", "The sender's public key", "The receiver's public key", "A shared secret only"], "answer": 0, "explain": "Lecture 10: anyone with the sender's public key can verify." },
  { "q": "Why is a JWT's payload not a safe place for a password?", "options": ["It is encoded, not encrypted: anyone holding the token can read it", "It is too short", "The signature hides it", "Browsers delete it"], "answer": 0, "explain": "Lecture 10." },
  { "q": "Which cookie attribute mitigates CSRF?", "options": ["SameSite", "HttpOnly", "Path", "Max-Age"], "answer": 0, "explain": "Lecture 10, slide 21, practice 5." },
  { "q": "In lecture 10's tables, what does the resource table's `stat` count?", "options": ["How many times a user consumed that endpoint", "How many users exist", "The API key's length", "The number of failed logins"], "answer": 0, "explain": "Lecture 10, slides 39 and 40." },
  { "q": "In `package.json`, what does `main` set?", "options": ["The module's entry point", "The dependencies", "The version", "The start script's port"], "answer": 0, "explain": "Lecture 11, slide 31." },
  { "q": "Which URI follows lecture 11's recommendation?", "options": ["`/v1/patients/7`", "`/getPatient7`", "`/Patient?action=get&id=7`", "`/v1/patient_read/7`"], "answer": 0, "explain": "Plural nouns, version in the URI." },
  { "q": "Requests to an unversioned `/catalog` should…", "options": ["redirect with 3xx to the latest version", "return 404", "go to v1 forever", "return 400"], "answer": 0, "explain": "Lecture 11, slide 25." },
  { "q": "Leaving a database's default admin password unchanged is which vulnerability?", "options": ["Security misconfiguration", "Injection", "Broken object level authorization", "Mass assignment"], "answer": 0, "explain": "Lecture 12, slide 24." },
  { "q": "A student can call the admin-only `delete_course()`. Which prevention fits?", "options": ["A server-side role check returning 403", "Rate limiting", "Hiding the delete button", "Parameterized queries"], "answer": 0, "explain": "Lecture 12, slide 16." },
  { "q": "In your term project, why did the API return 502 when the AI provider answered 401?", "options": ["The provider rejected the server's key; a 401 would wrongly tell the website the user was logged out", "502 means unauthorized", "The user's JWT had expired", "The database was down"], "answer": 0, "explain": "Term project, status codes." },
  { "q": "In your term project, what stopped the AI from changing a ticket's department?", "options": ["The code saved its answer only as a suggestion the owner had to apply", "The system prompt alone", "Rate limiting", "The HttpOnly cookie"], "answer": 0, "explain": "AI output is untrusted; the code limits what it can do." }
]
```

## What prints, items 27 and 28

```js
async function a() { console.log(1); return 2; }
async function b() {
  const x = await a();
  console.log(x);
  throw new Error('3');
}
b().catch(e => console.log(e.message)).then(() => console.log(4));
console.log(5);
```

```quiz
[
  { "type": "free", "q": "Item 27: what does the code above print, in order?", "model": "1, 5, 2, 3, 4. b calls a, which logs 1 synchronously and returns a promise of 2; await pauses b, so 5 logs next. Then b resumes and logs 2, throws, so b's promise rejects; catch logs 3 and returns a fulfilled promise; then logs 4.", "points": ["1 before 5", "2 after 5 (await)", "3 from catch", "4 after catch"], "rows": 4, "explain": "Lectures 6 and 9." }
]
```

```js
const p = new Promise(resolve => { console.log('x'); resolve('y'); console.log('z'); });
p.then(v => console.log(v));
console.log('w');
```

```quiz
[
  { "type": "free", "q": "Item 28: what does the code above print, and why does z come before y?", "model": "x, z, w, y. The executor runs synchronously when the promise is created, so x and z log immediately; resolve does not stop the executor. then callbacks always run later as microtasks, so w logs before y.", "points": ["executor runs synchronously", "resolve does not end the executor", "then runs after the current code (microtask)", "x z w y"], "rows": 3, "explain": "Lecture 6; lecture 11's executor question." }
]
```

## Short and medium answers, items 29 to 34

```quiz
[
  { "type": "free", "q": "Item 29 (short): give two reasons for microservices from lecture 8.", "model": "One module going down does not take down the whole application; each service can be scaled, deployed and updated on its own (CI/CD), with one responsibility per service.", "points": ["fault isolation", "independent scaling/deployment, single responsibility"], "rows": 3, "explain": "Lecture 8, slide 18." },
  { "type": "free", "q": "Item 30 (short): what are the four OAuth flow steps after a user clicks 'Login with Google'?", "model": "1. The app redirects the user to Google's OAuth endpoint with its client id. 2. The user logs in and Google shows a consent screen listing the requested data. 3. On Allow, Google issues a bearer (access) token and redirects back to the app's registered URL. 4. The app sends the token with each request for the user's data.", "points": ["redirect with client id", "login and consent screen", "token and redirect back", "token sent with later requests"], "rows": 4, "explain": "Lecture 11, slides 9 and 10." },
  { "type": "free", "q": "Item 31 (short): what is the difference between a secret key and a private key?", "model": "A secret key is used in symmetric encryption: the same key locks and opens, so both sides must keep it secret (a JWT signed with HS256 uses one, known only to the server). A private key is half of an asymmetric pair: it is kept by its owner while the matching public key is shared.", "points": ["secret key: symmetric, one key both ways", "private key: one of an asymmetric pair", "public half shared"], "rows": 3, "explain": "Lecture 10, slide 11." },
  { "type": "free", "q": "Item 32 (short): why should rate limiting be applied per account as well as per IP?", "model": "An attacker can spread requests across many IP addresses to bypass an IP limit (lecture 12's rate-limit bypass), and many honest users can share one IP. Limits at the account or application level catch abuse that IP limits miss.", "points": ["IP limits bypassed with many IPs", "shared IPs", "per account/app limits"], "rows": 3, "explain": "Lecture 12, slides 12 and 13." },
  { "type": "free", "q": "Item 33 (medium): explain excessive data exposure with two examples from lecture 12 and three preventions.", "model": "An API returns more data than the client needs or should see. Examples: a profile page needs name and email but the API returns the whole record including a Social Security number; an error message includes the database schema; a grades endpoint returns every grade and relies on the client to filter. Preventions: filter the payload on the server and return as little as possible; encrypt sensitive data; avoid generic to_json()/to_string() serialisers and cherry-pick the properties returned.", "points": ["definition", "two examples", "server-side filtering", "encrypt sensitive data", "cherry-pick fields"], "rows": 6, "explain": "Lecture 12, slides 8 to 10." },
  { "type": "free", "q": "Item 34 (medium): how did your term project protect against CSRF, given that its cookie was SameSite=None? What gap remained?", "model": "SameSite=None means the browser sends the cookie on cross-site requests, so it gives no CSRF protection. The API checked the Origin header on every request and rejected any origin not on its allow-list with 403 before the route ran; browsers send Origin on cross-site POST, PATCH and DELETE, so other sites could not create, change or delete data as the user. CORS alone would not have helped, since it stops reading responses, not sending requests. Gap: some cross-site GETs carry no Origin, so they could use up a user's free calls; one site with SameSite=Strict would close it.", "points": ["None gives no CSRF protection", "Origin allow-list, 403 before the route", "browsers send Origin on state-changing requests", "CORS is not a CSRF defence", "remaining GET gap and the fix"], "rows": 6, "explain": "Term project, login lesson; lecture 10, slide 34." }
]
```

## Coding, items 35 and 36

```quiz
[
  { "type": "free", "q": "Item 35: write an Express `POST /api/v1/profile` that updates only the `firstName` and `lastName` of the logged-in user (`req.user.id`), ignoring any other field in the body, with a parameterized query, and replies 200 with the two fields.", "model": "app.post('/api/v1/profile', requireUser, (req, res) => {\n  const { firstName, lastName } = req.body;          // allow-list\n  if (!firstName || !lastName) return res.status(400).json({ error: 'firstName and lastName required' });\n  db.query('UPDATE user SET firstName = ?, lastName = ? WHERE id = ?',\n    [firstName, lastName, req.user.id], (err) => {\n      if (err) return res.status(500).json({ error: 'Server error' });\n      res.json({ firstName, lastName });\n    });\n});", "points": ["destructure only the allowed fields", "id from req.user, not the body or URL", "? placeholders with a values array", "400 on missing input", "500 on error, 200 with the fields"], "rows": 12, "explain": "Lecture 12, mass assignment and object level authorization." },
  { "type": "free", "q": "Item 36: write a client function `logout()` that calls `POST https://api.example/logout` with the cookie, and the server route that clears a cookie named `token`.", "model": "// client\nasync function logout() {\n  const r = await fetch('https://api.example/logout', { method: 'POST', credentials: 'include' });\n  console.log(r.ok ? 'Logged out' : 'Logout failed ' + r.status);\n}\n// server\napp.post('/logout', (req, res) => {\n  res.cookie('token', '', { httpOnly: true, secure: true, sameSite: 'none', maxAge: 0 });\n  res.json({ message: 'Logged out' });\n});", "points": ["POST with credentials: 'include'", "server sets the same cookie name", "same attributes (HttpOnly, Secure, SameSite)", "Max-Age 0 (or res.clearCookie)", "a response body or status"], "rows": 10, "explain": "Lecture 10, slide 32." }
]
```
