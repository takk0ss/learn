---
title: "RESTful verbs, status codes and endpoints"
minutes: 14
---

Lecture 8 opens with a review, then restates the REST convention as a working rule for the term project: a noun in the URL, a verb in the method, a status code in the reply.

## The review on slide 4

| Slide 4 bullet | Taught in |
|---|---|
| AJAX, GET vs POST, Node modules, `npm install`, nodemon | [GET vs POST](#/comp4537-l3/get-vs-post), [Node modules](#/comp4537-l4/node-modules) |
| How Node connects to a DB, DB users and privileges | [CRUD from Node](#/comp4537-l7/crud-from-node) |
| 1:M, foreign key, primary key, normal forms | lecture 7, excluded from the final from slide 6 on |
| *CORS is a browser security feature that restricts cross-origin HTTP requests with other servers and specifies which domains get service from your resources.* | [CORS](#/comp4537-l5/cors-and-the-same-origin-policy) |
| hosting, cPanel, phpMyAdmin, installing MySQL | not examined |

## Expose a resource at a meaningful address

Slide 5: *We expose our resources such as patients, using a simple meaningful url; address, and support various operation around them such as CRUD using http methods.*

![The endpoint myDomain.com/api/customers/ with "customers" marked as the resource (L8, slide 5)](courses/comp4537-l8/figures/endpoint-resource.png)

The **endpoint** is the whole address; the **resource** is the noun in it, `customers`. The operation is never in the URL: `/api/deleteCustomer?id=4` breaks the convention, `DELETE /api/customers/4` follows it.

## Six verbs, each with one job (slide 6)

| Verb | Slide 6 | Clinic example |
|---|---|---|
| GET | *requests a representation of the specified resource. Requests using GET should only retrieve data.* | `GET /API/v1/patients/` all patients |
| HEAD | *asks for a response identical to that of a GET request, but without the response body.* | check a patient exists without downloading it |
| POST | *submit an entity … often causing a change in state or side effects on the server, such as creating a new representation (instance)* | `POST /API/v1/patients/` a new patient |
| PUT | *replaces all current representations of the target resource with the request payload.* | `PUT /API/v1/patients/1` the whole record |
| PATCH | *apply partial modifications to a resource.* | `PATCH /API/v1/patients/1` only the phone number |
| DELETE | *deletes the specified resource.* | `DELETE /API/v1/patients/1` |

**PUT vs PATCH** (slide 14): *PUT: replacing an object entirely with something new. PATCH: updating only a property of the object.* Send `{"name":"Sara"}` with PUT and the record becomes just a name, every other field gone; send it with PATCH and only the name changes. PUT is idempotent (send it twice, same record); POST is not (send it twice, two patients).

Slide 13 is titled *PUT: replacing a patient* but its first line reads `POST API/v1/patients/1`: a typo on the slide. The method for replacing patient 1 is PUT.

## When to use which (slides 9 to 13)

- **GET** one or all: `GET API/v1/patients/` and `GET API/v1/patients/1/`.
- **DELETE** needs nothing but the id: `DELETE API/v1/patients/1/`.
- **POST** puts the patient's fields in the body of `send()`. *If the request method is GET or HEAD, the body parameter is ignored.*
- Slide 12: *GET is simpler and faster than POST, and can be used in most cases. However, always use POST requests when sending a large amount of data to the server (POST has no size limitations)* and when *creating a new resource*: a patient, an order, a payment.

## Status codes in five classes (slides 7 and 8)

*HTTP response status codes indicate whether a specific HTTP AJAX request has been successfully completed.*

| Class | Meaning | Codes to know |
|---|---|---|
| 1xx | informational | rarely seen |
| 2xx | success | **200 OK**, **201 Created** (*typically the response sent after POST requests, or some PUT requests*), 204 No Content (the reply to a preflight) |
| 3xx | redirect | 301, 302: an unversioned URI sent to the latest version (lecture 11) |
| 4xx | client error | **400** bad input, **401** not authenticated, **403** authenticated but not allowed, **404** not found, 405 method not allowed, 409 conflict (duplicate), 413 payload too large, 415 wrong content type, 422 unprocessable, **429** too many requests |
| 5xx | server error | **500** the server failed |

Slide 8 lists what a 200 carries per method: for GET *the resource … in the message body*; for HEAD *the entity headers*; for PUT or POST *the resource describing the result of the action*. The slides point at MDN's status page *for your labs and term projects*: the security lectures lean on 401, 403 and 429.

The common mix-up is **401 vs 403**. 401 means "who are you?": no token, or an expired one. 403 means "I know who you are, and you may not": a student calling an admin route.

```quiz
[
  { "q": "A client needs to change only a patient's phone number. Which method fits?", "options": ["PATCH", "PUT", "POST", "GET"], "answer": 0, "explain": "PATCH applies a partial modification. PUT replaces the whole record with the payload, so the other fields would have to be sent too." },
  { "q": "Which status code should a successful `POST /API/v1/patients/` that created a patient return?", "options": ["201 Created", "200 OK", "204 No Content", "302 Found"], "answer": 0, "explain": "Slide 8: 201 is *typically the response sent after POST requests*: a new resource was created." },
  { "q": "A logged-in student calls an admin-only route. Which status code?", "options": ["403 Forbidden", "401 Unauthorized", "404 Not Found", "429 Too Many Requests"], "answer": 0, "explain": "The server knows who the student is, so 401 does not fit; the student is not allowed, so 403." },
  { "q": "True or false: HEAD returns the same headers as GET but no body.", "type": "tf", "answer": true, "explain": "Slide 6: a response identical to GET, *but without the response body*." },
  { "q": "Match each code class with its meaning.", "type": "match", "pairs": [["1xx", "informational"], ["2xx", "success"], ["3xx", "redirect"], ["4xx", "client error"], ["5xx", "server error"]], "explain": "Slide 7's five classes." },
  { "type": "free", "q": "Explain the difference between PUT and PATCH, with an example on a patient record.", "model": "PUT replaces the whole resource with the request payload; PATCH applies a partial change to one or some properties. Sending {name: 'Sara'} with PUT to /patients/1 leaves a record with only a name; with PATCH only the name changes and the other fields stay. PUT is idempotent.", "points": ["PUT replaces the entire resource", "PATCH changes only some properties", "an example showing the other fields lost with PUT", "PUT is idempotent"], "rows": 4, "explain": "Slides 6 and 14." }
]
```
