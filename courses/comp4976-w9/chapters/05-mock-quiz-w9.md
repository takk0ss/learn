---
title: "Mock quiz, week 9: 6 Aspire questions, 4 on Docker and MCP, and an AppHost coding question"
minutes: 20
---

The final gives **Aspire 6** of its 70 questions; MCP counts toward AI's 7. Allow about 9 minutes for these 10.

## Aspire: 6

```quiz
[
  { "q": "Which project in an Aspire solution contains `DistributedApplication.CreateBuilder(args)`?", "options": ["AppHost", "ServiceDefaults", "ApiService", "Web"], "answer": 0, "explain": "AppHost.cs." },
  { "q": "Which project do the API and web projects reference so they can call `builder.AddServiceDefaults()`?", "options": ["ServiceDefaults", "AppHost", "Each other", "None; it is built in"], "answer": 0, "explain": "The SoccerFIFA script adds that reference to both." },
  { "q": "The dashboard shows a request spent 900 ms in a database call. Which signal showed you where?", "options": ["A trace", "A metric", "A health check", "An environment variable"], "answer": 0, "explain": "Logs what, metrics how often, traces where." },
  { "q": "Which AppHost line makes the frontend start only after the API, and know its address?", "options": ["`.WithReference(api).WaitFor(api)`", "`.WithEnvironment(api)`", "`.AddDatabase(api)`", "`.WithImage(api)`"], "answer": 0, "explain": "SoccerFIFA's AppHost." },
  { "q": "Which is not something Aspire's slide 13 says it works well with?", "options": ["Gaming consoles", "Docker", "Kubernetes", "Azure Container Apps"], "answer": 0, "explain": "Also Azure App Service." },
  { "type": "match", "q": "Match each command to its job.", "pairs": [["`dotnet new install Aspire.ProjectTemplates`", "install the templates"], ["`dotnet new aspire-starter -n AspireDemo`", "create a 4-project starter"], ["`dotnet new aspire --force`", "add AppHost and ServiceDefaults to a solution"], ["`aspire run`", "start everything and the dashboard"]], "explain": "Slides 15, 17, 21 and the script." }
]
```

## Docker and MCP: 4

```quiz
[
  { "q": "A container runs with `-p 8080:80`. Which URL reaches it from the host's browser?", "options": ["http://localhost:8080", "http://localhost:80", "http://container:8080", "http://localhost:8080:80"], "answer": 0, "explain": "Host port first." },
  { "q": "Why does a container start faster than a VM?", "options": ["It shares the host's OS kernel instead of booting a guest OS", "It has no libraries", "It runs only in the cloud", "It skips the network"], "answer": 0, "explain": "Slide 3." },
  { "q": "In an MCP setup, who decides to call the server's `GetYoungestStudent` tool?", "options": ["The AI model, from the tool's name and description", "The database", "Azure Functions, on a timer", "The user, by typing the tool's URL"], "answer": 0, "explain": "The client lists tools; the model picks one." },
  { "q": "Which hosting does Lab 9 use for its MCP server?", "options": ["Azure Functions", "A Blazor WebAssembly app", "A Docker Compose file", "SignalR"], "answer": 0, "explain": "Deployed to Azure, tested from VS Code." }
]
```

## Coding question: an AppHost

```quiz
[
  { "type": "free", "q": "Write AppHost.cs for a solution with projects `ShopApi` and `ShopWeb`. Add a Redis resource named `cache` and a SQL Server with a database `shopdb`. Register the API as `api` with references to both, and the web app as `web` with a reference to the API that waits for it. Then give the one line each service adds to its own Program.cs.", "model": "See the listing below.", "points": ["`var builder = DistributedApplication.CreateBuilder(args);`", "`builder.AddRedis(\"cache\")`", "`builder.AddSqlServer(\"sql\").AddDatabase(\"shopdb\")`", "`builder.AddProject<Projects.ShopApi>(\"api\").WithReference(cache).WithReference(db)`", "`builder.AddProject<Projects.ShopWeb>(\"web\").WithReference(api).WaitFor(api)`", "`builder.Build().Run();`", "each service: `builder.AddServiceDefaults();`"], "rows": 12, "explain": "Slides 18-20, 25-26 and the SoccerFIFA script." }
]
```

### Model answer

```csharp
// ShopApp.AppHost/AppHost.cs
var builder = DistributedApplication.CreateBuilder(args);

var cache = builder.AddRedis("cache");
var db    = builder.AddSqlServer("sql").AddDatabase("shopdb");

var api = builder.AddProject<Projects.ShopApi>("api")
                 .WithReference(cache)
                 .WithReference(db);

builder.AddProject<Projects.ShopWeb>("web")
       .WithReference(api)        // web calls http://api
       .WaitFor(api);             // start after the API

builder.Build().Run();

// ShopApi/Program.cs and ShopWeb/Program.cs
builder.AddServiceDefaults();     // logging, metrics, tracing, health checks
```
