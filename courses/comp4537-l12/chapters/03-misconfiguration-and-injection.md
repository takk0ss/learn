---
title: "Security misconfiguration and SQL injection"
minutes: 14
---

The last two vulnerabilities are about what the server leaves lying around (7) and what it lets user input do to a query (8). Slides 27 to 29 walk through a complete SQL injection on the patient table, the clearest worked example in the deck.

## 7. Security misconfiguration (slides 23 to 25)

*Leaving security configurations in an insecure state, such as leaving default passwords or exposing sensitive information in error messages.*

Example 1 on the slide, *storing token in plain text*:

```js
app.get('/api/user', function (req, res) {
  const token = req.headers.authorization.split(' ')[1];
  jwt.verify(token, 'secretkey', function (err, decoded) {
    ...
```

The slide's point: the token is handled in plain text, so an attacker who intercepts it can use it. Two more problems are visible in the code. The signing secret `'secretkey'` is hard-coded and guessable (lecture 10: a long random secret in an environment variable). And a bearer token in a header is only safe over HTTPS.

Example 2: the attacker tries the **default password** of the database management system, *hoping the admin forgot to change it*.
Example 3: returning a **detailed error stack** that reveals internal details.

Preventions:

1. configure the API securely by **disabling unnecessary services and features**;
2. **do not store sensitive information in plain text** (tokens, API keys); encrypt or hash it.

## 8. Injection (slides 26 to 30)

*SQL, NoSQL, Command Injection, etc., happens when untrusted data is sent to the command interpreter of an engine as part of a command or query.*

The setup: a textbox takes a patient's full name, the server looks it up and returns the row.

```sql
CREATE TABLE `patient` (
  `patientid` int(11),
  `name` varchar(100) DEFAULT NULL,
  `dateOfBirth` datetime NOT NULL,
  PRIMARY KEY(patientid)
);
INSERT INTO patient VALUES
(1, 'Sara Brown', '1901-01-01'),
(2, 'John Smith', '1940-04-04'),
(3, 'Jack Ma', '1960-06-06');
```

The vulnerable route concatenates the input into the query:

```js
app.get('/API/v1/patients/', (req, res) => {
  let q = `SELECT * FROM patient WHERE name = '${req.query.name}'`;
  connection.query(q, (err, result) => { ... });
```

![Normal input "Sara brown" returns one row; the input "Sara brown' union select * from patient -- " returns all three patients (L12, slide 27)](courses/comp4537-l12/figures/sql-injection-results.png)

## How the injected input works (slide 28)

![Case 1, no injection: the program wraps the input in quotes. Case 2, with injection: a single quote closes the string, the injected SQL is attached, and "-- " comments out the program's closing quote (L12, slide 28)](courses/comp4537-l12/figures/sql-injection-anatomy.png)

The program always puts the input between quotes. Substitute each input into the template:

| Input | Query the server runs |
|---|---|
| `Sara brown` | `... WHERE name = 'Sara brown'` |
| `Sara brown' union select * from patient -- ` | `... WHERE name = 'Sara brown' union select * from patient -- '` |

Reading the second query piece by piece:

1. `'` after `Sara brown` **closes the string** early;
2. `union select * from patient` **attaches a second query** that returns every row;
3. `-- ` (two hyphens and a space, which the slide calls an em dash) **comments out** the closing quote the program adds, so there is no syntax error.

Result: one row expected, three returned. The same trick could attach an `UPDATE` or `DROP`: *unauthorized data access, data manipulation, or even data deletion*.

## Prevention: parameterized queries (slide 29)

```js
app.get('/API/v1/patients/', (req, res) => {
  let name = req.query.name;
  let q = `SELECT * FROM patient WHERE name = ?`;
  connection.query(q, [name], (err, result) => { ... });
```

*The `?` symbol is used as a placeholder for the name parameter, and the actual value is passed separately as an array to the `connection.query()` method … the MySQL library [builds the query] with the parameter value properly escaped.* The quote in the attack becomes part of the name being searched for, no patient is called that, and nothing leaks.

Slide 30: *Should we use promises to call the asynchronous method `connection.query`? Yes*, as in lecture 11's `db.promise` wrapper.

## All eight on one table

| # | Vulnerability | One example | Key prevention |
|---|---|---|---|
| 1 | Broken user authentication | brute-forced weak password | MFA, session timeout, lockout |
| 2 | Excessive data exposure | full record returned, filtered on client | filter on server, cherry-pick |
| 3 | Lack of resources (no rate limit) | DoS, huge payload | rate limiting, throttling |
| 4 | Broken function level authorization | student runs `delete_course()` | role check, 403 |
| 5 | Broken object level authorization | change the id in the URL | object-level access control |
| 6 | Mass assignment | `"isAdmin": true` in the body | whitelist properties |
| 7 | Security misconfiguration | default DB password, stack traces | disable extras, no plain-text secrets |
| 8 | Injection | `' union select ... -- ` | parameterized queries |

```quiz
[
  { "q": "Leaving default credentials unchanged in production is an example of…", "options": ["Security misconfiguration", "Injection", "Mass assignment", "Broken object level authorization"], "answer": 0, "explain": "Slide 24, example 2." },
  { "q": "In the injected input, what does the single quote after `Sara brown` do?", "options": ["Closes the string the program opened", "Starts a comment", "Escapes the next character", "Ends the query"], "answer": 0, "explain": "Slide 28." },
  { "q": "What does `-- ` at the end of the injected input do?", "options": ["Comments out the program's closing quote", "Subtracts two values", "Deletes the table", "Starts a new string"], "answer": 0, "explain": "Slide 28: so no syntax error is thrown." },
  { "q": "Which code prevents the injection?", "options": ["`connection.query('SELECT * FROM patient WHERE name = ?', [name], cb)`", "Inserting `name` into the query with a template string", "`name.replace(' ', '')` then concatenate", "Wrapping the query in a promise"], "answer": 0, "explain": "Slide 29: placeholders, value passed separately and escaped." },
  { "q": "True or false: wrapping `connection.query` in a promise prevents SQL injection.", "type": "tf", "answer": false, "explain": "Promises manage asynchrony (slide 30); only parameterization stops injection." },
  { "q": "Match each vulnerability with its example.", "type": "match", "pairs": [["Security misconfiguration", "detailed error stack returned to the client"], ["Injection", "user input concatenated into SQL"], ["Mass assignment", "isAdmin set through req.body"], ["Broken object level authorization", "another user's id in the URL"]], "explain": "Slides 18, 21, 24 and 27." }
]
```
