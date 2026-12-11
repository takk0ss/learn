---
title: "The cheat sheet: every name, command and list the final can ask, in exam-weight order"
minutes: 15
---

The final allows **one handwritten letter-size sheet, both sides**, so this page is a draft to copy, not to print and bring. [Print page](/courses/comp4976-final/sheet/index.html) lays the same content out on two letter sides:

- side 1: SignalR, Blazor, AI, Cache and Tag Helpers (37 questions);
- side 2: everything else.

Copy it heaviest topic first, shorten as you go, and add in pen whatever the mocks show you still miss. Bold items are the exact names a distractor is most likely to misspell.

## SignalR keeps one connection open so the server can call the browser

*Sheet heading: SignalR (11)*

- Abstraction over **persistent HTTP connections**; **Hub** = client and server call each other's methods; **server-to-client RPC**; **auto-negotiates transport**; built-in async; open source. Uses: dashboards, monitoring, collaboration, job progress, real-time forms, gaming.
- Polling = repeated GETs, mostly empty; real time = one open two-way line.
- Fallback order: **WebSockets → Server-Sent Events → Forever Frames → Long Polling**. `connection.hub.logging = true;` · `connection.start({ transport: 'longPolling' })` · first request is **negotiate** (`availableTransports`). Classic proxy: `/signalr/hubs`.
- `Clients.All` everyone incl. caller · `Clients.Caller` only caller · `Clients.Others` all but caller · `Clients.Users("Brady")` named user · groups too.
- Server: `class ChatHub : Hub` · `await Clients.All.SendAsync("ReceiveMessage", user, message)` · **`builder.Services.AddSignalR()`** · **`app.MapHub<ChatHub>("/chatHub")`**.
- Client: `libman install @aspnet/signalr -p unpkg -d wwwroot/lib/signalr` · `new signalR.HubConnectionBuilder().withUrl("/chatHub").build()` · `connection.on("ReceiveMessage", fn)` · `connection.start()` (promise) · `connection.invoke("SendMessage", u, m)`. Names must match.

## Blazor runs C# components in the browser (WASM) or on the server

*Sheet heading: Blazor (9)*

- **.NET in the browser** via **WebAssembly**; Mono runtime loads your DLLs; **IL shaking** trims unused code; exceptions → JS console error, **app keeps running**; good for **SPAs with an API**.
- WASM **cannot reach a database directly**: call a Web API with **HttpClient** (API needs **CORS**: `AddCors`, `UseCors("Policy")`, `[EnableCors]`).
- `dotnet new blazorwasm -o X` · `dotnet new blazor -int Server -o X`. Pages are **`.razor`** in Pages; menu **`NavMenu.razor`**; `@using` in `_Imports.razor`.
- **`@page "/students"`** route · `@page "/updel/{id}/{mode}"` + `[Parameter] public string? Id` · **`@inject HttpClient http`** · `@code { }` · `@onclick` · **`OnInitializedAsync()`** = page load.
- `GetFromJsonAsync<T[]>` GET · `PostAsJsonAsync` POST · `PutAsJsonAsync` PUT · `DeleteAsync` DELETE · `NavigationManager.NavigateTo("/x")` · **`<NavLink href="students">`** anchor.
- **`<EditForm Model="@s" OnValidSubmit="@Save">`** + `<DataAnnotationsValidator />` + `<ValidationSummary />` + **`<InputText @bind-Value="s.Name" />`** (must be inside EditForm).
- Render modes: Static Server (no interactivity) · **Interactive Server** (SignalR updates DOM, can use EF directly) · Interactive WebAssembly (client) · Auto. **`@rendermode InteractiveServer`**. Scaffold CRUD: `dotnet scaffold`.
- QuickGrid: package `Microsoft.AspNetCore.Components.QuickGrid`; `Items` = **IQueryable**; `PropertyColumn Sortable="true"`; `TemplateColumn` + `@context` + `SortBy=GridSort<T>`; `PaginationState { ItemsPerPage = 10 }` + `<Paginator State="@p" />`.

## AI: SLMs run locally, MCP exposes tools, the Copilot SDK runs agents

*Sheet heading: AI (7)*

- **SLM**: compact LLM, few million to ~10B parameters, runs on your computer; summarization, translation, Q&A on constrained devices. Made small by **knowledge distillation** (student learns from teacher), **pruning** (remove parameters), **quantization** (lower precision), architecture tweaks. Benefits: efficiency, **privacy**. Llama3.2-1B (Meta), Qwen2.5-1.5B (Alibaba), Phi-3.5-Mini-3.8B (Microsoft).
- Hosts: **Ollama** :11434 (OllamaSharp, `ollama pull/list/show`), AI Toolkit :5272, Docker Model Runner :12345; OpenAI SDK against local endpoint, key "unused"; **Semantic Kernel** `Kernel.CreateBuilder()`.
- **MCP = Model Context Protocol**: server exposes **tools**, client (Copilot chat) lists them, model calls them; **JSON**(-RPC) over stdio or **HTTP**; define/exchange context between models, **interoperability**, context-aware decision support. Lab 9: Azure Functions MCP server.
- **Copilot SDK**: you write **behaviour, tools, result handling**; SDK does **planning, tool invocation, execution, context**. Languages TS, Python, .NET, Java, Go, Rust. Workflow: prompt → analyze → **agent decides tools** → tools run → combine → respond.
- Concepts: agent, tool, session, prompt. `CopilotTool.DefineTool` / `AIFunctionFactory.Create` · `copilotClient.AsAIAgent(...)` · `agent.RunAsync(prompt)` · `SessionConfig { Model, Tools, OnPermissionRequest }`.
- Practices: focused tools, good descriptions, validate input, handle errors. Security: **least privilege**, no hard-coded secrets. Deploy: fine-grained **PAT with "Copilot Requests"** in `COPILOT_GITHUB_TOKEN`, GitHub OAuth, or Azure-hosted model.

## Output caching stores whole responses; Redis is a shared cache; <cache> stores view fragments

*Sheet heading: Cache (6) + Tag Helpers (4)*

- Output cache = **entire HTTP response**. **`AddOutputCache()`** + **`UseOutputCache()`**; `[OutputCache(Duration = 30)]` · `.CacheOutput()` · named `options.AddPolicy("P", p => p.Expire(TimeSpan.FromMinutes(5)))` + `.CacheOutput("P")`. Policies: base, named, per-endpoint, custom.
- `SetVaryByQuery` / `SetVaryByRouteValue` / `SetVaryByHeader`. Caches **GET and HEAD only**. Off: `[OutputCache(NoStore = true)]` / `NoCache()`. Newer than response caching, recommended .NET 8+. Use: catalogs, blogs, docs, public APIs. Avoid: banking, carts, profiles, live dashboards.
- **Redis**: in-memory key-value, microsecond latency, **single-threaded event loop**, client-server, open source. Strings, Hashes (profiles), Lists (queues), Sets/**Sorted Sets (leaderboards)**, Streams (event logs). Persistence **RDB** snapshots / **AOF** every write / hybrid. Replication, **Sentinel = failover**, **Cluster = sharding**. AUTH, ACLs, TLS, never expose; port **6379**.
- redis-cli: `SET` `GET` `DEL` `SETEX k 10 v` `TTL k`. .NET: `AddStackExchangeRedisCache` → **IDistributedCache** (bytes); cache-aside = check cache → miss → DB → store. Sliding (reset on read) + absolute (hard limit).
- `<cache>` **Tag Helper**: caches **part of a Razor view** in **IMemoryCache**; default **20 min**, `enabled`. `expires-after` (TimeSpan) · `expires-on` (DateTime) · `expires-sliding` (TimeSpan, idle). `vary-by-user` · `vary-by-route` · `vary-by-query` · `vary-by-cookie` · `vary-by-header` · `vary-by`. `priority` Low/Normal/High/NeverRemove. Lost on restart, not distributed → `<distributed-cache>`.

## gRPC calls remote methods over HTTP/2 with a shared .proto contract

*Sheet heading: gRPC (6)*

- Open-source RPC framework, **CNCF**, **HTTP/2 + Protobuf**, high performance, platform independent. vs HTTP APIs: **contract first** vs content first; **binary** vs human-readable; hides remoting vs emphasises HTTP. Server ≈ Web API.
- Packages: **Google.Protobuf, Grpc.Net.Client, Grpc.Tools** (server template has Grpc.AspNetCore). `dotnet new grpc -o X`.
- `syntax = "proto3";` · `option csharp_namespace = "X";` · `service Greeter { rpc SayHello (HelloRequest) returns (HelloReply); }` · `message HelloRequest { string name = 1; }` (field **number**) · `repeated` = list · `optional` · `message Empty {}`.
- csproj `<Protobuf Include="Protos\greet.proto" GrpcServices="Server" />` → **`Greeter.GreeterBase`**; `public override Task<HelloReply> SayHello(HelloRequest r, ServerCallContext c)`; **`AddGrpc()`** + **`MapGrpcService<GreeterService>()`**.
- Client: copy proto, `GrpcServices="Client"` → `Greeter.GreeterClient`; `GrpcChannel.ForAddress(url)`; `SayHelloAsync` / `SayHello`. Blazor: `AddGrpcClient<T>`. Browser → "HTTP/1.x request was sent to an HTTP/2 only endpoint".

## Aspire orchestrates a distributed app from an AppHost

*Sheet heading: Aspire (6) + Docker*

- Framework for **cloud-native, distributed** apps: orchestration, service discovery, health, logging, telemetry, deployment. Targets **cloud platforms**.
- Parts: **AppHost** (starts/stops services, dependencies, discovery, opens dashboard: the **conductor**) · **ServiceDefaults** (logging, metrics, tracing, health checks via **`builder.AddServiceDefaults()`**) · services · **dashboard**.
- `dotnet new install Aspire.ProjectTemplates` · `dotnet new aspire-starter` · `aspire run`. AppHost: `DistributedApplication.CreateBuilder(args)` · `builder.AddProject<Projects.Api>("api")` · `.WithReference(api)` · `.WaitFor(api)` · `.WithEnvironment` · `AddSqlServer("sql").AddDatabase("db")` · `AddRedis("redis")`. Call `http://api`, no ports.
- Observability: **logs = what, metrics = how often, traces = where**. Health: Healthy / Warning / Unhealthy.
- Docker: containers lighter than VMs (no guest OS). `docker run -p 1444:1433` = **host 1444 → container 1433** · `docker exec -it c bash` · `docker network ls` · `docker push user/repo:tag` · **Docker Compose** = multi-container (`depends_on`, service name = host name).

## TDD: red, green, refactor with xUnit

*Sheet heading: TDD (5)*

- Unit test = one method, **in isolation** (no DB, files, network). **Red** failing test → **Green** just enough code → **Refactor** keep passing → repeat.
- Uncle Bob: no production code before a **failing test**; no more test than enough to fail; no more code than enough to pass. See it fail (trust the pass); extra code = untested code. **One logical assert**; Arrange, Act, Assert.
- `Equal(exp, act)` · `InRange(67, 21, 100)` · `Same` · `Empty` · `True` · `Null` · `Contains("May", months)` · `IsType<string>` · `Assert.Throws<FormatException>(() => int.Parse(s))`.
- `[Fact]` · `[Fact(Skip="...")]` · `[Fact(Timeout=50)]` · **`[Theory]` + `[InlineData(9, true)]`** (one case per row) · PropertyData, ExcelData, SqlServer. `dotnet new xunit` · `dotnet test`. MSTest: `[TestMethod]`, `Assert.AreEqual`.
- Refactor: nouns for classes, verbs for methods, plural collections, no Hungarian, no I prefix; small functions doing one thing; avoid switch; 0 params ideal, 3+ too many.

## ML.NET trains models in C#

*Sheet heading: ML.NET (5)*

- Open-source ML for **C# / F#**, cross-platform. Tasks: classification, regression, clustering, recommendation, forecasting, **anomaly detection**. Data → transforms → trainer → model → prediction engine.
- Workflow: load → build pipeline → train → evaluate → save → predict. **Label** = column to predict · **Features** = inputs · **Score** = raw output.
- `new MLContext()` · `LoadFromTextFile<T>(path, hasHeader: true, separatorChar: ',')` · `CopyColumns("Label", ...)` · `Concatenate("Features", ...)` · `Regression.Trainers.FastTree()` · `Fit` · `Model.Save` / `Model.Load` · `CreatePredictionEngine<In, Out>` · `[LoadColumn(0)]`, `[ColumnName("Score")]`.
- Regression: OLS small/linear · **SDCA large** · LightGBM accuracy · **FastTree non-linear** · Poisson counts. Metrics: accuracy, AUC, F1; **R²** (near 1 good), **RMSE** (label units). **AutoML**: `mlnet` CLI / Model Builder. Imports **ONNX, TensorFlow**.

## A .NET 10 file-based app is one .cs file

*Sheet heading: File-based apps (5)*

- **.NET 10**; one `.cs`, **no .csproj, no Program.cs, no Main**; `dotnet run app.cs`; .NET infers framework, dependencies, execution. For CLI tools, scripts, prototypes, teaching, automation; not large multi-project, complex web or enterprise apps.
- `#:package Name@1.0` (slide: `#r "nuget: Dapper, 2.1.0"`) · `#:property X=Y` · `#:project ./Lib/Lib.csproj` · `#:sdk Microsoft.NET.Sdk.Web` · `#!/usr/bin/env dotnet` (+`chmod +x`, Mac/Linux). `dotnet build/publish app.cs` (AOT default) · `dotnet project convert app.cs`.

## Localization and Static Web Apps

*Sheet heading: Localization (3) + Static web apps (3)*

- **Globalization** = design for many cultures; **localization** = adapt to one. One **.resx** per culture, lookup by key; **`IStringLocalizer<T>`** via DI, indexer `_l["key"]`; **missing key returns the key**. `Resources/Views.Home.Index.fr.resx` or `Resources/Views/Home/Index.fr.resx`. Providers: **QueryString** `?culture=fr-FR`, Cookie, Accept-Language. `AddLocalization(o => o.ResourcesPath = "Resources")` · `UseRequestLocalization`.
- **Static Web Apps**: host static sites/SPAs (React, Angular, Vue, Blazor, Svelte); global, free SSL, custom domains, `*.azurestaticapps.net`. Push → **GitHub Action** builds → Azure deploys (**build → test → deploy**). Server work → **Azure Functions** (same site, `/api/...`). Front-end focus; complex back end → App Service.

## Weeks 1 to 5, for the odd question

*Sheet heading: Weeks 1-5 (few)*

- `dotnet new console/webapp/mvc/webapi` · `dotnet add package` · `dotnet ef migrations add M1` · `dotnet ef database update` · `context.Database.Migrate()` · migration `Up()`/`Down()` · `: DbContext`, `DbSet<T>` · `Find(9)` · `Add` + `SaveChanges()` · `[Key]` `[MaxLength(50)]` · appsettings.json · wwwroot · .csproj · `[Route("api/[controller]")]` · `[Authorize]` · `ModelState.IsValid` · `@model`/`Model` · `@inject` · Views/Home/Index.cshtml · CORS header · token auth · resource group · Deployment Center.

```quiz
[
  { "q": "What is the sheet allowed to be?", "options": ["Handwritten, one letter-size page, both sides", "Printed, one page", "Handwritten, two pages", "Any notes"], "answer": 0, "explain": "The exam post." },
  { "q": "Which line on the sheet makes a service take part in Aspire observability?", "options": ["builder.AddServiceDefaults();", "builder.AddAspireDefaults();", "builder.AddServiceAgent();", "builder.AddAspire();"], "answer": 0, "explain": "Midterm Q70." },
  { "q": "Which SignalR transport is tried first?", "options": ["WebSockets", "Long Polling", "Forever Frames", "Server-Sent Events"], "answer": 0, "explain": "Then SSE, Forever Frames, Long Polling." }
]
```
