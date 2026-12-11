---
title: "The final: 60 multiple choice, 10 matching and one coding question in one hour, almost all from week 6 on"
minutes: 8
---

The final is one hour of recall questions plus one piece of code, with a handwritten cheat sheet. Most questions ask for an exact name: a method, a directive, a command or an attribute. The one coding question is the only part that asks you to write anything.

## The exam post

| Item | The exam post |
|---|---|
| When | **Friday December 11 2026, 1:30 to 2:30 PM, room SE12-308** |
| Format | *60 multiple choice questions worth one mark apiece*, *10 match two-columns questions worth one mark apiece*, *1 coding question* |
| Cheat sheet | *one hand-written cheat sheet on a standard 8 1/2" X 11" piece of paper. You can write on both sides of the paper* |
| Coverage | *the exam will cover all topics covered in the course*, but *the majority of questions will come from week 6 and later* |

The coding question's topic and marks are not stated. If you give it 15 minutes, the other 70 questions get 45 minutes: under 40 seconds each. So answer the multiple choice and matching first, then write the code.

## The breakdown: every listed topic is week 6 or later

| Topic | Questions | Week | Module |
|---|---|---|---|
| SignalR | 11 | 7 | [week 7](#/comp4976-w7/signalr-real-time) |
| Blazor | 9 | 7, 10 | [week 7](#/comp4976-w7/blazor-webassembly), [week 10](#/comp4976-w10/blazor-server) |
| AI | 7 | 6, 9, 11 | SLMs (week 6), MCP (week 9), Copilot SDK (week 11) |
| Cache | 6 | 13 | [week 13](#/comp4976-w13/output-caching): output caching, Redis |
| gRPC | 6 | 10 | [week 10](#/comp4976-w10/grpc) |
| Aspire | 6 | 9 | [week 9](#/comp4976-w9/aspire) |
| TDD | 5 | 12 | [week 12](#/comp4976-w12/tdd-xunit) |
| ML.NET | 5 | 11 | [week 11](#/comp4976-w11/mlnet) |
| File-based apps | 5 | 6 | [week 6](#/comp4976-w6/file-based-apps) |
| Tag Helpers | 4 | 13 | [week 13](#/comp4976-w13/cache-tag-helper): the `<cache>` Tag Helper |
| Localization | 3 | 12 | [week 12](#/comp4976-w12/localization) |
| Static web apps | 3 | 7 | [week 7](#/comp4976-w7/static-web-apps) |

The lines add up to 70, the 60 multiple choice plus the 10 matching. Weeks 1 to 5 (EF Core, Razor Pages, MVC, Web API, Identity, Azure) have no line, so they can only appear inside these topics, such as a Blazor page that calls a Web API.

## The midterm practice questions show the style

There is no past final. The instructor's 70 midterm practice questions, with your answer key, are the best guide to how questions are asked. Each has five options, and the wrong ones are near-misses: `OnInitAsync()` against `OnInitializedAsync()`, `dotnet new blazorclient` against `dotnet new blazorwasm`, `builder.AddAspireDefaults()` against `builder.AddServiceDefaults()`.

| Where | Questions |
|---|---|
| Week 7, Blazor | 12, 13, 23, 34, 36, 41, 44, 45, 54, 56, 57, 59, 63 |
| Week 9, Docker, MCP, Aspire | 2, 6, 19, 21, 24, 27, 29, 35, 46, 52, 55, 65, 66, 68, 70 |
| Week 11, ML.NET | 61 |
| This module: EF Core | 5, 7, 8, 10, 14, 15, 16, 20, 22, 25, 32, 37, 40, 43, 48, 50 |
| This module: MVC, Web API, CLI, Azure | 1, 3, 4, 9, 11, 17, 18, 26, 28, 30, 31, 33, 38, 39, 42, 47, 49, 51, 53, 58, 60, 62, 64, 67, 69 |

## The coding question is most likely a lab, rewritten

With no hint given, the best bet is code from a lab, with new names. The [coding drills](#/comp4976-final/coding-drills) cover the three heaviest topics (a SignalR hub and its JavaScript client, a Blazor form page, a gRPC proto and service). The weekly mocks already drill the rest:

- an output-cache policy and a Redis cache-aside service (week 13);
- an Aspire AppHost (week 9);
- a file-based app (week 6);
- an ML.NET pipeline (week 11);
- an xUnit test class (week 12).

Write the `using` lines, the class and method signatures and the registration lines in `Program.cs` even if the body is incomplete. Those are usually where the marks are.

## The order to work in tonight

1. SignalR and Blazor (20 questions): the week 7 lessons, then week 10's Blazor Server lesson.
2. AI, Cache, gRPC and Aspire (25 questions): weeks 6, 9, 10, 11, 13.
3. The rest (25 questions): TDD, ML.NET, file-based apps, Tag Helpers, localization, static web apps.
4. Copy the [cheat sheet](#/comp4976-final/cheat-sheet) by hand, adding what you missed.
5. Take [mock final A](#/comp4976-final/mock-final-a) with a 60-minute timer, reread the lessons its misses point to, then take [mock final B](#/comp4976-final/mock-final-b).

```quiz
[
  { "q": "What is the final's format?", "options": ["60 multiple choice, 10 matching and 1 coding question", "50 multiple choice and 20 matching", "70 multiple choice", "40 multiple choice and 3 coding questions"], "answer": 0, "explain": "The exam post." },
  { "q": "Which topic has the most questions?", "options": ["SignalR (11)", "Blazor (9)", "AI (7)", "Cache (6)"], "answer": 0, "explain": "The breakdown." },
  { "q": "What may you bring?", "options": ["One handwritten letter-size sheet, both sides", "One printed sheet", "Nothing", "The lab scripts"], "answer": 0, "explain": "The print page in this module is a draft to copy by hand." },
  { "type": "tf", "q": "The breakdown lists EF Core and MVC as topics.", "answer": false, "explain": "Every listed topic is from week 6 or later." }
]
```
