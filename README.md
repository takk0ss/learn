# learn

A self-hosted interactive study app. Lessons are markdown with runnable C++ blocks, graded challenges, quizzes (MCQ / multi / true-false / numeric / text), and interactive visual widgets. Progress is saved per course in the browser.

## Run

```
bun server.js        # or: node server.js
```

Open http://localhost:4321.

## Hosting

The app is hosted on Render as a Docker web service (`render.yaml`, `Dockerfile`: Bun plus g++ so `/api/run` compiles C++ on the server). Render health-checks `/api/health`. The image contains only `server.js`, `index.html`, `app/` and `courses/`.

## Courses

- `courses/comp4736-p1/` to `courses/comp4736-p5/` — COMP 4736 (Operating Systems) Parts 1 to 5: introduction, OS structures and clocks, processes, threads, system calls.
- `courses/comp4736-midterm/` — COMP 4736 midterm prep (Parts 1 to 5).
- `courses/comp4736-p6/` — COMP 4736 Parts 6 and 7 (IPC 1): race conditions, mutual exclusion, semaphores, mutexes, condition variables, monitors, message passing, barriers, classical problems.
- `courses/comp4736-p8/` — COMP 4736 Part 8 (IPC 2, IPC on Linux): pipes, named pipes, mmap, shared memory, message queues, POSIX semaphores, signals, sockets.
- `courses/comp4736-p9/` — COMP 4736 Part 9 (Deadlocks): resources and lock order, the four conditions, resource-allocation graphs, detection with one and many resources of each type, recovery, resource trajectories, safe and unsafe states, the banker's algorithm, prevention, livelock and starvation.
- `courses/comp4736-p10/` — COMP 4736 Part 10 (Memory Management): no abstraction, base and limit registers, swapping, bitmaps and linked lists, first/next/best/worst/quick fit, the buddy system, virtual memory and paging, address translation, page size, page faults, page table entries, the TLB, inverted and multilevel page tables.
- `courses/comp4736-final/` — COMP 4736 Final: the exam details, the previous final's Part 1 and Part 2 word for word with worked answers and animations on the exam's own numbers, the practice final with its posted solutions, and a last-hour summary of Parts 6 to 10.
- `courses/comp4537-l1/` — COMP 4537 Lecture 1 (web vs desktop, OOP in JavaScript, coding style, DevTools and hosting, HTML structure, CSS selectors and specificity, the box model, display and position, values and types, scope and hoisting, functions and arrows, objects and the DOM, timers and the event queue, loops and arrays) + mock quiz. Runnable `js run` and `html run` pins throughout.
- `courses/comp4537-l2/` — COMP 4537 Lecture 2 (architecture and its patterns: monolithic, n-tier, microservices; the API-centric microservice architecture; JSON.stringify and JSON.parse; Web Storage with writer and reader pages) + mock quiz.
- `courses/comp4537-l3/` — COMP 4537 Lecture 3 (the review predicts, why API servers exist, the anatomy of a web API on live requests, GET vs POST, REST's constraints) + mock quiz.
- `courses/comp4537-l4/` — COMP 4537 Lecture 4 (servers and server-side scripting, PHP's four steps vs Node's three, the restaurant analogy, Node modules, the http module, url and query strings, fs and the file server) + mock quiz.
- `courses/comp4537-l5/` — COMP 4537 Lecture 5 (XMLHttpRequest in four steps, readyState, the AJAX GET demos, CORS and the same-origin policy against live endpoints, POST bodies in chunks, Node to MySQL) + mock quiz.
- `courses/comp4537-l6/` — COMP 4537 Lecture 6 (idempotency, callbacks, promise states and the executor, the event-loop order of the deck's examples, chaining with then, catch and finally, async and await) + output-order practice + mock quiz.
- `courses/comp4537-l7/` — COMP 4537 Lecture 7 (databases, tables, keys and relationships; CRUD from Node with the mysql module, least privilege; reading the lecture's SQL) + mock quiz.
- `courses/comp4537-midterm/` — COMP 4537 midterm (format and rules, twenty output-order programs, a short-answer bank, coding questions, mock midterms A and B, a two-page letter cheat sheet with a print page, a closed-book recall drill of every fixed list). Widgets for the course are in `app/widgets-web.js` and `app/widgets-web2.js`.
- `courses/comp4537-l8/` — COMP 4537 Lecture 8 (RESTful verbs, PUT vs PATCH, status codes; modern web architectures; a patients API with the http module and with Express and MySQL: CORS middleware, environment variables, Allow-Headers, routes on req.params) + mock quiz.
- `courses/comp4537-l9/` — COMP 4537 Lecture 9 (why secure an API, hashing vs encryption, four authentication types; the HttpOnly cookie login demo, client and server; the slides' ten questions and withCredentials; key exchange and public/private keys) + mock quiz.
- `courses/comp4537-l10/` — COMP 4537 Lecture 10 (public and private keys and the twice-signed message; JWT, its parts, signing and HttpOnly storage, token best practices; the hosted login's cookie attributes and CSRF; API key and usage tables) + mock quiz.
- `courses/comp4537-l11/` — COMP 4537 Lecture 11 (SSL certificates; OAuth onboarding, login and consent, bearer tokens; Swagger; URI design and versioning; chained SQL promises, package.json, bcrypt) + mock quiz.
- `courses/comp4537-l12/` — COMP 4537 Lecture 12 (eight API-server vulnerabilities with examples and preventions: authentication, data exposure, rate limiting, function and object level authorization, mass assignment, misconfiguration, SQL injection) + mock quiz.
- `courses/comp4537-term-project/` — COMP 4537 term project (the team's AI support-ticket API in course terms: architecture and a request traced through the code; PBKDF2, HS256 JWT cookie, CORS and the Origin check; status codes, tables and the 20-call count; threats mapped to methods, untrusted AI output, the self-hosted model proof; a real bug, limits, changes) + written-answer drill.
- `courses/comp4537-final/` — COMP 4537 final (Dec 10: the format and rules, scope across lectures 1 to 12 and the term project with the exclusions, and a two-page letter cheat sheet with a print page and PDF). Lecture 8 to 12 and term-project modules follow.
- `courses/libs7102-l1/` to `courses/libs7102-l5/` — LIBS 7102 (Ethics for Computing Professionals) Lectures 1 to 5, one module per lecture: foundations of ethical debate (validity, soundness, claim types, the trick questions), conventional morality and Kohlberg, ethical relativism, act utilitarianism I and II. Each carries its listed practice answers as written `free` items and a mock quiz.
- `courses/libs7102-l6/` to `courses/libs7102-l10/` — LIBS 7102 Lectures 6 to 10: Kant I and II, virtue ethics I and II (Aristotle, Hume), Rawls, Nozick and Locke. Same shape as lectures 1 to 5: slide figures, listed practice answers as `free` items, a mock quiz.
- `courses/libs7102-midterm/` — LIBS 7102 midterm (rules, the two-paragraph method, a moral-reasoning drill, all 25 listed answers in one drill, mocks A and B of six questions, answer skeletons with a two-page print sheet).
- `courses/libs7102-final/` — LIBS 7102 final (rules and time split, the essay method, the 25-question prep quiz word for word, all 39 listed answers for lectures 6 to 10, a worked Kant and virtue-ethics essay, mocks A and B, answer skeletons, the five applied readings).
- `courses/comp4977-firebase/` — COMP 4977 Firebase (weeks 7 to 10): what Firebase is, setup, email/password and anonymous sign-in, Firestore writes, reads and listeners, Storage, and a mock set of exam-style questions.
- `courses/comp4977-swiftui/` — COMP 4977 Swift and SwiftUI (weeks 1 to 6 and 9): values and optionals, control flow and errors, closures, structs, classes and protocols, views and layout, @State and @Binding, binding with classes, lists, navigation, tabs, sheets and alerts, REST, JSON and files, and a mock set of exam-style questions.
- `courses/comp4977-adaptive-map/` — COMP 4977 Adaptive UI and MapKit (weeks 9 and 10): flexible layout, GeometryReader, adaptive grids, ViewThatFits, NavigationSplitView, size classes, Map, Marker, camera position, Annotation, shapes, map controls and the user's location, and a mock set of exam-style questions.
- `courses/comp4977-newer-apis/` — COMP 4977 newer APIs (weeks 5 to 12): Foundation Models, unit and UI testing with XCTest and XCUITest, SwiftData with search, sort, relationships and photos, pie and donut charts, localization with a String Catalog, and a mock set of exam-style questions.
- `courses/comp4977-final/` — COMP 4977 (Mobile Development with Swift and SwiftUI) final: the exam post and topic breakdown, the Fall 2025 midterm's 80 questions word for word with the posted key grouped by the final's topics, a two-sided cheat-sheet draft to copy by hand, and two full-length mock finals (50 multiple choice and 20 matching each) in the posted topic mix.
- `courses/comp4976-w7/` — COMP 4976 (Web Application Development with Microsoft Technologies) week 7, the final's heaviest: SignalR transports, fallback and Clients targets, the chat and sketchpad lab, Blazor WebAssembly and its CRUD pages with QuickGrid, Azure Static Web Apps with GitHub Actions and Azure Functions, the 13 Blazor midterm practice questions word for word, and a mock quiz with a SignalR coding question.
- `courses/comp4976-w13/` — COMP 4976 week 13: output caching (AddOutputCache, CacheOutput, named policies, vary-by, GET and HEAD only), Redis concepts and the lab (redis-cli, AddStackExchangeRedisCache, IDistributedCache cache-aside), the `<cache>` Tag Helper's expiry, vary-by and priority attributes, and a mock quiz with two coding questions.
- `courses/comp4976-w10/` — COMP 4976 week 10: gRPC (HTTP/2 and Protobuf, contract first, .proto syntax, packages), the server and console client lab over SQLite, Interactive Server Blazor (render modes, `dotnet scaffold`, QuickGrid pagination and template columns, `AddGrpcClient`), and a mock quiz with two gRPC coding questions.
- `courses/comp4976-w9/` — COMP 4976 week 9: .NET Aspire (AppHost, Service Defaults, service discovery, observability, dashboard; the starter and SoccerFIFA labs with SQL Server), Docker (containers vs VMs, run/exec/push, compose), MCP and Lab 9, the 15 midterm practice questions on Docker, MCP and Aspire word for word, and a mock quiz with an AppHost coding question.
- `courses/comp4976-w6/` — COMP 4976 week 6: .NET 10 file-based apps (the slides, `#:package`/`#:property`/`#:project`/`#:sdk`, the shebang line, a one-file Web API, convert), small language models (distillation, pruning, quantization; Ollama, AI Toolkit and Docker Model Runner from C#), and a mock quiz with a file-based coding question.
- `courses/comp4976-w11/` — COMP 4976 week 11: ML.NET (tasks, pipeline, label/feature/score, regression trainers, metrics, AutoML, ONNX), the grade-prediction and mlnet CLI labs, the GitHub Copilot SDK (agent workflow, tools, the weather and Blazor agents, practices, security, deployment), midterm Q61, and a mock quiz with an ML.NET coding question.
- `courses/comp4976-w12/` — COMP 4976 week 12: TDD with xUnit (red-green-refactor, the three laws, asserts and attributes, refactoring rules), the FizzBuzz lab, ASP.NET Core localization (.resx, IStringLocalizer, resource naming, culture providers), the RazorInternational lab, and a mock quiz with an xUnit coding question.
- `courses/comp4976-final/` — COMP 4976 final: the exam post and topic breakdown, the 41 remaining midterm practice questions word for word with the answer key, coding drills (SignalR hub and client, Blazor form page, gRPC service and client), a two-sided handwritten cheat-sheet draft (`sheet/`), and two full mock finals (60 MCQ, 10 matching, 1 coding).

Navigation is course → module → lesson. A course (e.g. COMP 4736) is an entry in `courses/index.json` with a list of modules; a module is one week (or unit) with its own folder and id (`<course>-w<N>`), so a course grows week by week without one giant module. The home page lists courses, a course page (`#/course/<id>`) lists its modules, and a module page lists its lessons.

## Add a course

1. Create `courses/<id>/course.json` (see an existing one): `lang` (`cpp`, `r`, `pseudo` or `js`; colours inline `code` in the prose, omit for none), title, subtitle, description, optional `intro` markdown, `chapters[]` each with `lessons[] = { id, title, file }`.
2. Write lessons in `courses/<id>/chapters/*.md` following `AUTHORING.md` (front matter, fenced block types, widget catalogue).
3. Register it as a module under its course in `courses/index.json` (`courses[].modules[] = { id, title, subtitle, description }`; add the course entry with `id`, `code`, `title`, `description` if it is the first module).
4. Validate: `bun validate.js courses/<id>` (server must be running; it compiles every C++ block, runs every DOM-free `js run` block and checks quiz and diagram JSON).

## Layout

```
server.js            static server + POST /api/run (compile & run C++, 5 s limit, stdin supported)
                     + /api/echo, /api/echo-nocors, /api/slow (stateless endpoints for JS lessons)
validate.js          lesson validator (runs DOM-free js blocks under tools/js-harness.js)
tools/js-harness.js  Bun runner that prints console output the way the page does
index.html, app/     SPA: main.js (router/sidebar/progress), markdown.js (renderer + math),
                     quiz.js, q-free.js, challenge.js, runner.js, jsrunner.js, jsformat.js,
                     diagram.js, editor.js, highlight.js,
                     widgets-cpp.js, widgets-cpp2.js, widgets-stats.js, widgets-viz.js, widgets-net.js,
                     widgets-net2.js, widgets-net3.js, widgets-algo.js, widgets-oop.js, widgets-prob.js, widgets.js (registry), styles.css
courses/             index.json + one folder per course
```
