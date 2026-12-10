---
title: "Ten questions about the demo, and withCredentials"
minutes: 14
---

Slides 20 to 30 are the questions students hit running the demo. They are exam-shaped: each names a symptom and asks for the cause.

## Q1: Is HttpOnly a browser-only thing?

*True or false: The HttpOnly attribute for cookies is specific to browsers only.* **True.** HttpOnly is an instruction to the browser: do not expose this cookie to page scripts. Postman or curl is not a browser and has no page scripts; it sees and sends the cookie like any header.

## Q2 and Q3: the cookie is undefined, and origin 'null'

*At the server side you see the cookie is undefined, what could cause that?* *The cookie is not being sent with the XMLHttpRequest … because you're trying to access a different origin (or from a local file, which is treated as a different origin by the browser).*

Opening the page as `file:///C:/nodejs/10httonlyCookie1/index.html` gives:

```text
Access to XMLHttpRequest at 'http://localhost:3000/login' from origin 'null' has
been blocked by CORS policy: The 'Access-Control-Allow-Origin' header has a value
'http://localhost' that is not equal to the supplied origin.
```

*Your client HTML file is being served via the file:// protocol … The Access-Control-Allow-Origin header doesn't match the origin of your client, which is null in the case of local files.* Serve the page over HTTP from the origin the server allows.

## Q4 and Q10: the OPTIONS request you never sent

*Why do we see an OPTIONS request received the server? The client side does not send any OPTIONS requests explicitly!* *Since you're making a request with credentials, your browser will send a preflight request using the OPTIONS method before the actual request. The server must handle this and include the necessary Access-Control-Allow-* headers in the response to the preflight.*

Slide 29 adds the second trigger: *setting the Content-Type header to something like application/json, the browser recognizes that it's not a simple request.*

## Q5 to Q9: staying logged in, the dev tools, Max-Age

- **How does the server know the user is still logged in?** The cookie is stored in the browser and *sent with every subsequent request to the same domain*. It is why Get Something still works after a page refresh (slide 24).
- **How does the server know it is the same cookie it generated?** In the demo, by comparing the value to `token=123456`. A real server compares against a random value it stored (hashed) for that session, or verifies a signed token: lecture 10's JWT.
- **I can see the cookie in the dev tools. Is it safe?** Seeing it is normal: *part of the browser's functionality to manage data stored by websites*. The HttpOnly flag means *it cannot be accessed through JavaScript running in the browser. This helps prevent cross-site scripting (XSS) attacks from stealing the cookie.*

![DevTools Application tab: the token cookie, value 123456 (L9, slide 25)](courses/comp4537-l9/figures/devtools-token-cookie.png)

- **I only set token; what are the other three?** *All the cookies that have been set for the domain I am currently visiting (localhost)*: cookies belong to a domain, not to one app on it.

![DevTools lists token plus qa_noticed, qa_session and PHPSESSID, all for localhost (L9, slide 26)](courses/comp4537-l9/figures/devtools-all-cookies.png)

- **Limit the cookie to one minute** (slide 27): `'Set-Cookie': 'token=123456; HttpOnly; Max-Age=60'`. Max-Age is in seconds; after 60 the browser deletes it.
- **Why `Access-Control-Allow-Headers: Content-Type`?** *If you don't include Content-Type … the browser will block any request trying to explicitly set the Content-Type header to anything other than the allowed types for simple requests (e.g. text/plain)*, such as `application/json`.
- **What does `token=123456` do?** *This token serves as a session identifier or as a bearer token for authentication and session management.*

## withCredentials, the browser's rules (slide 30)

*withCredentials makes your browser include cookies and authentication headers in your XHR request. If your service depends on any cookie (including session cookies), it will only work with this option set.*

| Request | Cookies are sent and the response is usable only if |
|---|---|
| **GET** cross-origin | `xhr.withCredentials = true`, and the reply carries `Access-Control-Allow-Credentials: true`, otherwise the browser *discards the response before returning the object to JavaScript* |
| **Non-GET** cross-origin | `withCredentials = true`, and the server included `Access-Control-Allow-Credentials: true` in the **preflight** OPTIONS reply |
| Same origin | cookies are always sent |

The reason (slide 30): *since the request may have been triggered by a malicious script, to avoid automatically leaking authentication information to the remote server*, the browser requires both sides to opt in. With credentials, `Access-Control-Allow-Origin` must name the exact origin; `*` is refused. With fetch, the same switch is `credentials: 'include'`.

```quiz
[
  { "q": "The page was opened from file:///…/index.html and the login fails with \"from origin 'null' has been blocked by CORS policy\". Why?", "options": ["A file:// page has origin null, which does not match the server's Access-Control-Allow-Origin", "The server is down", "HttpOnly blocks the request", "The password is wrong"], "answer": 0, "explain": "Slide 21: local files are a different origin, null, so the allowed origin http://localhost does not match." },
  { "q": "Why does the server receive an OPTIONS request the client never wrote?", "options": ["The browser sends a preflight because the request carries credentials or a non-simple Content-Type", "Express adds it", "The cookie expired", "XMLHttpRequest always sends two requests"], "answer": 0, "explain": "Slides 22 and 29: credentials or `application/json` make the browser ask first with OPTIONS." },
  { "q": "Which Set-Cookie value limits the cookie to one minute?", "options": ["`token=123456; HttpOnly; Max-Age=60`", "`token=123456; HttpOnly; Max-Age=1`", "`token=123456; Expires=60`", "`token=123456; Timeout=1m`"], "answer": 0, "explain": "Slide 27. Max-Age is in seconds." },
  { "q": "A cross-origin GET has `withCredentials = true` but the server's reply lacks `Access-Control-Allow-Credentials: true`. What happens?", "options": ["The browser discards the response before JavaScript can read it", "The request succeeds normally", "The cookie is deleted", "The server returns 403"], "answer": 0, "explain": "Slide 30's rule for GET requests." },
  { "q": "True or false: seeing an HttpOnly cookie in the dev tools means any script on the page can read it.", "type": "tf", "answer": false, "explain": "The dev tools show all cookies for the domain; HttpOnly still hides it from JavaScript (slide 25)." },
  { "q": "Match each symptom with its cause.", "type": "match", "pairs": [["cookie undefined at the server", "request was cross-origin without credentials"], ["origin 'null' in the CORS error", "page opened from file://"], ["unexpected OPTIONS request", "browser preflight"], ["browser blocks Content-Type: application/json", "missing Access-Control-Allow-Headers"]], "explain": "Slides 20 to 29." },
  { "type": "free", "q": "What does `xhr.withCredentials = true` do, and what must the server send for it to work?", "model": "It makes the browser include cookies and authentication headers on a cross-origin XHR request (by default they are stripped). The server must reply with Access-Control-Allow-Credentials: true (in the preflight reply for non-GET requests) and an exact Access-Control-Allow-Origin, not *; otherwise the browser discards the response.", "points": ["includes cookies / auth headers cross-origin", "default is to leave them out", "server sends Access-Control-Allow-Credentials: true", "for non-GET, in the preflight reply", "exact Allow-Origin, not *"], "rows": 5, "explain": "Slide 30." }
]
```
