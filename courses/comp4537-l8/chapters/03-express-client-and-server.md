---
title: "Express: a patients API, client and server"
minutes: 18
---

Slides 21 to 39 build one clinic API twice: first with Node's `http` module, then with Express and MySQL. The client is the same XHR page both times. A coding question on the final is likely to ask for one of these routes.

## The client: one XHR function per verb (slides 22 to 25, 35, 37 to 39)

The page has a button per operation and one shared root:

```html
<button type="button" onclick="put()">put:update</button>
<button type="button" onclick="getAll()">getAll</button>
<button type="button" onclick="getOne()">getOne</button>
<div id="demo">no response yet!</div>
<script>
  const xhttp = new XMLHttpRequest();
  const endPointRoot = "http://localhost:8888/API/v1/";
  const paramsJson = { name: "Sarah Melody" };
  const resource = "patients/";
</script>
```

Each function changes only the method, the URL and the body:

```js
function getOne() {
  const id = "1";
  xhttp.open("GET", endPointRoot + resource + id, true);
  xhttp.send();
  xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      document.getElementById("demo").innerHTML = this.responseText;
    }
  };
}

function put() {                       // with JSON
  const id = "1";
  const url = endPointRoot + resource + id;
  xhttp.open("PUT", url, true);
  xhttp.setRequestHeader("Content-type", "application/json; charset=utf-8");
  xhttp.send(JSON.stringify(paramsJson));
  xhttp.onreadystatechange = function () { /* same as getOne */ };
}
```

`getAll` is `getOne` without the id. Slide 23's `post()` sends `application/x-www-form-urlencoded` data (`name=John&age=23`) to `endPointRoot + "patient/"`.

## The http-module server: CORS headers, constants, the body stream (slides 27 and 28)

Slide 27's arrows say *List all string literals at top. Avoid hard coded strings everywhere* and *Taking care of CORS*:

```js
const http = require('http');
const GET = 'GET';
const PUT = 'PUT';
const OPTIONS = 'OPTIONS';
const POST = 'POST';
const endPointRoot = "/API/v1/";

http.createServer(function (req, res) {
  res.writeHead(200, {
    "Content-Type": "text/html",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "*"
  });
  // route on req.method and the URL
});
```

A POST body arrives as a stream (slide 28):

```js
let body = "";
// req.on('data') gets called when something has been read from the stream
req.on('data', function (chunk) {
  if (chunk != null) {   // you need to check this if using readable()
    body += chunk;       // data may come in multiple chunks
  }
});
// req.on('end') gets called when the stream has ended (all data has arrived)
req.on('end', function () {
  res.end('Hello ' + body);
});
```

Reply inside `end`, never after the `on('data')` line: at that point no chunk has arrived yet.

## Express: an external module with routes (slides 29, 30 and 33)

*Express is an external module just like mysql module*, so install it from the project's root folder:

```text
npm init --yes        # creates package.json to record the dependencies
npm i express
npm i mysql
```

An **environment variable** *is a variable whose value is set outside the program, typically through functionality built into the operating system.* Read it with `process.env.VARIABLENAME`:

![Windows' environment-variable dialog with PORT set to 8888, and the code that reads it (L8, slide 33)](courses/comp4537-l8/figures/env-variables.png)

`const PORT = process.env.PORT || 8888;`: *if the env variable PORT is not set, its value would be left undefined*, so `||` supplies 8888. Lecture 10 puts the JWT secret in one for the same reason: it stays out of the code.

## The Allow-Headers header answers the preflight (slide 34)

*The Access-Control-Allow-Headers response header is used in response to a preflight request which includes the Access-Control-Request-Headers to indicate which HTTP headers can be used during the actual request.* The client's `setRequestHeader('Content-type', 'application/json…')` is what makes the browser ask.

![Server middleware setting Allow-Origin, Allow-Methods and Allow-Headers, with the client's PUT and its Content-type header (L8, slide 34)](courses/comp4537-l8/figures/allow-headers-preflight.png)

## The Express server (slides 32, 36 to 39)

The demo's table is `webdev.patient` with `patientid` and `name`:

![phpMyAdmin showing the patient table: 1 Mr Bla Bla Millioner, 2 John Smith, 3 Jack Ma, 10 ELSAA (L8, slide 32)](courses/comp4537-l8/figures/patient-table.png)

```js
const express = require("express");
const mysql = require("mysql");
const PORT = process.env.PORT || 8888;
const app = express();
const endPointRoot = "/API/v1/";
const connection = mysql.createConnection({
  host: "localhost", user: "root", password: "", database: "webdev"
});

// The app object has a middleware stack: 'use' adds headers before the routes
app.use(function (req, res, next) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, PUT, POST, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers',
             'Content-Type, Authorization, Content-Length, X-Requested-With');
  next();
});

app.get("/API/v1/patients/:id", (req, res) => {          // one patient
  connection.query(`SELECT * FROM patient where patientid = ${req.params.id}`,
    (err, result) => {
      if (err) throw err;
      res.send(`GET: ID: ${req.params.id} : ${JSON.stringify(result)}`);
    });
});

app.get("/API/v1/patients/", (req, res) => {             // all patients
  connection.query("SELECT * FROM patient", (err, result) => {
    if (err) throw err;
    res.send("GET (all):" + JSON.stringify(result));
  });
});

app.put("/API/v1/patients/:id", (req, res) => {          // update a patient
  let body = "";
  req.on('data', function (chunk) { if (chunk != null) body += chunk; });
  req.on('end', function () {
    const sqlQuery = `update patient set name = '${JSON.parse(body).name}'
                      where patientid = ${req.params.id}`;
    connection.query(sqlQuery, (sqlErr, sqlRes) => {
      if (sqlErr) {
        res.status(404).send('There is some error here!');
        throw err;   // this is not the best way of error handling
      }
      res.status(200).send(sqlRes.message);
    });
  });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log("Listening to port", PORT);
});
```

Three things to read off it:

- **`:id` in the path becomes `req.params.id`**. A query string would be `req.query.name`.
- **`next()`** passes the request down the middleware stack to the route. Without it, the request hangs.
- **The SQL is built by pasting user input into a string.** Send `1 OR 1=1` as the id, or a name containing `'`, and the query changes meaning. This is the injection lecture 12 takes apart; the fix is a placeholder: `connection.query("SELECT * FROM patient WHERE patientid = ?", [req.params.id], …)`.

```quiz
[
  { "q": "In `app.get(\"/API/v1/patients/:id\", (req, res) => …)`, how does the handler read the id from `/API/v1/patients/3`?", "options": ["`req.params.id`", "`req.query.id`", "`req.body.id`", "`req.id`"], "answer": 0, "explain": "A `:name` segment in the route path fills `req.params`. `req.query` holds the query string after `?`." },
  { "q": "What does `const PORT = process.env.PORT || 8888;` do when no PORT variable is set?", "options": ["Uses 8888, because process.env.PORT is undefined", "Throws a ReferenceError", "Uses port 80", "Uses the string \"PORT\""], "answer": 0, "explain": "An unset environment variable reads as `undefined`, which is falsy, so `||` returns 8888 (slide 33)." },
  { "q": "Why does the server send `Access-Control-Allow-Headers: Content-Type`?", "options": ["To answer the browser's preflight asking whether the real request may set Content-Type, e.g. application/json", "To tell the browser what type the response is", "To encrypt the request headers", "To stop Postman from calling the API"], "answer": 0, "explain": "Slide 34: Allow-Headers answers a preflight's Access-Control-Request-Headers, naming the headers the actual request may use." },
  { "q": "Put the http-module POST handling in order.", "type": "reorder", "lang": "js", "lines": ["let body = \"\";", "req.on('data', chunk => { body += chunk; });", "req.on('end', () => { res.end('Hello ' + body); });"], "explain": "Start with an empty string, append each chunk as it arrives, reply once `end` fires (slide 28)." },
  { "q": "What happens if an `app.use` middleware sets the CORS headers but never calls `next()`?", "options": ["The request never reaches the route and hangs", "Express calls the route anyway", "The headers are dropped", "The server crashes at startup"], "answer": 0, "explain": "`next()` hands the request to the next layer of the middleware stack; without it, nothing sends a response." },
  { "q": "True or false: slide 38's query `SELECT * FROM patient where patientid = ${req.params.id}` is safe because the id comes from the URL path.", "type": "tf", "answer": false, "explain": "The path is user input. Pasting it into SQL allows injection (lecture 12); use a `?` placeholder and pass the value separately." },
  { "type": "free", "q": "Write an Express route that returns all patients as JSON from the `patient` table, with a 500 on a database error.", "model": "app.get('/API/v1/patients/', (req, res) => { connection.query('SELECT * FROM patient', (err, result) => { if (err) return res.status(500).send('Server error'); res.status(200).json(result); }); });", "points": ["app.get with the plural-noun path", "connection.query with the SELECT", "checks err and replies 500", "sends the rows as JSON with 200"], "rows": 6, "explain": "Slide 39's route, with a status code instead of `throw err`." }
]
```
