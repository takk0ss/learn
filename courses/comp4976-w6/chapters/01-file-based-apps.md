---
title: "A .NET 10 file-based app is one .cs file run with dotnet run: no .csproj, no Program.cs, no Main"
minutes: 14
---

File-based apps have **5 of the final's 70 questions**. The deck is 10 slides of short bullets, so expect recall of exactly those bullets.

## A new app model in .NET 10

Slide 2: file-based apps are *a new app model introduced in .NET 10*, *designed for simple, local, file-centric applications*, with **minimal hosting, minimal ceremony**, and *ideal for tools, utilities, scripts, and small desktop workflows*. The speaker notes: they *behave like C# scripts but run with full .NET capabilities. No project file, no boilerplate — just code.* They are **not a replacement for traditional projects**, but an additional tool.

Why (slide 3): **reduce boilerplate for small apps; faster startup and simpler deployment; great for teaching, prototyping and automation; aligned with .NET's push toward developer ergonomics.**

## One file, and .NET infers the rest

Slide 4: *your app is defined by a single file or a small set of files*, **no project file required**, and **.NET infers the target framework, the dependencies and the execution model**. The notes compare it to Python or Node.js scripts.

Slides 5 and 6, the whole app:

```csharp
// myapp.cs
Console.WriteLine("Hello from a file-based app!");
```

```bash
dotnet run myapp.cs
```

**No Program.cs. No Main method. No .csproj. Just run it.** .NET compiles the file behind the scenes; you can also build it into a standalone executable.

For comparison, the same program as a traditional project is a folder with `MyApp.csproj` (10 lines of XML), `Program.cs`, and `bin/` and `obj/` folders next to the code. The file-based version is the one line above. Its build output still exists, but out of sight: lab example 3 prints `AppContext.BaseDirectory` and gets a folder under the user's `dotnet/runfile/` directory, not beside the `.cs` file.

## Dependencies come from inline directives

Slide 7: *add dependencies using inline directives*, and **.NET automatically restores and caches packages**, keeping the app **self-contained and portable**. The slide's example is the older scripting syntax:

```csharp
#r "nuget: Dapper, 2.1.0"
```

The lab uses the .NET 10 form, **`#:package Name@version`**, at the top of the file:

```csharp
#:package Spectre.Console@0.49.1
using Spectre.Console;

var table = new Table();
table.AddColumn("City");
table.AddColumn("Country");
table.AddRow("Tokyo", "Japan");
AnsiConsole.Write(table);      // a bordered table in the terminal
```

Know both: the slide shows `#r "nuget: ..."`; the working code uses `#:package`.

## What it is for, and what it is not

| Supported scenarios (slide 8) | Limitations (slide 9) |
|---|---|
| CLI utilities | not for large multi-project solutions |
| File processors | not for complex web apps |
| Data transformation scripts | not for enterprise-scale architectures |
| Teaching examples | limited project-level configuration |
| Quick prototypes | still evolving with .NET 10 previews |
| Local automation tasks | |

The notes give real examples: CSV processors, log analyzers, quick HTTP calls, JSON transformations. A script that renames 500 photos by date is a good fit. An online store with five projects, a database and authentication is not: that needs a solution with `.csproj` files.

Slide 10, the future: *part of .NET's move toward simpler, more flexible app models*, expected to grow with **better tooling, debugging support and editor templates**.

When an app outgrows one file, it can be turned into a normal project:

```bash
dotnet project convert webapi.cs -o ../DemoWebAPI
```

```quiz
[
  { "q": "Which .NET version introduced file-based apps?", "options": [".NET 10", ".NET 8", ".NET 6", ".NET Framework 4.8"], "answer": 0, "explain": "Slide 2." },
  { "q": "Which command runs a file-based app in myapp.cs?", "options": ["`dotnet run myapp.cs`", "`dotnet new myapp.cs`", "`csc myapp.cs`", "`dotnet script myapp`"], "answer": 0, "explain": "Slide 5." },
  { "q": "Which of these does a file-based app not need?", "options": ["A .csproj file", "A .cs file", "The .NET 10 SDK", "C# code"], "answer": 0, "explain": "Slide 6: no Program.cs, no Main, no .csproj." },
  { "q": "Without a project file, what does .NET infer?", "options": ["Target framework, dependencies and execution model", "The database schema", "The user's operating system licence", "The Git repository"], "answer": 0, "explain": "Slide 4." },
  { "q": "How does slide 7 add the Dapper package?", "options": ["`#r \"nuget: Dapper, 2.1.0\"`", "`dotnet add package Dapper`", "`using nuget Dapper;`", "`import Dapper from \"nuget\"`"], "answer": 0, "explain": "The lab's .NET 10 form is `#:package Dapper@2.1.0`." },
  { "q": "Which is a supported scenario for file-based apps?", "options": ["A CSV-processing CLI utility", "An enterprise multi-project solution", "A complex web app with many projects", "A large microservices system"], "answer": 0, "explain": "Slides 8 and 9." },
  { "q": "Which is a listed limitation?", "options": ["Limited project-level configuration", "Cannot use NuGet packages", "Cannot print to the console", "Requires Visual Studio"], "answer": 0, "explain": "Slide 9." },
  { "type": "tf", "q": "True or false: file-based apps replace traditional .csproj projects.", "answer": false, "explain": "Speaker notes: an additional tool, not a replacement." },
  { "type": "match", "q": "Match each slide statement to its slide topic.", "pairs": [["Reduce boilerplate for small apps", "why use them"], ["Restores and caches packages automatically", "dependencies"], ["Not intended for enterprise-scale architectures", "limitations"], ["Better tooling and debugging support", "the future"]], "explain": "Slides 3, 7, 9, 10." }
]
```
