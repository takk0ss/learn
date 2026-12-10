---
title: "Mock quiz: Lecture 11"
minutes: 12
---

Fifteen new items across lecture 11: SSL, OAuth and the bearer token, Swagger, URI design and versioning, chained SQL promises, package.json and bcrypt. No Learning Hub quiz covered this lecture, so these follow the slides. Take it without notes.

```quiz
[
  { "q": "What does SSL provide for HTTPS?", "options": ["The encryption and security layer", "The routing of URLs", "Cookie storage", "The JSON format"], "answer": 0, "explain": "Slide 4." },
  { "q": "How does the browser get the server's public key for HTTPS?", "options": ["The server sends its SSL certificate when the HTTPS URL is opened", "The user types it in", "It is in the JWT", "It is in package.json"], "answer": 0, "explain": "Slide 4." },
  { "q": "Which is an example of third-party authentication?", "options": ["Login with Google (OAuth)", "A bcrypt-hashed password in your own DB", "An HttpOnly JWT cookie issued by your server", "An API key"], "answer": 0, "explain": "Slide 5. Lecture 10 slide 4 excluded it from the term project." },
  { "q": "What does the consent screen list?", "options": ["The types of user data the app asked to access", "The user's password", "The app's secret key", "All of the user's Google data"], "answer": 0, "explain": "Slide 9, step 2." },
  { "q": "Where does Google send the browser after the user clicks Allow?", "options": ["Back to the URL the app owner gave at onboarding", "To the Google homepage", "To the developer console", "Nowhere; it shows the token"], "answer": 0, "explain": "Slide 9, step 3." },
  { "q": "True or false: a bearer token never expires.", "type": "tf", "answer": false, "explain": "Slide 10: it is time limited, e.g. 6 months." },
  { "q": "Name two things a ClientApp gains by using OAuth.", "options": ["It delegates authenticating users, and it gains access to the user's data they agreed to", "It stores users' Google passwords, and skips HTTPS", "It needs no client id, and no consent", "It gets an SSL certificate, and a database"], "answer": 0, "explain": "Slide 10." },
  { "q": "What is the purpose of documenting an API with Swagger?", "options": ["So consumers know how to use it", "To speed up queries", "To encrypt responses", "To version the database"], "answer": 0, "explain": "Slide 12: part of being production-ready." },
  { "q": "Which resource naming follows the slides' recommendation?", "options": ["`/patients/7`", "`/getPatient?id=7`", "`/patient/7/get`", "`/Patient_7`"], "answer": 0, "explain": "Slide 20: plural nouns; the method carries the action." },
  { "q": "What is the caveat of keeping unversioned URLs mapped to the latest version?", "options": ["You must start versioning before the first release", "It needs a new domain", "It breaks HTTPS", "It forbids 3xx codes"], "answer": 0, "explain": "Slide 25." },
  { "q": "Match each URL part with its role.", "type": "match", "pairs": [["Domain", "the physical server hosting the site"], ["URI", "maps to a file, script or method on the server"], ["Query string", "passes values to customise a GET's output"]], "explain": "Slide 23." },
  { "q": "In the promise wrapper, which call makes `.then` receive the rows?", "options": ["`resolve(result)`", "`reject(new Error())`", "`db.connect()`", "`throw err`"], "answer": 0, "explain": "Slide 29, line 17." },
  { "q": "Put the slide 30 chain in execution order for an existing patient.", "type": "reorder", "lang": "js", "lines": ["db.promise(\"SELECT ...\")", ".then(result => { if (result.length > 0) return db.promise(sql); })", ".then(result => console.log(result.message))"], "explain": "The second `.then` waits for the UPDATE promise returned by the first." },
  { "type": "free", "q": "Explain how slide 30 runs the UPDATE only after the SELECT, and what happens when the patient does not exist.", "model": "Both queries are wrapped in promises by db.promise. The SELECT's promise resolves with the rows; the first .then checks result.length > 0 and returns db.promise(updateSql). Returning a promise from .then makes the next .then wait until the UPDATE settles, so the queries run in sequence. If no row is found, the .then throws '404 Not Found!', which rejects the chain: the second .then is skipped and .catch logs the error.", "points": ["queries wrapped in promises", "first .then checks result.length", "returns the UPDATE's promise", "next .then waits for it (sequential)", "no row: throw, skip to .catch"], "rows": 5, "explain": "Slides 27 to 30." },
  { "type": "free", "q": "Why hash passwords with bcrypt, and why is `await` needed in `await bcrypt.hash(pw, 10)`?", "model": "Passwords must not be stored as is: if the database leaks, hashes do not reveal them. bcrypt salts and hashes with a cost factor (10 salt rounds) that makes guessing slow. bcrypt.hash is asynchronous and returns a promise, so await is needed to get the hash string; without it you would hold a pending Promise.", "points": ["never store plain passwords", "hash hides them if the DB leaks", "10 = salt rounds / cost", "hash is async, returns a promise", "await gets the string"], "rows": 4, "explain": "Slide 33." }
]
```
