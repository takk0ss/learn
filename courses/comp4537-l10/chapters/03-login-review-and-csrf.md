---
title: "The hackathon login, cookie attributes, and CSRF"
minutes: 16
---

Slides 25 to 34 review a login app hosted for real: the page and the API on different origins, so every cookie rule from lecture 9 applies. They end with an exam-shaped question: *is this code vulnerable to cross site forgery attack?*

## The client (slides 26 to 28)

```js
function checkStatus() {
  const xhr = new XMLHttpRequest();
  xhr.withCredentials = true;
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {          // logged in: show logout and Get Something
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'inline';
        getBtn.style.display = 'inline';
      } else {                           // logged out: show login only
        loginBtn.style.display = 'inline';
        logoutBtn.style.display = 'none';
        getBtn.style.display = 'none';
      }
    }
  };
  xhr.open('GET', 'https://apiz.ca/httponly-cookie/check');
  xhr.send();
}

loginBtn.onclick = function () {
  const xhr = new XMLHttpRequest();
  xhr.withCredentials = true;
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) checkStatus();
      else alert('Login failed');
    }
  };
  xhr.open('POST', 'https://apiz.ca/httponly-cookie/login');
  xhr.setRequestHeader('Content-Type', 'application/json');
  xhr.send(JSON.stringify({ username, password }));
};
```

The slides' questions:

- **Purpose of `xhr.withCredentials = true`?** Send and accept the cookie on this cross-origin request.
- **Purpose of `checkStatus`?** Ask the server whether the cookie is still valid and set the buttons to match. The page cannot check itself: JavaScript cannot see an HttpOnly cookie.
- **Purpose of `setRequestHeader('Content-Type', 'application/json')`?** *It tells the server "I'm sending you JSON data, please parse it as JSON." Without it, the server doesn't know how to interpret your data.*
- **Can the repeated `withCredentials = true` be written once and reused?** Yes, in a helper that creates the XHR.
- **Must every call run `checkStatus`?** No: track the state locally and check only when needed.

| When | Call checkStatus? | Why |
|---|---|---|
| Page load | yes | the initial state is unknown |
| After login | yes | UI changes to logged in |
| After logout | yes | UI changes to logged out |
| Get Something succeeds | no | the UI stays the same |
| Get Something fails | yes | the session might have expired |
| Any network error | yes | the state might be out of sync |

## The server (slides 30 to 32)

```js
res.setHeader('Access-Control-Allow-Origin', 'https://apiz.ca');
res.setHeader('Access-Control-Allow-Credentials', 'true');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

// login: correct credentials set the cookie
res.writeHead(200, {
  'Set-Cookie': 'token=R99R; HttpOnly; Path=/; SameSite=None; Secure',
  'Content-Type': 'application/json'
});

// logout: overwrite it with an expired, empty cookie
res.writeHead(200, {
  'Set-Cookie': 'token=; HttpOnly; Path=/; Max-Age=0; SameSite=None; Secure'
});
```

**Why `Access-Control-Allow-Credentials: true`?** *It tells the browser that the server allows cookies and authentication credentials to be sent with cross-origin requests.* **Are we cross-origin?** A page opened as `file:///C:/Users/…/index.html` against `https://apiz.ca` is: *Origin 1: file:// (no domain); Origin 2: https://apiz.ca. This IS cross-origin!*

| Attribute | Slide 31 and 32 |
|---|---|
| `Path=/` | *cookie works on every page of the site* |
| `SameSite=None` | *allows cross-origin requests (needed since your HTML is on different origin)* |
| `Secure` | *cookie only over HTTPS (required with SameSite=None)* |
| `token=` | logout: *empty value* |
| `Max-Age=0` | logout: *tells browser to expire cookie immediately* |
| Path, SameSite, Secure, HttpOnly on logout | *must match original cookie*, *otherwise the browser won't delete it!* |

## The browser's default for credentials (slide 33)

- **Same-origin**: cookies are always sent.
- **Cross-origin, `withCredentials: false`** (the default): *browser strips all cookies from the request*, *as a security measure to prevent CSRF attacks and unauthorized access to user data from malicious sites*. No credentials, the server cannot identify the user, *request fails with 401 Unauthorized*.
- **Cross-origin, `withCredentials: true`**: the browser keeps the cookies, *but only if server also allows with Access-Control-Allow-Credentials: true*.

The slide credits an AI tool and adds *never trust AI unless you test it*.

## Is this code vulnerable to CSRF? (slide 34)

**Cross-site request forgery**: a malicious page makes the victim's browser send a request to your API. The browser attaches the victim's cookie automatically, so the forged request arrives authenticated.

For this server, partly yes:

- The cookie is **`SameSite=None`**, so the browser does attach it to requests started by other sites.
- CORS stops the evil page from **reading** responses (the allowed origin is exactly `https://apiz.ca`), and a JSON POST from it would need a preflight that fails. But a **simple** request needs no preflight: an `<img src="https://apiz.ca/httponly-cookie/something">` or an auto-submitted `<form method="POST">` to `/logout` still goes out with the cookie. Any route that changes state on such a request can be forged.

Defences:

1. **`SameSite=Lax` or `Strict`**: the browser leaves the cookie off cross-site requests. Best when the page and API share a site.
2. **Check the `Origin` header** on state-changing requests against an allow-list; reject others with 403.
3. **A CSRF token**: a random value the page must send in a header or body, which another site cannot read.
4. **Require `Content-Type: application/json`** on writes, so a cross-site request always needs a preflight the server refuses.
5. Never change state on GET.

```quiz
[
  { "q": "What does `Max-Age=0` in the logout Set-Cookie do?", "options": ["Tells the browser to expire the cookie immediately", "Makes the cookie last forever", "Hides the cookie from JavaScript", "Sends the cookie only over HTTPS"], "answer": 0, "explain": "Slide 32: an empty value with Max-Age=0 deletes the cookie." },
  { "q": "The logout cookie omits `Path=/` that the login cookie had. What happens?", "options": ["The browser does not delete the original cookie: the attributes must match", "The cookie is deleted anyway", "The server returns 401", "The browser deletes every cookie"], "answer": 0, "explain": "*The attributes must match the original cookie exactly, otherwise the browser won't delete it!*" },
  { "q": "Why must a `SameSite=None` cookie also be `Secure`?", "options": ["Browsers require it: a cross-site cookie must travel only over HTTPS", "Secure makes it HttpOnly", "Secure sets the expiry", "It is optional"], "answer": 0, "explain": "Slide 31: *required with SameSite=None*." },
  { "q": "By default, what does the browser do with cookies on a cross-origin XHR?", "options": ["Strips them, so the server sees no credentials and returns 401", "Sends all of them", "Sends only HttpOnly ones", "Encrypts them"], "answer": 0, "explain": "Slide 33: `withCredentials: false` is the default; cookies are stripped to prevent CSRF." },
  { "q": "Which cookie attribute is the main defence against CSRF?", "options": ["SameSite (Lax or Strict)", "HttpOnly", "Path", "Max-Age"], "answer": 0, "explain": "Best practice 5 (slide 21): SameSite stops the cookie being sent with cross-site requests. HttpOnly defends against XSS, not CSRF." },
  { "q": "True or false: CORS prevents a malicious site from sending a simple form POST with the victim's cookie.", "type": "tf", "answer": false, "explain": "CORS controls reading responses and preflighted requests. A simple form POST is sent without a preflight; only SameSite, an Origin check or a CSRF token stops it." },
  { "q": "After a successful Get Something, should the page call checkStatus?", "options": ["No: the UI stays the same", "Yes, always", "Only on page load", "Only if the response is 200"], "answer": 0, "explain": "Slide 28's table: only page load, login, logout, a failed call or a network error need it." },
  { "type": "free", "q": "Explain a CSRF attack on a cookie-authenticated API and two ways to prevent it.", "model": "A malicious site makes the victim's browser send a request (e.g. a hidden form POST) to the API. Because the browser automatically attaches the victim's session cookie, the API treats the forged request as the victim's and performs the action. Prevent it with SameSite=Lax or Strict on the cookie so it is not sent cross-site, by checking the Origin header against an allow-list on state-changing requests, or with a CSRF token the attacker's page cannot read.", "points": ["malicious site triggers a request from the victim's browser", "browser attaches the cookie automatically", "server performs the action as the victim", "defence 1: SameSite Lax/Strict", "defence 2: Origin check or CSRF token"], "rows": 6, "explain": "Slides 21, 33 and 34." }
]
```
