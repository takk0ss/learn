---
title: "Running SQL in sequence with promises; package.json; bcrypt"
minutes: 14
---

Lecture 7's exclusion keeps database code off the final, except the Node DB code you used in the labs. Lecture 11 is that code: wrapping a query in a promise so two queries run one after the other, the `package.json` that lists the modules, and hashing a password with `bcrypt`. Reading this code and naming its parts is what to expect.

## The task: update only if the row exists (slide 27)

`PUT /patients/{patient-id}` must update a row, *but first we need to check if it exists; if not, reject or throw an error*. That is two queries, and the second depends on the first's result. Both are asynchronous, so they have to be chained.

## Step 1: connect (slide 28)

```js
const mysql = require("mysql");
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "webdev"
});
db.connect((err) => {
  // or reject(new Error());
  if (err) { throw err; }
  console.log('Mysql: Connected');
});
```

`db.connect` takes a callback: an error-first function that runs once the connection succeeds or fails.

## Step 2: wrap the query in a promise (slide 29)

```js
db.promise = (sql) => {                          // line 13
  return new Promise((resolve, reject) => {      // line 14
    db.query(sql, (err, result) => {             // line 15
      if (err) { reject(new Error()); }          // line 16
      else { resolve(result); }                  // line 17
    });
  });
};
```

`db.query` only knows callbacks. Wrapping it in `new Promise` turns "call me back" into a value you can `.then`. The slide asks: *identify the executor function*. The slide's answer is lines 15 to 17. Strictly, the executor is the `(resolve, reject) => { ... }` function passed to `new Promise` on line 14, and lines 15 to 17 are its body, the part that decides between `resolve` and `reject`.

| On line 16/17 | Promise becomes | Next handler that runs |
|---|---|---|
| `err` is set: `reject(new Error())` | rejected | `.catch` |
| no error: `resolve(result)` | fulfilled with the rows | `.then(result => ...)` |

## Step 3: one query after the other (slide 30)

```js
let patientid = 1; let newName = "Jack Bill";
db.promise("SELECT * FROM patient WHERE patientid=" + patientid)
  .then((result) => {
    console.log(result);
    let sql;
    if (result.length > 0) {
      sql = `update patient set name =${newName}
             where patientid = ${result[0].patientid}`;
      return db.promise(sql);
    } else {
      throw '404 Not Found!';
    }
  }).then((result) => {
    console.log(result.message);
  }).catch((err) => {
    console.log(err);
  });
```

Trace it with `patientid = 1`:

1. The SELECT resolves with an array of rows. Patient 1 exists, so `result.length` is 1.
2. The first `.then` **returns** the UPDATE's promise. Returning a promise from `.then` makes the next `.then` wait for it; that is what makes the queries sequential.
3. The second `.then` receives the UPDATE's result and logs its `message`.

With `patientid = 99` the SELECT returns `[]`, the `else` branch **throws**, the second `.then` is skipped, and `.catch` logs `404 Not Found!`. In an Express route, that `.catch` is where you would send `res.status(404)`.

Two things to notice in the slide's code. `${newName}` is not quoted, so MySQL would read `Jack Bill` as column names and reject the query; it needs `'${newName}'`. And building SQL by string concatenation is open to SQL injection, which lecture 12 treats; parameterised queries (`db.query("... WHERE patientid = ?", [id], cb)`) are the fix.

## package.json describes the app (slide 31)

*All Node.js applications or modules contain a package.json descriptor file. It provides meta-information about the module, its authors, and the dependencies it uses.* Create it with `npm init` in the project's root.

![package.json: name "myApp", version, description, main "express.js", and dependencies express ^4.17.1 and mysql ^2.18.1 (L11, slide 31)](courses/comp4537-l11/figures/package-json.png)

| Line | Field | Meaning |
|---|---|---|
| 2 | `name` | the app's name; VS Code underlines `myApp` because npm wants **lowercase** names |
| 5 | `main` | the **entry point** |
| 6 | `dependencies` | external modules needed to run: express and mysql |

What `main` buys you: in a folder `my-npm-module/` with `lib/module.js`, without `main` you must write `require('my-npm-module/lib/module.js')`. With `"main": "lib/module.js"` you can write `require('my-npm-module')`.

## Hash passwords with bcrypt, and await it (slide 33)

You never store a user's password as is. `bcrypt.hash()` from `const bcrypt = require('bcrypt')` hashes it, but *it's an async function, which means it returns a promise*, so you must wait for it:

```js
const hashedPassword = await bcrypt.hash("123", 10);
```

The slide asks: *what is that 10 doing over there?* It is the **salt rounds** (the cost factor). bcrypt generates a random salt and runs its key setup 2 to the power of 10, that is 1024, times; each +1 doubles the work, which makes guessing passwords slower for an attacker. Without `await`, `hashedPassword` would be a pending Promise and you would store `[object Promise]`.

```quiz
[
  { "q": "Why does the first `.then` in slide 30 return `db.promise(sql)`?", "options": ["So the next `.then` waits for the UPDATE to finish", "To close the connection", "To cancel the SELECT", "Returning is required in every `.then`"], "answer": 0, "explain": "Returning a promise chains it: the next handler runs when it settles." },
  { "q": "The SELECT finds no row. What runs next?", "options": ["The `.catch`, logging `404 Not Found!`", "The second `.then` with an empty result", "Nothing; the promise stays pending", "The UPDATE"], "answer": 0, "explain": "The `else` throws; a throw inside `.then` rejects the chain and skips to `.catch`." },
  { "q": "In `db.promise`, what makes the promise reject?", "options": ["`db.query` calls back with an error", "The result is an empty array", "`resolve` is called twice", "The SQL is a SELECT"], "answer": 0, "explain": "Line 16: `if (err) { reject(new Error()); }`. An empty result still resolves." },
  { "q": "What does `\"main\"` in package.json do?", "options": ["Names the entry point so `require('pkg')` works without a path", "Lists the dependencies", "Sets the app's version", "Starts the server"], "answer": 0, "explain": "Slide 31." },
  { "q": "Why must `bcrypt.hash` be awaited?", "options": ["It is async and returns a promise", "It throws without await", "await makes it synchronous everywhere", "It needs a database connection"], "answer": 0, "explain": "Slide 33." },
  { "q": "In `bcrypt.hash(\"123\", 10)`, what is 10?", "options": ["The number of salt rounds (cost factor)", "The hash length", "The password's minimum length", "A timeout in seconds"], "answer": 0, "explain": "Cost 10 means 2^10 rounds; each +1 doubles the work." }
]
```
