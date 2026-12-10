---
title: "Broken authentication, excessive data exposure, no rate limiting"
minutes: 12
---

Lecture 12 is eight vulnerabilities of an API server, each with examples and preventions; they are drawn from the OWASP API Security list the slides cite. Quiz 13 drew on all of them. For each one, know its definition, one example, and the prevention that matches.

## The example system: an API-centric LMS (slide 4)

![A user app (Android, iOS, web) sends API requests to an API server, here an API-centric learning management system, and gets API responses back (L12, slide 4)](courses/comp4537-l12/figures/lms-client-server.png)

A response *comprises the data that was requested and any extra metadata, like status codes and headers*. Asked for the number of students in a course, the LMS might return that count plus the course info and a timestamp. Every example below is an attack on this server.

## 1. Broken user authentication (slides 5 to 7)

Caused by *weak passwords, lack of session expiration or invalidation, improper handling of tokens, and other authentication-related issues*.

Examples in the LMS:

1. Weak or predictable passwords, never reset: an attacker guesses or brute-forces a student's password and sees their grades.
2. No session timeout or no HttpOnly secure cookie: the session is hijacked by someone with access to the device or network (for example with Wireshark).
3. Tokens not expired or invalidated: an attacker reuses a token after the user has logged out.

Preventions:

1. strong authentication such as **multi-factor authentication**;
2. session management such as **session timeout**;
3. proper token handling and password storage by **standard practices**, *do not come up with your own creative method*;
4. treat credential recovery / forgot-password endpoints **as login endpoints**: rate limiting and **lockout** against brute force.

The slide's practical example is the body of an Express middleware:

```js
app.use('/login', (req, res, next) => {          // wrapper not on the slide
  if (loginAttempts[req.ip] >= 3) {
    return res.status(429).json({ message: 'Too many login attempts. Try again later.' });
  }
  next();
});
```

**429 Too Many Requests** is the status for "slow down". On the 4th attempt from one IP the middleware answers 429 and never calls `next()`, so the login handler does not run. The slide omits the part that increments `loginAttempts[ip]` on each failure.

## 2. Excessive data exposure (slides 8 to 10)

*Happens when APIs accidentally and carelessly reveal more data than what is necessary or intended*, for example sensitive data in error messages or data sent over insecure channels.

Examples:

1. The profile page needs name and email, but the API returns the whole user record, Social Security number included.
2. An error message includes the **database schema**.
3. A grades endpoint returns every assignment's grade *hoping the filtering happens at the client side*. Anyone can call the API directly and read the unfiltered JSON.

Preventions:

1. **filter on the server** and send back as little as possible;
2. **encrypt** sensitive data;
3. avoid generic serialisers like `to_json()` and `to_string()`; **cherry-pick** the properties you return.

```js
// exposes everything:   res.json(user);
res.json({ name: user.name, email: user.email });  // cherry-picked
```

For errors, the same rule: send `res.status(500).json({ error: "Internal Server Error" })` and log the details on the server, not `"Error: " + err` to the client.

## 3. Lack of resources from no rate limiting (slides 11 to 13)

An API server with *no limitations on the size or number of requests that can be made by a single client* lets one client use up memory, CPU and open files, *causing service to become unavailable for legitimate users*.

Examples:

1. a **Denial of Service (DoS)** attack;
2. a **resource exhaustion** attack sending a very large request payload;
3. **rate-limit bypass** by spreading requests over many IP addresses or accounts.

Preventions:

1. **rate limiting** at the IP, user-account or application level (the `express-rate-limit` package can do it);
2. **throttling**;
3. **request validation** in the server code (for example a maximum body size).

Example: a limit of 100 requests per minute per account. An account sending its 101st request in that minute gets 429; other users are unaffected.

```quiz
[
  { "q": "Letting users pick weak, easily guessed passwords leads to which vulnerability?", "options": ["Broken user authentication", "Mass assignment", "Injection", "Excessive data exposure"], "answer": 0, "explain": "Slides 5 and 6." },
  { "q": "Which prevention for broken authentication do the slides apply to forgot-password endpoints?", "options": ["Treat them as login endpoints: rate limiting and lockout", "Remove them", "Send the password by email", "Cache them"], "answer": 0, "explain": "Slide 7, prevention 4." },
  { "q": "The slide 7 middleware sees a 4th login attempt from one IP. What happens?", "options": ["It returns 429 and the login handler never runs", "It calls next()", "It returns 401", "It deletes the account"], "answer": 0, "explain": "`>= 3` is true, so it returns before `next()`." },
  { "q": "A grades endpoint sends every grade and relies on the client app to show only one student's. Which vulnerability?", "options": ["Excessive data exposure", "Broken function level authorization", "Security misconfiguration", "Lack of rate limiting"], "answer": 0, "explain": "Slide 9, example 3: filter on the server." },
  { "q": "Which is a prevention for excessive data exposure?", "options": ["Cherry-pick the properties you return", "Use to_json() on the whole record", "Add multi-factor authentication", "Use plural nouns"], "answer": 0, "explain": "Slide 10." },
  { "q": "What is the purpose of rate limiting login attempts?", "options": ["To mitigate brute-force attacks", "To encrypt credentials", "To prevent XSS", "To enable MFA"], "answer": 0, "explain": "It caps how many guesses one client gets." },
  { "q": "Match each vulnerability with a prevention.", "type": "match", "pairs": [["Broken user authentication", "multi-factor authentication"], ["Excessive data exposure", "filter the payload on the server"], ["Lack of resources", "rate limiting and throttling"]], "explain": "Slides 7, 10 and 13." }
]
```
