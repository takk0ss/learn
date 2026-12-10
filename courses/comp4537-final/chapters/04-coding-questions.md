---
title: "Seven coding questions: Express, credentials, JWT, parameterized SQL, promises"
minutes: 60
---

The final's coding answers are written in the Learning Hub's text box: no editor, no running. Each question below has a rubric to tick, then a model listing. Write the skeleton first (requires, the route, the response), then the details. Exact syntax is forgiven more than a missing step, so get every step down. For lecture 4 to 6 code (the http-module server, XHR, promise chains), redo the midterm's [coding questions](#/comp4537-midterm/coding-questions).

## F1: an Express server with CORS and two routes

```quiz
[
  { "type": "free", "q": "Write an Express server on port 3000 that allows requests from `https://client.example`, answers `GET /api/v1/patients` with a JSON array, and answers `POST /api/v1/patients` by reading a JSON body `{name}` and replying 201 with the new patient.", "model": "See the listing below.", "points": ["require('express'), app = express()", "app.use(express.json())", "CORS middleware: Allow-Origin, Allow-Methods, Allow-Headers, next()", "OPTIONS answered (204)", "app.get with res.json", "app.post reads req.body.name, res.status(201).json", "app.listen(3000)"], "rows": 12, "explain": "Lecture 8, slides 24 to 30." }
]
```

### Model answer

```js
const express = require('express');
const app = express();
app.use(express.json());                        // parse JSON bodies into req.body

app.use((req, res, next) => {                   // CORS on every response
  res.header('Access-Control-Allow-Origin', 'https://client.example');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);   // preflight
  next();
});

const patients = [{ id: 1, name: 'Sara Brown' }];

app.get('/api/v1/patients', (req, res) => res.json(patients));

app.post('/api/v1/patients', (req, res) => {
  if (!req.body.name) return res.status(400).json({ error: 'name required' });
  const p = { id: patients.length + 1, name: req.body.name };
  patients.push(p);
  res.status(201).json(p);
});

app.listen(3000);
```

## F2: a client that logs in and calls a protected route with the cookie

```quiz
[
  { "type": "free", "q": "Write browser code that POSTs `{email, password}` as JSON to `https://api.example/login`, then calls `GET https://api.example/me` with the login cookie and prints the response. The API is on another origin.", "model": "See the listing below.", "points": ["POST with Content-Type: application/json and JSON.stringify", "credentials: 'include' (or xhr.withCredentials = true) on both requests", "checks the status", "second request after the first completes (await or then)", "prints the parsed JSON"], "rows": 12, "explain": "Lectures 9 and 10: without credentials the browser drops the cross-origin cookie and /me returns 401." }
]
```

### Model answer

```js
async function loginThenMe(email, password) {
  const login = await fetch('https://api.example/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',                       // store the Set-Cookie
    body: JSON.stringify({ email, password })
  });
  if (!login.ok) { console.log('Login failed:', login.status); return; }

  const me = await fetch('https://api.example/me', { credentials: 'include' });  // send it
  console.log(me.status, await me.json());
}
```

The same with XHR sets `xhttp.withCredentials = true` before `send()`. The server must answer with `Access-Control-Allow-Credentials: true` and the exact client origin.

## F3: login that sets a JWT in an HttpOnly cookie

```quiz
[
  { "type": "free", "q": "Write an Express `POST /login` that checks the password against a stored bcrypt hash and, if it matches, sets a JWT valid for 1 hour in an HttpOnly, Secure, SameSite=None cookie. Wrong credentials get 401.", "model": "See the listing below.", "points": ["look up the user by email (parameterized)", "await bcrypt.compare(password, hash)", "401 on no user or mismatch", "jwt.sign with { id } payload, secret from process.env, expiresIn", "res.cookie with httpOnly, secure, sameSite: 'none', maxAge", "no token in the JSON body"], "rows": 12, "explain": "Lecture 10, slides 16 to 24; lecture 11, slide 33." }
]
```

### Model answer

```js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const rows = await db.promise('SELECT id, hash FROM user WHERE email = ?', [email]);
  if (rows.length === 0 || !(await bcrypt.compare(password, rows[0].hash))) {
    return res.status(401).json({ error: 'Wrong email or password' });
  }
  const token = jwt.sign({ id: rows[0].id }, process.env.TOKEN_SECRET,
                         { algorithm: 'HS256', expiresIn: '1h' });
  res.cookie('token', token, { httpOnly: true, secure: true,
                               sameSite: 'none', maxAge: 60 * 60 * 1000 });
  res.json({ message: 'Logged in' });
});
```

Here `db.promise(sql, values)` is lecture 11's wrapper with a values array passed to `db.query`. The same message for an unknown email and a wrong password avoids revealing which emails exist.

## F4: middleware that verifies the JWT and an admin-only route

```quiz
[
  { "type": "free", "q": "Write Express middleware `requireUser` that reads the JWT from the `token` cookie, verifies it, and sets `req.user`, answering 401 if it is missing or invalid. Then protect `DELETE /api/v1/courses/:id` so only a user whose role is `admin` can run it.", "model": "See the listing below.", "points": ["reads req.cookies.token (cookie-parser)", "jwt.verify with the secret, in try/catch", "401 when missing or invalid", "loads the user / role and sets req.user, calls next()", "role check returns 403", "route chain: requireUser, requireAdmin, handler"], "rows": 12, "explain": "Lecture 12, slides 14 to 16 (function level authorization)." }
]
```

### Model answer

```js
const cookieParser = require('cookie-parser');
app.use(cookieParser());

async function requireUser(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Not logged in' });
  try {
    const { id } = jwt.verify(token, process.env.TOKEN_SECRET, { algorithms: ['HS256'] });
    const rows = await db.promise('SELECT id, role FROM user WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(401).json({ error: 'No such user' });
    req.user = rows[0];
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') return res.status(403).send('You are not authorized to perform this action');
  next();
}

app.delete('/api/v1/courses/:id', requireUser, requireAdmin, async (req, res) => {
  await db.promise('DELETE FROM course WHERE id = ?', [req.params.id]);
  res.sendStatus(204);
});
```

## F5: fix the SQL injection

```js
app.get('/API/v1/patients/', (req, res) => {
  let q = `SELECT * FROM patient WHERE name = '${req.query.name}'`;
  connection.query(q, (err, result) => { res.json(result); });
});
```

```quiz
[
  { "type": "free", "q": "Rewrite the route above so it is not open to SQL injection, and return 404 when no patient matches.", "model": "See the listing below.", "points": ["? placeholder in the SQL", "value passed in an array as the second argument", "error handled (500)", "404 when result is empty", "res.json(result) otherwise"], "rows": 10, "explain": "Lecture 12, slide 29." }
]
```

### Model answer

```js
app.get('/API/v1/patients/', (req, res) => {
  const q = 'SELECT * FROM patient WHERE name = ?';
  connection.query(q, [req.query.name], (err, result) => {
    if (err) return res.status(500).json({ error: 'Server error' });
    if (result.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(result);
  });
});
```

With the input `Sara brown' union select * from patient -- `, the whole string is now searched for as a name: no row matches and the response is 404.

## F6: update only if the row exists, with promises

```quiz
[
  { "type": "free", "q": "Using a `db.promise(sql, values)` function that returns a promise of the rows, write `PUT /api/v1/patients/:id` that selects the patient first, updates the name from the JSON body if found, and answers 404 if not. Use a promise chain (not async/await).", "model": "See the listing below.", "points": ["SELECT with ? and req.params.id", "first .then checks result.length", "returns the UPDATE promise to chain it", "throws/rejects for not found", "second .then sends 200", ".catch sends 404 or 500"], "rows": 12, "explain": "Lecture 11, slides 27 to 30." }
]
```

### Model answer

```js
app.put('/api/v1/patients/:id', (req, res) => {
  db.promise('SELECT * FROM patient WHERE patientid = ?', [req.params.id])
    .then(rows => {
      if (rows.length === 0) throw { status: 404, message: 'Not Found' };
      return db.promise('UPDATE patient SET name = ? WHERE patientid = ?',
                        [req.body.name, req.params.id]);
    })
    .then(result => res.json({ updated: result.affectedRows }))
    .catch(err => res.status(err.status || 500).json({ error: err.message || 'Server error' }));
});
```

## F7: hash a password at registration

```quiz
[
  { "type": "free", "q": "Write `POST /register` that hashes the password with bcrypt (10 salt rounds) and inserts the user with role `user`, ignoring any role in the body. A duplicate email returns 409.", "model": "See the listing below.", "points": ["await bcrypt.hash(password, 10)", "parameterized INSERT", "role fixed to 'user' (mass assignment)", "duplicate email: 409", "201 on success, no hash in the response"], "rows": 12, "explain": "Lecture 11, slide 33; lecture 12, slides 20 to 22." }
]
```

### Model answer

```js
app.post('/register', async (req, res) => {
  const { email, password } = req.body;          // role is never read from the body
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  try {
    const hash = await bcrypt.hash(password, 10);
    await db.promise('INSERT INTO user (email, hash, role) VALUES (?, ?, ?)', [email, hash, 'user']);
    res.status(201).json({ email, role: 'user' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Email already registered' });
    res.status(500).json({ error: 'Server error' });
  }
});
```
