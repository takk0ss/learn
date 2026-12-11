---
title: "Mock final A: 60 multiple choice, 10 matching rows and a coding question in the final's topic mix, one hour"
minutes: 60
---

A full-length practice final in the posted mix. Counting the matching rows, it has SignalR 11, Blazor 9, AI 7, Cache 6, gRPC 6, Aspire 6, TDD 5, ML.NET 5, file-based apps 5, Tag Helpers 4, localization 3 and static web apps 3. The questions are written for this paper. Some test facts the lesson quizzes also test, because the final will too. Set a 60-minute timer and answer from memory or your cheat sheet only. Do parts 1 to 3 first, then the code. Missed questions go to the review queue, and each explanation names the lesson to reread.

## Part 1: 30 multiple choice

```quiz
[
  {"q": "Which SignalR class lets the client and server call each other's methods directly?", "options": ["Hub", "Controller", "Middleware", "PageModel"], "answer": 0, "explain": "Week 7, SignalR: Slide 5: a high-level pipeline."},
  {"q": "Which directive makes a component routable at /books?", "options": ["@page \"/books\"", "@route \"/books\"", "@code \"/books\"", "@inject \"/books\""], "answer": 0, "explain": "Blazor: Week 7, Blazor CRUD pages."},
  {"q": "How many parameters does slide 3 give for small language models?", "options": ["A few million to about 10 billion", "Trillions", "Exactly one billion", "Fewer than a thousand"], "answer": 0, "explain": "AI: Week 6, SLMs."},
  {"q": "What does output caching store?", "options": ["Complete HTTP responses", "Fragments of a Razor view", "Database rows", "Only static files"], "answer": 0, "explain": "Week 13, caching: The <cache> Tag Helper stores fragments."},
  {"q": "gRPC is built on which two technologies?", "options": ["HTTP/2 and Protocol Buffers", "HTTP/1.1 and JSON", "WebSockets and XML", "SOAP and WSDL"], "answer": 0, "explain": "Week 10, gRPC: Slide 2."},
  {"q": "Which Aspire project is \"like a conductor leading an orchestra\"?", "options": ["The AppHost", "ServiceDefaults", "The ApiService", "The web frontend"], "answer": 0, "explain": "Week 9, Aspire: Slide 7."},
  {"q": "What is the Refactor step?", "options": ["Clean up the code without making a test fail", "Write a failing test", "Write just enough code to pass", "Delete tests that fail"], "answer": 0, "explain": "Week 12, TDD: Slide 3."},
  {"q": "Predicting a house price is which ML.NET task?", "options": ["Regression", "Classification", "Clustering", "Anomaly detection"], "answer": 0, "explain": "Week 11, ML.NET: A number, not a category."},
  {"q": "Which .NET version introduced file-based apps?", "options": [".NET 10", ".NET 6", ".NET 8", ".NET Framework 4.8"], "answer": 0, "explain": "Week 6, file-based apps: Slide 2."},
  {"q": "With no attributes, how long does `<cache>` keep its content?", "options": ["20 minutes", "5 minutes", "Until the app restarts, with no limit", "60 seconds"], "answer": 0, "explain": "Week 13, Tag Helpers: The default."},
  {"q": "Which culture provider uses the browser's language setting?", "options": ["AcceptLanguageHeaderRequestCultureProvider", "QueryStringRequestCultureProvider", "CookieRequestCultureProvider", "RouteDataRequestCultureProvider"], "answer": 0, "explain": "Week 12, localization: Slide 9."},
  {"q": "What does a static web app's default domain look like?", "options": ["myapp.azurestaticapps.net", "myapp.azurewebsites.net", "myapp.github.io", "myapp.cloudapp.net"], "answer": 0, "explain": "Week 7, static web apps: Slide 12."},
  {"q": "Which transport does SignalR fall back to last?", "options": ["Long Polling", "WebSockets", "Server-Sent Events", "Forever Frames"], "answer": 0, "explain": "Week 7, SignalR: WebSockets → SSE → Forever Frames → Long Polling."},
  {"q": "What does `@bind-Value` on an `<InputText>` give you?", "options": ["Two-way binding between the box and the property", "One-way display only", "A click handler", "Validation messages"], "answer": 0, "explain": "Blazor: Typing sets the property; changing the property updates the box."},
  {"q": "What is knowledge distillation?", "options": ["A smaller student model learns from a larger teacher model", "Removing less useful parameters", "Storing weights at lower precision", "Changing the tokenizer"], "answer": 0, "explain": "AI: Week 6, slide 4."},
  {"q": "Which pair of lines turns on output caching?", "options": ["builder.Services.AddOutputCache(); and app.UseOutputCache();", "builder.Services.AddResponseCaching(); and app.UseResponseCaching();", "builder.Services.AddMemoryCache(); and app.UseCache();", "builder.Services.AddRedis(); and app.UseRedis();"], "answer": 0, "explain": "Week 13, caching: Service, then middleware."},
  {"q": "In `string name = 1;` what is the 1?", "options": ["The field number", "The default value", "The maximum length", "The rpc's index"], "answer": 0, "explain": "Week 10, gRPC: The binary stream carries the number, not the name."},
  {"q": "Which builder does the AppHost create?", "options": ["DistributedApplication.CreateBuilder(args)", "WebApplication.CreateBuilder(args)", "Host.CreateDefaultBuilder(args)", "AspireApp.Create(args)"], "answer": 0, "explain": "Week 9, Aspire: Week 9, the lab."},
  {"q": "Which attributes run one test method once per row of inline data?", "options": ["[Theory] with [InlineData]", "[Fact(Skip=\"...\")]", "[Fact(Timeout=50)]", "[TestMethod]"], "answer": 0, "explain": "Week 12, TDD: Slide 9."},
  {"q": "What are the input columns used to make a prediction called?", "options": ["Features", "Labels", "Scores", "Pipelines"], "answer": 0, "explain": "Week 11, ML.NET: Slide 9."},
  {"q": "How do you run the file-based app `report.cs`?", "options": ["dotnet run report.cs", "dotnet new report.cs", "csc report.cs && report", "dotnet exec report.csproj"], "answer": 0, "explain": "Week 6, file-based apps: Slides 5 and 6."},
  {"q": "Which `<cache>` attribute expires an entry after a period with no access?", "options": ["expires-sliding", "expires-after", "expires-on", "priority"], "answer": 0, "explain": "Week 13, Tag Helpers: Each access restarts the period."},
  {"q": "An app supports four languages. How many .resx files does each localized class need?", "options": ["One per culture", "One for all cultures", "One per page view", "None; strings are translated automatically"], "answer": 0, "explain": "Week 12, localization: Slide 3."},
  {"q": "Where does a static web app's server-side logic run?", "options": ["Azure Functions", "The browser", "GitHub Pages", "A Docker container on the user's PC"], "answer": 0, "explain": "Week 7, static web apps: Slide 14."},
  {"q": "How does the Forever Frames transport work?", "options": ["A hidden iframe whose response never ends", "One full-duplex socket", "Repeated GET requests every few seconds", "A binary HTTP/2 stream"], "answer": 0, "explain": "Week 7, SignalR: Slide 12; old Internet Explorer."},
  {"q": "Inside an EditForm, which component applies the model's [Required] attributes?", "options": ["<DataAnnotationsValidator />", "<ValidationSummary />", "<InputText />", "<NavLink />"], "answer": 0, "explain": "Blazor: ValidationSummary only lists the errors."},
  {"q": "Why would a clinic choose an SLM running locally?", "options": ["Patient data never leaves the device", "It has a larger context window than any LLM", "It needs no hardware", "It never needs updating"], "answer": 0, "explain": "AI: Slide 5: privacy."},
  {"q": "Which requests does output caching store?", "options": ["GET and HEAD", "POST and PUT", "Every method", "DELETE only"], "answer": 0, "explain": "Week 13, caching: Slide 20."},
  {"q": "What does the server's csproj set GrpcServices to?", "options": ["Server", "Client", "Both", "Host"], "answer": 0, "explain": "Week 10, gRPC: The client copy uses Client."},
  {"q": "What does `.WithReference(api)` do in the AppHost?", "options": ["Makes the project depend on the API and passes it the API's address", "Copies the API's code into the project", "Runs the API in Docker", "Adds a NuGet reference"], "answer": 0, "explain": "Week 9, Aspire: Service discovery."}
]
```

## Part 2: 30 more multiple choice

```quiz
[
  {"q": "In `Assert.Equal(a, b)`, what is `a`?", "options": ["The expected value", "The actual value", "The tolerance", "The message"], "answer": 0, "explain": "Week 12, TDD: Expected first, actual second."},
  {"q": "Which metric gives the typical error in the label's own units?", "options": ["RMSE", "AUC", "F1", "Accuracy"], "answer": 0, "explain": "Week 11, ML.NET: Slide 10."},
  {"q": "Which line adds a NuGet package in a .NET 10 file-based app?", "options": ["#:package Humanizer@2.14.1", "#:nuget Humanizer 2.14.1", "using package Humanizer;", "#include Humanizer"], "answer": 0, "explain": "Week 6, file-based apps: The slide's older form is #r \"nuget: ...\"."},
  {"q": "Which line registers localization with the Resources folder?", "options": ["builder.Services.AddLocalization(o => o.ResourcesPath = \"Resources\");", "builder.Services.AddResx(\"Resources\");", "app.UseResources(\"Resources\");", "builder.Services.AddCulture(\"Resources\");"], "answer": 0, "explain": "Week 12, localization: Then UseRequestLocalization."},
  {"q": "What order do GitHub Actions run the slide 11 tasks in?", "options": ["Build, test, deploy", "Deploy, build, test", "Test, deploy, build", "Build, deploy, test"], "answer": 0, "explain": "Week 7, static web apps: Every push."},
  {"q": "Which line registers the SignalR services?", "options": ["builder.Services.AddSignalR();", "app.MapHub<ChatHub>(\"/chatHub\");", "app.UseSignalR();", "builder.Services.AddHub<ChatHub>();"], "answer": 0, "explain": "Week 7, SignalR: Before Build(); MapHub comes after."},
  {"q": "When does an EditForm's OnValidSubmit handler run?", "options": ["When the form is submitted and every rule passes", "On every submit", "When the page loads", "When any field changes"], "answer": 0, "explain": "Blazor: An empty required field blocks it."},
  {"q": "What does an MCP server offer to an AI model?", "options": ["Tools it can call", "GPUs", "Training data", "Container images"], "answer": 0, "explain": "AI: Week 9, MCP."},
  {"q": "Which Redis structure fits a game leaderboard?", "options": ["Sorted set", "List", "Hash", "Stream"], "answer": 0, "explain": "Week 13, caching: Sorted by score."},
  {"q": "For `service Greeter`, which class does the server's service inherit?", "options": ["Greeter.GreeterBase", "Greeter.GreeterClient", "IGreeter", "GreeterService"], "answer": 0, "explain": "Week 10, gRPC: Then it overrides each rpc."},
  {"q": "Which observability signal answers \"where did it happen?\"", "options": ["Traces", "Logs", "Metrics", "Health checks"], "answer": 0, "explain": "Week 9, Aspire: Logs: what; metrics: how often."},
  {"q": "Which does NOT belong in a unit test?", "options": ["Reading rows from a SQL Server database", "Testing one method", "Running in isolation", "One logical assert"], "answer": 0, "explain": "Week 12, TDD: External systems make it a different kind of test."},
  {"q": "Which object do all ML.NET operations start from?", "options": ["MLContext", "PredictionEngine", "ITransformer", "IDataView"], "answer": 0, "explain": "Week 11, ML.NET: `new MLContext(seed: 1)` in the lab."},
  {"q": "Which is a poor fit for a file-based app?", "options": ["A multi-project enterprise web application", "A CSV processor", "A teaching example", "A quick prototype"], "answer": 0, "explain": "Week 6, file-based apps: Slide 9's limitations."},
  {"q": "In chat.js, which call registers a function the server can call?", "options": ["connection.on(\"ReceiveMessage\", fn)", "connection.invoke(\"ReceiveMessage\", fn)", "connection.start(\"ReceiveMessage\")", "connection.build(\"ReceiveMessage\")"], "answer": 0, "explain": "Week 7, SignalR: on = listen; invoke = call the hub."},
  {"q": "Which HttpClient call does the edit page use to save an update?", "options": ["PutAsJsonAsync", "PostAsJsonAsync", "GetFromJsonAsync", "DeleteAsync"], "answer": 0, "explain": "Blazor: PUT updates, POST creates."},
  {"q": "With the Copilot SDK, which part does the SDK handle for you?", "options": ["Planning and tool invocation", "Defining your tools", "Processing the results", "Defining the agent's behaviour"], "answer": 0, "explain": "AI: Week 11, slide 4."},
  {"q": "Which Redis persistence option logs every write?", "options": ["AOF", "RDB", "Sentinel", "Cluster"], "answer": 0, "explain": "Week 13, caching: RDB takes periodic snapshots."},
  {"q": "Which line registers gRPC on the server?", "options": ["builder.Services.AddGrpc();", "builder.Services.AddGrpcClient<T>();", "builder.Services.AddProtobuf();", "app.UseGrpcClient();"], "answer": 0, "explain": "Week 10, gRPC: Then app.MapGrpcService<T>()."},
  {"q": "Which command starts the AppHost, its services and the dashboard together?", "options": ["aspire run", "docker compose up", "dotnet aspire start", "aspire deploy"], "answer": 0, "explain": "Week 9, Aspire: Slide 21."},
  {"q": "Which command turns `tool.cs` into a normal project with a .csproj?", "options": ["dotnet project convert tool.cs", "dotnet new project tool.cs", "dotnet build tool.cs --project", "dotnet publish tool.cs -o proj"], "answer": 0, "explain": "Week 6, file-based apps: The lab."},
  {"q": "A hub method must reply only to the client that called it. Which target?", "options": ["Clients.Caller", "Clients.All", "Clients.Others", "Clients.Users(\"Brady\")"], "answer": 0, "explain": "Week 7, SignalR: Slides 16 to 19."},
  {"q": "In Interactive Server mode, how do UI changes reach the browser?", "options": ["Over a SignalR connection", "As WebAssembly code", "By reloading the whole page", "Through a gRPC stream"], "answer": 0, "explain": "Blazor: Week 10, Blazor Server."},
  {"q": "Deploying with a fine-grained personal access token, which permission does it need?", "options": ["Copilot Requests", "Contents: write", "Administration", "Actions"], "answer": 0, "explain": "AI: Week 11, slide 15; kept in COPILOT_GITHUB_TOKEN."},
  {"q": "Which is NOT one of slide 11's typical SignalR applications?", "options": ["A report e-mailed once a night", "Dashboards", "Collaborative document editing", "Real-time gaming"], "answer": 0, "explain": "Week 7, SignalR: A nightly batch needs no open connection."},
  {"q": "What type does QuickGrid's `Items` parameter take?", "options": ["IQueryable<T>", "string", "DataTable", "Dictionary<int, T>"], "answer": 0, "explain": "Blazor: The WASM page converts its array with AsQueryable()."},
  {"q": "What does `connection.start()` return in the JavaScript client?", "options": ["A promise", "The connection id as a string", "A Hub object", "Nothing; it blocks until connected"], "answer": 0, "explain": "Week 7, SignalR: chat.js chains `.then(...)` to enable the Send button."},
  {"q": "A page has `@page \"/page2/{age}\"`. How does the component receive `age`?", "options": ["[Parameter] public string Age { get; set; }", "@inject string Age", "Request.Query[\"age\"]", "ViewBag.Age"], "answer": 0, "explain": "Blazor: Route values fill [Parameter] properties, matched without regard to case."},
  {"q": "Which tool does the lab use to copy signalr.js into wwwroot/lib?", "options": ["LibMan, from unpkg", "NuGet", "Docker", "dotnet ef"], "answer": 0, "explain": "Week 7, SignalR: `libman install @aspnet/signalr -p unpkg -d wwwroot/lib/signalr`."},
  {"q": "The hub runs `Clients.All.SendAsync(\"ReceiveMessage\", user, message)`. Which client code receives it?", "options": ["connection.on(\"ReceiveMessage\", function (user, message) { ... })", "connection.invoke(\"ReceiveMessage\", user, message)", "connection.on(\"SendMessage\", function (user, message) { ... })", "connection.start(\"ReceiveMessage\")"], "answer": 0, "explain": "Week 7, SignalR: The name in SendAsync matches the name in on()."}
]
```

## Part 3: 10 matching rows in two sets

```quiz
[
  {"type": "match", "q": "Match each item to what it does.", "pairs": [["Clients.Others", "everyone except the caller"], ["<NavLink>", "an anchor that highlights the current page"], ["SetVaryByQuery(\"category\")", "a separate output-cache entry per query value"], ["vary-by-user=\"true\"", "a separate <cache> entry per signed-in user"], ["repeated", "a list field in a .proto message"]], "explain": "SignalR, Blazor, output caching, Tag Helpers, gRPC."},
  {"type": "match", "q": "Match each term to its meaning.", "pairs": [["[Fact]", "a test method without parameters"], ["Label", "the column the model predicts"], ["Quantization", "storing a model at lower numerical precision"], ["ServiceDefaults", "logging, metrics, tracing and health checks"], ["expires-on", "the <cache> entry expires at a set DateTime"]], "explain": "TDD, ML.NET, AI, Aspire, Tag Helpers."}
]
```

## Part 4: the coding question

```quiz
[
  {"type": "free", "q": "Write an Interactive Server Blazor page at `/products` that injects `AppDbContext` (with `DbSet<Product> Products`; Product has Id, Name, Price) and shows the products in a QuickGrid with sortable Name and Price columns, 10 rows per page, and a paginator.", "model": "See the listing below.", "points": ["`@page \"/products\"` and `@rendermode InteractiveServer`", "`@using Microsoft.AspNetCore.Components.QuickGrid` (or in _Imports.razor)", "`@inject AppDbContext Db`", "`<QuickGrid Items=\"Db.Products\" Pagination=\"@pagination\">` (DbSet is IQueryable)", "`<PropertyColumn Property=\"@(p => p.Name)\" Sortable=\"true\" />` and Price", "`PaginationState pagination = new PaginationState { ItemsPerPage = 10 };`", "`<Paginator State=\"@pagination\" />`"], "rows": 12, "explain": "Week 10, Blazor Server and QuickGrid."}
]
```

### Model answer

```razor
@page "/products"
@rendermode InteractiveServer
@using Microsoft.AspNetCore.Components.QuickGrid
@inject AppDbContext Db

<h1>Products</h1>

<QuickGrid Items="Db.Products" Pagination="@pagination">
  <PropertyColumn Property="@(p => p.Name)" Sortable="true" />
  <PropertyColumn Property="@(p => p.Price)" Format="C" Sortable="true" />
</QuickGrid>
<Paginator State="@pagination" />

@code {
  PaginationState pagination = new PaginationState { ItemsPerPage = 10 };
}
```

Interactive Server Blazor runs next to the database, so the page can inject the context itself; a WebAssembly page would call a Web API instead.
