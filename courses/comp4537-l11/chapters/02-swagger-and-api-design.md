---
title: "Documenting with Swagger, designing URIs, versioning"
minutes: 12
---

A working API is not production-ready until consumers know how to call it and can trust it not to change under them. Slides 12 to 25 cover documentation, endpoint design and versioning. The Swagger set-up steps (slides 14 to 18) are tooling; know what Swagger is and what it produces.

## Swagger describes a REST API in JSON (slides 12 and 13)

*To make it production-ready, one of the many things we need to do is to document it so that consumers know how to use it … Swagger is the most common one.*

*Swagger is an Interface Description Language for describing RESTful APIs expressed using JSON. Swagger is used together with a set of open-source software tools to design, build, document, and use RESTful web services.*

![The Swagger Editor at editor.swagger.io with a sample swagger.json (L11, slide 13)](courses/comp4537-l11/figures/swagger-editor.png)

The workflow on the slides: download the sample `swagger.json` from the editor, open it in VS Code with a Swagger Viewer extension, preview it, then edit it to describe your own endpoints.

![swagger.json beside the Swagger Preview: each path and method becomes a coloured row such as POST /pet and GET /pet/{petId} (L11, slide 16)](courses/comp4537-l11/figures/swagger-preview-petstore.png)

![The clinic API documented the same way: GET /patients and GET /patients/{id}, each with a summary, the content type it produces, and example 200 and 404 responses (L11, slide 17)](courses/comp4537-l11/figures/clinic-api-docs.png)

Each operation in the JSON carries a `summary`, what it `produces` (for example `application/json`), and its `responses` keyed by status code. That is the same contract you wrote by hand in the term project's API documentation.

## An operation is an HTTP method plus a URI (slides 20 and 21)

*The very first thing a project usually starts with is a definition of the operations the API will expose. According to the REST principles, an operation is exposed by an HTTP method and a URI.* Recommendation: *use plural nouns for defining resources.*

| Method | URI | Description |
|---|---|---|
| GET | `/patients` | all patients |
| GET | `/patients/{patient-id}` | the patient with that id |
| GET | `/patients/name/{patient-name}` | patients whose name includes it |
| GET | `/visits/{date1}/{date2}` | visits between the two dates |
| POST | `/patients` | create a patient |
| PUT | `/patients/{patient-id}` | update that patient |
| DELETE | `/patients/{patient-id}` | delete that patient |

Notice the same URI with different methods: `/patients/{patient-id}` is read, updated or deleted depending on the verb. The URI names the resource; the method names the action.

## The three parts of a URL (slide 23)

```text
http://example.com/api/orders/1/uri-encoder?name=value&another-name=value
       \_________/\________________________/\_____________________________/
         domain              URI                     query string
```

- **Domain**: the physical server where the site is hosted.
- **URI**: the identifier that maps to a file, script or method on that server.
- **Query string**: part of a GET request, to pass values that customise the output.

*REST APIs use URIs to address resources*, so the URIs you publish are your resource model.

## Endpoints are a long-term commitment (slide 24)

URI design is *the most important part of a REST API and all about your long-term commitment to the consumers of your API*. The minimum to offer:

| Method | URI (endpoint) | Action |
|---|---|---|
| GET | `/orders` | list orders |
| POST | `/orders` | place a new order |
| GET | `/orders/1` | details of order 1 |
| PUT | `/orders/1` | update order 1 |
| DELETE | `/orders/1` | cancel order 1 |

## Version in the URI, and only for breaking changes (slide 25)

Best practice: *include the version number as part of the URI, such as `/v1/catalog`, and keep `/catalog` mapped to the latest version.* Requesting `/catalog` then *causes a redirect to `/v2/catalog`* using an **HTTP 3xx** status. The old version stays at its URI for backward compatibility. The caveat: *you had to start versioning before the first release*. A subdomain such as `apiv1.example.com` is the other form shown.

When to version: *mostly only when a breaking change is made*.

- the format of the response data changes;
- a request or response type changes (integer to float);
- part of the API is removed because it is no longer needed.

Example: v1 returns `"price": 12` and v2 must return `"price": 12.5`. Clients parsing an integer would break, so v2 gets `/v2/...` while `/v1/...` keeps working. Adding a new optional field breaks no one and needs no new version.

```quiz
[
  { "q": "What is Swagger?", "options": ["An interface description language for documenting RESTful APIs in JSON", "A Node.js web framework", "A database driver", "An authentication protocol"], "answer": 0, "explain": "Slide 13." },
  { "q": "According to REST, an operation the API exposes is identified by…", "options": ["an HTTP method and a URI", "a URI alone", "a query string", "a status code"], "answer": 0, "explain": "Slide 20." },
  { "q": "In `http://example.com/api/orders/1?x=2`, which part is the query string?", "options": ["`?x=2`", "`example.com`", "`/api/orders/1`", "`http://`"], "answer": 0, "explain": "Slide 23: domain, URI, query string." },
  { "q": "A client requests unversioned `/catalog` while v2 is the latest. What should the server do?", "options": ["Redirect with a 3xx status to `/v2/catalog`", "Return 404", "Serve v1", "Return 400"], "answer": 0, "explain": "Slide 25." },
  { "q": "Which change calls for a new API version?", "options": ["A response field changes from integer to float", "A typo fixed in the docs", "A faster database index", "A new optional response field"], "answer": 0, "explain": "Slide 25: version only for breaking changes." },
  { "q": "Match each request with its action on the orders resource.", "type": "match", "pairs": [["GET /orders", "list orders"], ["POST /orders", "place a new order"], ["PUT /orders/1", "update order 1"], ["DELETE /orders/1", "cancel order 1"]], "explain": "Slide 24." }
]
```
