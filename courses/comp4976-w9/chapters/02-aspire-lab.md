---
title: "The Aspire labs: the starter template, AddProject and WithReference in the AppHost, then SoccerFIFA moved onto Aspire with SQL Server"
minutes: 18
---

## Install the templates and create a starter solution

Slides 15 and 17:

```bash
dotnet new install Aspire.ProjectTemplates   # install the templates
dotnet new list aspire                        # check they are there
dotnet new aspire-starter -n AspireDemo       # a 4-project starter
cd AspireDemo
code .
```

![AspireDemo holds AspireDemo.AppHost (orchestration), AspireDemo.ServiceDefaults (shared configuration), AspireDemo.ApiService (backend API) and AspireDemo.Web (frontend) (W9 Aspire, slide 16)](courses/comp4976-w9/figures/aspire-solution-structure.png)

`dotnet new aspire` (no `-starter`) creates only the AppHost and ServiceDefaults projects, to add to an existing solution. The SoccerFIFA lab uses it.

## The AppHost registers projects and links them

`AspireDemo.AppHost/AppHost.cs` (slides 18 to 20):

```csharp
var builder = DistributedApplication.CreateBuilder(args);

var api = builder.AddProject<Projects.AspireDemo_ApiService>("apiservice");

builder.AddProject<Projects.AspireDemo_Web>("webfrontend")
       .WithReference(api);           // the web app depends on the API

builder.Build().Run();
```

- **`DistributedApplication.CreateBuilder(args)`** is the AppHost's builder. A normal web project uses `WebApplication.CreateBuilder`.
- **`AddProject<Projects.X>("name")`** registers a project under a name. `Projects.AspireDemo_ApiService` is generated from the project reference, with the dot written as `_`.
- **`.WithReference(api)`** creates the dependency and passes the API's address to the web app, so *Aspire automatically configures connectivity*.

![Web Frontend → API Service: WithReference creates a dependency between the two (W9 Aspire, slide 20)](courses/comp4976-w9/figures/aspire-with-reference.png)

From the solution root, **`aspire run`** starts the AppHost, API service, web frontend and dashboard with a single command (slide 21). The lab script uses `dotnet watch` in the AppHost folder, which does the same and reloads on edits. The dashboard may ask for a token, printed in the terminal.

## Call the API by name, not port

Slide 23 adds an endpoint to the ApiService, and slide 24 calls it from a Blazor page:

```csharp
// AspireDemo.ApiService/Program.cs
app.MapGet("/seasons", () => new[] { "Winter", "Spring", "Summer", "Fall" });
```

```razor
@inject HttpClient Http
@code {
  string[]? seasons;
  protected override async Task OnInitializedAsync() =>
    seasons = await Http.GetFromJsonAsync<string[]>("/seasons");
}
```

*No hardcoded host names, no localhost ports, no manual service discovery.* The HttpClient's base address is the reference name, `https+http://apiservice`.

## Databases and Redis are resources too

```csharp
var sql   = builder.AddSqlServer("sql");    // slide 25: a SQL Server container
var redis = builder.AddRedis("redis");      // slide 26: caching, sessions
```

## SoccerFIFA: moving an existing solution onto Aspire

The script starts from a Blazor WASM app, a Web API and a class library:

```bash
dotnet new aspire --force                 # adds AppHost + ServiceDefaults
dotnet sln add ./BlazorFIFA/BlazorFIFA.csproj   # (and WebApiFIFA, LibraryFIFA)
dotnet add ./SoccerFIFA.AppHost/SoccerFIFA.AppHost.csproj reference ./WebApiFIFA/WebApiFIFA.csproj
dotnet add ./WebApiFIFA/WebApiFIFA.csproj reference ./SoccerFIFA.ServiceDefaults/SoccerFIFA.ServiceDefaults.csproj
```

The **AppHost references each service**, and **each service references ServiceDefaults** and calls `builder.AddServiceDefaults();`. Then:

```csharp
var api = builder.AddProject<Projects.WebApiFIFA>("backend")
    .WithEnvironment("ParentCompany", builder.Configuration["Company"]);

builder.AddProject<Projects.BlazorFIFA>("frontend")
    .WithReference(api)
    .WaitFor(api);                         // start the frontend after the API
```

The Blazor app's `Constants.ApiBaseUrl` becomes `"http://backend/"`. **`WithEnvironment`** passes a value as an environment variable: `"Company": "ABC Corporation"` in the AppHost's appsettings.json appears in the API as `ParentCompany`.

## Three ways to give the API its SQL Server

1. **Your own server, connection string from the AppHost.** Run SQL Server in Docker on host port 1444 (`-p 1444:1433`), put the connection string in the AppHost's appsettings.json, then `var connstr = builder.AddConnectionString("DefaultConnection");` and `.WithReference(connstr)` on the API.
2. **Aspire creates the database.** Add `Aspire.Hosting.SqlServer` to the AppHost and `Aspire.Microsoft.EntityFrameworkCore.SqlServer` to the API:

```csharp
// AppHost
var sqlServerDb = builder.AddSqlServer("sql").AddDatabase("sqldata");
var api = builder.AddProject<Projects.WebApiFIFA>("backend")
                 .WithReference(sqlServerDb);

// WebApiFIFA/Program.cs, replaces AddDbContext + UseSqlServer
builder.AddSqlServerDbContext<ApplicationDbContext>("sqldata");
```

3. **Pin the image.** `builder.AddSqlServer("theserver").WithImage("mssql/server:2022-latest").AddDatabase("sqldata")` chooses the container image.

A referenced connection string reaches the service as the environment variable **`ConnectionStrings__<name>`**. The "Dual Connection String" note reads `ConnectionStrings__bevdb` first and falls back to `GetConnectionString("DefaultConnection")`, so the API runs with or without Aspire. Migrations are recreated for SQL Server with `dotnet ef migrations add M1 -o Data/Migrations` and applied by `context.Database.Migrate()` at start-up.

```quiz
[
  { "q": "Which command creates the four-project Aspire starter solution?", "options": ["`dotnet new aspire-starter -n AspireDemo`", "`dotnet new aspire-app AspireDemo`", "`aspire new AspireDemo`", "`dotnet new webapi --aspire`"], "answer": 0, "explain": "Slide 17, after `dotnet new install Aspire.ProjectTemplates`." },
  { "q": "Which line starts the AppHost's code?", "options": ["`var builder = DistributedApplication.CreateBuilder(args);`", "`var builder = WebApplication.CreateBuilder(args);`", "`var builder = Host.CreateDefaultBuilder();`", "`var builder = new AspireBuilder();`"], "answer": 0, "explain": "Slide 18." },
  { "q": "What does `.WithReference(api)` on the web project do?", "options": ["Makes the web app depend on the API and passes it the API's address", "Copies the API's code into the web app", "Adds a NuGet package", "Opens the dashboard"], "answer": 0, "explain": "Slide 20." },
  { "q": "Which single command starts the AppHost, every service and the dashboard?", "options": ["`aspire run`", "`dotnet new aspire`", "`docker compose up`", "`dotnet run --all`"], "answer": 0, "explain": "Slide 21; the script uses `dotnet watch` in the AppHost folder." },
  { "q": "The API is registered as `AddProject<Projects.WebApiFIFA>(\"backend\")`. What base URL does the Blazor app use?", "options": ["`http://backend/`", "`https://localhost:7234/`", "`http://WebApiFIFA/`", "`http://apphost/backend/`"], "answer": 0, "explain": "Service discovery resolves the name." },
  { "q": "What does `.WaitFor(api)` add to the frontend registration?", "options": ["The frontend starts only after the API is running", "A 30-second delay", "A health check on the frontend", "A retry policy for HTTP calls"], "answer": 0, "explain": "Startup order is an AppHost job." },
  { "q": "Which AppHost line creates a SQL Server container with a database named sqldata?", "options": ["`builder.AddSqlServer(\"sql\").AddDatabase(\"sqldata\")`", "`builder.AddConnectionString(\"sqldata\")`", "`builder.Services.AddDbContext<Db>(\"sqldata\")`", "`builder.AddRedis(\"sqldata\")`"], "answer": 0, "explain": "Package Aspire.Hosting.SqlServer." },
  { "q": "Which API line uses the Aspire-provided connection named sqldata?", "options": ["`builder.AddSqlServerDbContext<ApplicationDbContext>(\"sqldata\");`", "`builder.AddServiceDefaults(\"sqldata\");`", "`options.UseSqlite(\"sqldata\")`", "`app.MapDatabase(\"sqldata\");`"], "answer": 0, "explain": "Package Aspire.Microsoft.EntityFrameworkCore.SqlServer." },
  { "q": "How does `.WithEnvironment(\"ParentCompany\", ...)` deliver its value to the API?", "options": ["As an environment variable", "As a query string", "As a cookie", "As a NuGet setting"], "answer": 0, "explain": "Visible on the dashboard's environment view." },
  { "type": "match", "q": "Match each AppHost call to what it adds.", "pairs": [["`AddProject<Projects.X>(\"api\")`", "a .NET project, by name"], ["`AddSqlServer(\"sql\")`", "a SQL Server container"], ["`AddRedis(\"redis\")`", "a Redis cache"], ["`AddConnectionString(\"DefaultConnection\")`", "an existing database from configuration"]], "explain": "Slides 19, 25, 26 and the SoccerFIFA script." }
]
```
