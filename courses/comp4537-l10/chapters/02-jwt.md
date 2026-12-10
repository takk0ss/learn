---
title: "JWT: a signed token, kept in an HttpOnly cookie"
minutes: 18
---

Slide 9 asks the question JWT answers: *How can we authenticate users without storing session state at the server side?* Lecture 9's demo had to remember `token=123456`. A JWT carries its own proof.

## What a JWT is (slides 12 to 14)

*JSON Web Tokens (JWTs) is a compact and self-contained way for securely transmitting information between parties as a JSON object. JWT is generally signed by the server's secret key. Therefore, it can be verified and trusted by the server once a message has arrived from a client.*

- *Signed tokens can verify the integrity of the claims contained within them.*
- *Encrypted tokens hide those claims from other parties.*

**Overall purpose (slide 14): JWT lets a server trust that a request comes from an authenticated user without storing session state.**

A JWT is three Base64url parts joined by dots, `header.payload.signature` (the deck does not spell this out; Quiz 12 asks for it):

| Part | Holds | Example |
|---|---|---|
| **Header** | the algorithm and type | `{"alg":"HS256","typ":"JWT"}` |
| **Payload** | the claims: who the user is, when it expires | `{"id":1,"username":"exampleUser","exp":1765400000}` |
| **Signature** | the header and payload signed with the server's secret | `HMACSHA256(header + "." + payload, secret)` |

The payload is only encoded, not encrypted: anyone holding the token can read it, so never put a password in it. What nobody can do without the secret is **change** it: edit the payload and the signature no longer matches.

## The login flow (slide 13)

1. The client sends credentials, *such as email and password*.
2. *The server checks to see if the credentials are valid. If they are, the server creates a token using the desired payload and a secret key (often stored in environment variable).*
3. *Then the server sends it back to the client (e.g. as httpOnly cookie). The client browser uses it with its future requests.*
4. *It is recommended to have a short-lived API token (short expiration).*

*What is the point of signing?* *The server seals the JWT when signing by its secret key … to ensure the token's integrity and authenticity. When the server receives a JWT back from the client, it can check the signature to ensure that the token hasn't been tampered.*

## Signing in code (slides 16 and 17)

```js
jwt.sign({ foo: 'bar' }, 'shhhhh!');
```

*There are two issues with the previous line*: **a simple secret, and no expiration set.** The fix:

```js
const TOKEN_SECRET = require('crypto').randomBytes(64).toString('hex');
let accessToken = jwt.sign(q.query["name"], TOKEN_SECRET, {
  algorithm: "HS256",
  expiresIn: '120s'
});
```

Slide 17's version with a user object:

```js
const jwt = require('jsonwebtoken');
const user = { id: 1, username: "exampleUser", email: "user@example.com" };  // payload
const secretKey = 'your-256-bit-secret';     // only your server knows it
const token = jwt.sign(user, secretKey, { expiresIn: '1h' });
```

*Variable user is the data you want to encode in the JWT. secretKey should be a string that only your server knows. expiresIn … here, it's set to expire in 1 hour.* On each later request the server calls `jwt.verify(token, secretKey)`: a bad signature or a past `exp` throws, and the server answers 401.

## Store the JWT in an HttpOnly cookie (slides 18 to 20, 24)

*On the client side, we should store the JWT securely, typically set as httpOnly cookies to be stored in browser without being exposed to JavaScript (some may store them in local storage too, but it would be less secure and vulnerable to cross site scripting attack or XSS attack).*

```js
const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
const port = 3000;
const secretKey = 'your-256-bit-secret';
app.get('/login', (req, res) => {
  const user = { id: 1, username: "exampleUser", email: "user@example.com" };
  const token = jwt.sign(user, secretKey, { expiresIn: '1h' });
  // Send the token to the client as an HTTP-only cookie
  res.cookie('token', token, {
    httpOnly: true,   // HTTP-only, cannot be accessed by JavaScript
    secure: true,     // send only over HTTPS
    maxAge: 3600000   // token expiration time in milliseconds
  });
  res.send('You are logged in, token sent via HTTP-only cookie.');
});
app.listen(port);
```

Express's `maxAge` is in **milliseconds** (3 600 000 = 1 hour); the raw `Max-Age` header attribute is in seconds.

Slide 20 calls the secret *the private key of the server. A long string … The longer key, the more secure. The server uses its private key to sign an access token for the client.* Its code generates it with `crypto.randomBytes(64)`, with the comment *better is to store the secrets … in environment variable like this!* The same slide's other route does `res.send("this is a secrete key " + …)`: sending a secret in a response body is what *can be hijacked*.

## Eight best practices for tokens (slide 21)

1. **Secure generation**: an unpredictable, cryptographically strong source.
2. **Uniqueness**: one token per user or session, never reused.
3. **Transmission security**: HTTPS only.
4. **HttpOnly**: blocks JavaScript access, mitigating XSS.
5. **SameSite**: the browser does not send the cookie with cross-site requests, mitigating CSRF.
6. **Secure**: the cookie is sent only over HTTPS.
7. **Expiration**: short, and refreshed regularly, which limits the damage of a stolen token.
8. **Storage**: on the server, never in plain text; store a hash to compare.

Slides 22 and 23 add: keep secret keys in **environment variables**, *outside of the application code*, so they do not leak through repositories or logs; **never store plain-text passwords**; implement proper error handling and validation.

```quiz
[
  { "q": "What does JWT stand for?", "options": ["JSON Web Token", "JavaScript Web Token", "Java Web Transfer", "JSON Wire Transport"], "answer": 0, "explain": "Slide 12: JSON Web Tokens." },
  { "q": "What are the three parts of a JWT?", "options": ["Header, payload, signature", "Key, value, expiry", "Username, password, token", "Public key, private key, secret"], "answer": 0, "explain": "`header.payload.signature`, each Base64url-encoded." },
  { "q": "What is the overall purpose of a JWT, per slide 14?", "options": ["To let a server trust a request comes from an authenticated user without storing session state", "To encrypt the whole HTTP request", "To replace HTTPS", "To store passwords on the client"], "answer": 0, "explain": "Stateless authentication: the token carries a signed proof." },
  { "q": "What are the two issues with `jwt.sign({ foo: 'bar' }, 'shhhhh!')`?", "options": ["A simple, guessable secret and no expiration", "It uses JSON and has no header", "It is synchronous and unsigned", "It uses HS256 and sets a cookie"], "answer": 0, "explain": "Slide 16's tip: *simple secrete, no expiration set*." },
  { "q": "True or false: anyone holding a signed JWT can read its payload.", "type": "tf", "answer": true, "explain": "A signed token is encoded, not encrypted. Signing stops changes, not reading; only encrypted tokens hide the claims." },
  { "q": "Where should the client keep the JWT?", "options": ["In an HttpOnly cookie", "In localStorage", "In a global JavaScript variable", "In the URL"], "answer": 0, "explain": "Slides 18 and 24: localStorage is readable by any script, so XSS could steal it." },
  { "q": "Where should the server keep the JWT secret?", "options": ["In an environment variable", "In the client's code", "In the JWT payload", "In a public GitHub repository"], "answer": 0, "explain": "Slide 22: *outside of the application code*." },
  { "q": "In `res.cookie('token', token, { maxAge: 3600000 })`, what is 3600000?", "options": ["One hour, in milliseconds", "One hour, in seconds", "3600 days", "The token's length"], "answer": 0, "explain": "Express's maxAge is in milliseconds." },
  { "type": "free", "q": "Describe how a server issues and checks a JWT for a login.", "model": "The client sends credentials. The server checks them, then signs a payload (user id, expiry) with its secret key from an environment variable: jwt.sign(payload, secret, {expiresIn}). It returns the token in an HttpOnly, Secure cookie. The browser sends the cookie on later requests. The server verifies the signature and expiry with jwt.verify; if valid it trusts the claims without stored session state, otherwise 401.", "points": ["credentials checked first", "payload signed with a server secret", "secret in an environment variable", "returned in an HttpOnly (Secure) cookie", "verified on each request: signature and expiry", "401 when invalid; no server session state"], "rows": 6, "explain": "Slides 13, 14, 17 and 19." }
]
```
