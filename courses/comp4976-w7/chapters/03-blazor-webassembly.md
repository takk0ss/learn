---
title: "Blazor WebAssembly is .NET in the browser: C# components call a Web API over HTTP, never the database directly"
minutes: 13
---

Blazor has **9 of the final's 70 questions**, across weeks 7 and 10. The midterm practice questions asked about it 13 times (next-to-last lesson). This lesson covers the week 7 deck and how the lab's solution fits together.

## Blazor runs C# in the browser instead of JavaScript

The lab script's definition: *Blazor is a framework for developing interactive client-side web applications using C# instead of JavaScript.* The deck (slide 2) shortens it to **WebAssembly, .NET in the browser**. Client-side Blazor is also called **Blazor WebAssembly (WASM)**.

How it works (slide 3): *WebAssembly creates a Mono environment → Mono loads your DLL → your DLL loads its dependencies → voila.* Mono is the .NET runtime compiled to WebAssembly, so your compiled C# runs as is.

The start-up chain (slide 4, from the original 2018 template): the page has `<script type="blazor-boot"></script>`, which is replaced at runtime by **blazor.js**. blazor.js calls **Mono.js**, which creates a **WebAssembly instance**, which loads the app.

## IL shaking ships only the code you call

Downloading whole .NET DLLs to a browser is slow. **IL shaking** (slide 5) *looks at referenced DLLs, re-builds them with only what you are calling, and serves them in place of the full DLLs*.

![IL shaking on Newtonsoft.Json: JsonConvert and DeserializeObject<T>() are kept; SerializeObject, JsonReader and its ReadAsync methods are crossed out (W7 Blazor, slide 5)](courses/comp4976-w7/figures/il-shaking.png)

Example: an app that only deserializes JSON keeps `JsonConvert.DeserializeObject<T>()`. The serializer and the reader classes it never calls are removed from the download.

## Components look like Razor

The UI is built from **Blazor components** (slide 6) that *look like Razor*, used like tag helpers or Angular components:

```razor
<div id="search-area">
  <RandomPokemonSearch OnGetPokemon=state.GetPokemon />
</div>
```

A component is a `.razor` file in the `Pages` folder. The template's Counter page is a complete component:

```razor
@page "/counter"
<h1>Counter</h1>
<p>Current count: @currentCount</p>
<button class="btn btn-primary" @onclick="IncrementCount">Click me</button>
@code {
  private int currentCount = 0;
  private void IncrementCount() { currentCount++; }
}
```

`@page` gives the route, `@currentCount` writes a C# value into the HTML, `@onclick` wires the button to a C# method, and `@code` holds the component's C#. Clicking three times shows *Current count: 3*, with no JavaScript written.

## Good at SPAs, and exceptions don't crash the app

Slide 8: Blazor is good at **single-page applications, especially if there is an API to talk to**.

Slide 9: your .NET code runs inside WASM. When an exception occurs it *bubbles up to WASM → WASM converts it to a JS error → reported via mono.js → printed to the browser console → **the app continues to run***.

Tooling (slide 7, dated): .NET Core SDK 2.1.500 or later, the Blazor templates, Visual Studio 2017. The lab uses current .NET with **VS Code or Visual Studio 2022**, and Blazor works on Windows, Mac and Linux.

## The lab's solution has three projects

```bash
dotnet new sln
dotnet new classlib  -o SchoolLibrary     # Student model, shared
dotnet new webapi    -o SchoolApi         # EF Core + SQLite, REST endpoints
dotnet new blazorwasm -o BlazorClient     # the UI
dotnet add SchoolApi/SchoolApi.csproj reference SchoolLibrary/SchoolLibrary.csproj
dotnet add BlazorClient/BlazorClient.csproj reference SchoolLibrary/SchoolLibrary.csproj
```

```diagram
{ "type": "sequence", "title": "Who talks to whom", "nodes": [ { "id": "b", "label": "BlazorClient (browser, WASM)", "kind": "lane" }, { "id": "a", "label": "SchoolApi (server)", "kind": "lane" }, { "id": "d", "label": "college.db (SQLite)", "kind": "lane" } ], "edges": [ { "from": "b", "to": "a", "label": "GET /api/students (HttpClient)" }, { "from": "a", "to": "d", "label": "EF Core query" }, { "from": "d", "to": "a", "label": "rows" }, { "from": "a", "to": "b", "label": "JSON array of Student" } ], "hi": ["1", "4"], "caption": "The WASM app runs in the browser, so it reaches data only through the API." }
```

The `Student` class lives in the class library so the API and the client share one definition, with `[Required]` from `System.ComponentModel.DataAnnotations` on `FirstName`, `LastName` and `School`.

**A WASM app cannot talk to a database directly**: it is code downloaded into the user's browser, and a connection string there would be visible to anyone. It can work with JSON directly, which is how it gets data from the API. Midterm practice question 13 asks for the false statement, and that one is it.

## The API must allow CORS

The client and the API run on different ports (the script moves the API to 6000/6001), so they are different origins. The API enables CORS:

```csharp
builder.Services.AddCors(o => o.AddPolicy("Policy", builder => {
  builder.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
}));
// ...
app.UseCors("Policy");             // before app.MapControllers();
// and on the controller class:
[EnableCors("Policy")]
```

```quiz
[
  { "q": "Blazor is a single-page web app framework built on .NET that runs in the browser with", "options": ["WebAssembly", "React", "Docker", "JavaScript"], "answer": 0, "explain": "Slide 2; midterm practice Q44." },
  { "q": "Which command creates a client-side Blazor app?", "options": ["`dotnet new blazorwasm -o BlazorClient`", "`dotnet new blazorclient -o BlazorClient`", "`dotnet new wasm -o BlazorClient`", "`dotnet new webapp -o BlazorClient`"], "answer": 0, "explain": "The lab's command; midterm practice Q45 asks the same with Snoopy." },
  { "q": "What happens when a Blazor WASM app throws an unhandled exception?", "options": ["It becomes a JS error printed to the browser console and the app keeps running", "The browser tab closes", "The server restarts the app", "The page shows a .NET stack trace and stops"], "answer": 0, "explain": "Slide 9." },
  { "q": "What does IL shaking do?", "options": ["Rebuilds referenced DLLs with only the code you call and serves those instead", "Compresses images", "Converts C# to JavaScript", "Removes unused CSS"], "answer": 0, "explain": "Slide 5." },
  { "q": "Which statement about client-side Blazor is FALSE?", "options": ["Your app can directly communicate with a database", "You can build a single-page application using C#", "It is also known as Blazor WebAssembly", "Your app can directly interact with JSON data"], "answer": 0, "explain": "It runs in the browser; data comes through an API." },
  { "q": "In the lab, why is Student in a separate class library?", "options": ["So the Web API and the Blazor client share one model definition", "Class libraries run faster in WASM", "EF Core requires it", "Razor cannot see classes in the same project"], "answer": 0, "explain": "Both projects add a reference to SchoolLibrary." },
  { "q": "Which file extension do Blazor component pages use?", "options": ["`.razor`", "`.cshtml`", "`.cs`", "`.html`"], "answer": 0, "explain": "Midterm practice Q57." },
  { "q": "Why does SchoolApi need a CORS policy?", "options": ["The Blazor app is served from a different origin (another port)", "SQLite requires it", "WebAssembly blocks all HTTP", "Controllers cannot return JSON without it"], "answer": 0, "explain": "`AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()`, `UseCors(\"Policy\")`, `[EnableCors(\"Policy\")]`." },
  { "type": "reorder", "q": "Put Blazor's start-up chain in order (slide 4).", "lines": ["The page's blazor-boot script tag", "is replaced at runtime by blazor.js", "which calls Mono.js", "which creates a WebAssembly instance", "which loads the app"], "explain": "Slide 4." }
]
```
