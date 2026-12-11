---
title: "Mock quiz, week 6: 5 file-based app questions, 3 on SLMs, and a file-based coding question"
minutes: 20
---

The final gives **file-based apps 5** of its 70 questions; SLMs count toward AI's 7. Allow about 7 minutes for these 8.

## File-based apps: 5

```quiz
[
  { "q": "Which statement about .NET 10 file-based apps is false?", "options": ["They require a Main method", "They need no .csproj", "They run with `dotnet run app.cs`", "They can use NuGet packages"], "answer": 0, "explain": "Top-level code; no Main." },
  { "q": "Which project would you not build as a file-based app?", "options": ["An enterprise system with several projects", "A log analyzer", "A CSV-to-JSON converter", "A teaching example"], "answer": 0, "explain": "Slide 9 limitations." },
  { "q": "A file starts `#:package Dapper@2.1.0`. When is Dapper downloaded?", "options": ["Automatically when the app is run or built; then it is cached", "Never; you must run `dotnet add package`", "Only when you publish", "When you open the file in an editor"], "answer": 0, "explain": "Slide 7: restored and cached automatically." },
  { "q": "Which file-based directive would you use to run the app on .NET 9?", "options": ["`#:property TargetFramework=net9.0`", "`#:sdk net9.0`", "`#:package net9.0`", "`#r \"net9.0\"`"], "answer": 0, "explain": "Any MSBuild property." },
  { "type": "match", "q": "Match each slide to its message.", "pairs": [["Core Concept", ".NET infers target framework, dependencies, execution model"], ["How It Works", "place a .cs file in a folder and run it directly"], ["Supported Scenarios", "CLI utilities, file processors, prototypes"], ["Limitations", "limited project-level configuration"]], "explain": "Slides 4, 5, 8, 9." }
]
```

## Small language models: 3

```quiz
[
  { "q": "Which technique removes redundant or less impactful parameters?", "options": ["Pruning", "Quantization", "Distillation", "Streaming"], "answer": 0, "explain": "Slide 4." },
  { "q": "Which is not a slide 5 benefit or use of SLMs?", "options": ["Trillions of parameters for every task", "Lower latency", "On-device privacy", "Real-time translation"], "answer": 0, "explain": "That describes large LLMs." },
  { "q": "In Demo 1, what does `GetStreamingResponseAsync` let the app do?", "options": ["Print the reply piece by piece as the model generates it", "Download the model", "Save the chat to a database", "Switch to the cloud"], "answer": 0, "explain": "`await foreach` over the updates." }
]
```

## Coding question: a file-based app with a package

```quiz
[
  { "type": "free", "q": "Write a complete file-based app `grades.cs` that uses Spectre.Console 0.49.1 to show a table with columns Student and Grade for three students (Ann 91, Bob 78, Cy 85). Make it runnable directly on macOS with `./grades.cs`, and give the commands to make it executable and run it.", "model": "See the listing below.", "points": ["first line `#!/usr/bin/env dotnet`", "`#:package Spectre.Console@0.49.1`", "`using Spectre.Console;` and top-level code, no Main", "`new Table()`, `AddColumn` twice, `AddRow` for each student", "`AnsiConsole.Write(table);`", "`chmod +x grades.cs` then `./grades.cs` (or `dotnet run grades.cs`)"], "rows": 10, "explain": "The lab's locations.cs with the shebang from example 2." }
]
```

### Model answer

```csharp
#!/usr/bin/env dotnet
#:package Spectre.Console@0.49.1
using Spectre.Console;

var grades = new[] {
  new { Student = "Ann", Grade = 91 },
  new { Student = "Bob", Grade = 78 },
  new { Student = "Cy",  Grade = 85 },
};

var table = new Table();
table.Border = TableBorder.Rounded;
table.AddColumn("Student");
table.AddColumn("Grade");
foreach (var g in grades)
  table.AddRow(g.Student, g.Grade.ToString());   // AddRow takes strings
AnsiConsole.Write(table);
```

```bash
chmod +x grades.cs
./grades.cs            # or: dotnet run grades.cs
```
