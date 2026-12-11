---
title: "Mock final B: 60 multiple choice, 10 matching rows and a coding question in the final's topic mix, one hour"
minutes: 60
---

A full-length practice final in the posted mix. Counting the matching rows, it has SignalR 11, Blazor 9, AI 7, Cache 6, gRPC 6, Aspire 6, TDD 5, ML.NET 5, file-based apps 5, Tag Helpers 4, localization 3 and static web apps 3. The questions are written for this paper. Some test facts the lesson quizzes also test, because the final will too. Set a 60-minute timer and answer from memory or your cheat sheet only. Do parts 1 to 3 first, then the code. Missed questions go to the review queue, and each explanation names the lesson to reread.

## Part 1: 30 multiple choice

```quiz
[
  {"q": "Slide 4 calls SignalR a series of abstractions around what?", "options": ["Methods of providing persistent HTTP connections", "SQL Server connections", "REST controllers", "Static file hosting"], "answer": 0, "explain": "Week 7, SignalR: Open source."},
  {"q": "How does Blazor WebAssembly run C# in the browser?", "options": ["A .NET (Mono) runtime compiled to WebAssembly loads your DLLs", "The C# is translated to JavaScript on the server", "A browser plug-in runs it", "It runs on the server and streams pixels"], "answer": 0, "explain": "Blazor: Week 7, slides 2 and 3."},
  {"q": "What does pruning do to a model?", "options": ["Removes redundant or less useful parameters", "Trains a student from a teacher", "Lowers numerical precision", "Adds more layers"], "answer": 0, "explain": "AI: Week 6."},
  {"q": "How does a minimal API endpoint use the named policy \"TimeCachePolicy\"?", "options": [".CacheOutput(\"TimeCachePolicy\")", "[OutputCache(\"TimeCachePolicy\")]", ".UseOutputCache(\"TimeCachePolicy\")", ".AddPolicy(\"TimeCachePolicy\")"], "answer": 0, "explain": "Week 13, caching: Declared with AddPolicy in AddOutputCache."},
  {"q": "How does slide 3 contrast gRPC with HTTP APIs?", "options": ["Contract first versus content first", "Human-readable versus binary", "Emphasises HTTP versus hides it", "JSON versus XML"], "answer": 0, "explain": "Week 10, gRPC: The proto is the contract."},
  {"q": "Which command installs the Aspire templates?", "options": ["dotnet new install Aspire.ProjectTemplates", "dotnet tool install aspire", "dotnet add package Aspire", "npm install aspire"], "answer": 0, "explain": "Week 9, Aspire: Week 9, slide 15."},
  {"q": "What is the first of Robert C. Martin's three laws?", "options": ["No production code until you have written a failing test", "Refactor before testing", "Write all tests at the end", "Never delete a test"], "answer": 0, "explain": "Week 12, TDD: Slide 5."},
  {"q": "In slide 5's workflow, what comes right after training?", "options": ["Evaluate", "Load data", "Save model", "Build pipeline"], "answer": 0, "explain": "Week 11, ML.NET: Load, build, train, evaluate, save, predict."},
  {"q": "Which file does a file-based app NOT have?", "options": ["A .csproj", "A .cs file", "A source line", "Top-level statements"], "answer": 0, "explain": "Week 6, file-based apps: Week 6."},
  {"q": "Where does the `<cache>` Tag Helper store its entries?", "options": ["IMemoryCache, in the web server's memory", "Redis", "The browser's localStorage", "SQL Server"], "answer": 0, "explain": "Week 13, Tag Helpers: Lost on restart."},
  {"q": "What is globalization?", "options": ["Designing an app to support different cultures", "Adapting an app to one culture", "Hosting in many regions", "Translating the database"], "answer": 0, "explain": "Week 12, localization: Slide 2."},
  {"q": "What does Azure Static Web Apps host?", "options": ["Static websites and single-page apps", "SQL databases", "Virtual machines", "Windows services"], "answer": 0, "explain": "Week 7, static web apps: Slide 3."},
  {"q": "Which SignalR transport uses one full-duplex connection?", "options": ["WebSockets", "Long Polling", "Forever Frames", "Server-Sent Events"], "answer": 0, "explain": "Week 7, SignalR: It is tried first."},
  {"q": "What does IL shaking do?", "options": ["Rebuilds referenced DLLs with only the code you call", "Encrypts the DLLs", "Compresses images", "Shuffles method order"], "answer": 0, "explain": "Blazor: Week 7, slide 5."},
  {"q": "Which SLM is from Microsoft?", "options": ["Phi-3.5-Mini-3.8B", "Llama3.2-1B", "Qwen2.5-1.5B", "GPT-5"], "answer": 0, "explain": "AI: Week 6, slide 6."},
  {"q": "How do you stop one controller action from being output-cached?", "options": ["[OutputCache(NoStore = true)]", "[OutputCache(Duration = 0)]", "[NoCache]", "[ResponseCache(Off)]"], "answer": 0, "explain": "Week 13, caching: Or policy.NoCache()."},
  {"q": "Which three NuGet packages does slide 4 list?", "options": ["Google.Protobuf, Grpc.Net.Client, Grpc.Tools", "Newtonsoft.Json, RestSharp, Polly", "Grpc.Core, Grpc.Json, Grpc.Web", "Microsoft.AspNetCore.SignalR, Protobuf, Swashbuckle"], "answer": 0, "explain": "Week 10, gRPC: The client project adds all three."},
  {"q": "Which template creates the four-project Aspire starter solution?", "options": ["dotnet new aspire-starter", "dotnet new aspire", "dotnet new apphost", "dotnet new webapp --aspire"], "answer": 0, "explain": "Week 9, Aspire: `dotnet new aspire` adds only AppHost and ServiceDefaults."},
  {"q": "Why must you see a new test fail first?", "options": ["Only then can you trust it when it passes", "xUnit skips tests that pass first", "It is faster", "It creates the class"], "answer": 0, "explain": "Week 12, TDD: Slide 6."},
  {"q": "Which regression trainer is best for non-linear relationships?", "options": ["FastTree", "OLS", "SDCA", "Poisson"], "answer": 0, "explain": "Week 11, ML.NET: Slide 8."},
  {"q": "What does `#:sdk Microsoft.NET.Sdk.Web` do?", "options": ["Makes the file a web app, so WebApplication is available", "Installs Visual Studio", "Publishes to Azure", "Adds a database"], "answer": 0, "explain": "Week 6, file-based apps: The one-file Web API."},
  {"q": "Which attribute keeps a separate `<cache>` entry for each ?search= value?", "options": ["vary-by-query=\"search\"", "vary-by-route=\"search\"", "vary-by-user=\"search\"", "expires-on=\"search\""], "answer": 0, "explain": "Week 13, Tag Helpers: Week 13."},
  {"q": "Which is slide 6's folder-style French resource path for HomeController?", "options": ["Resources/Controller/HomeController.fr.resx", "Resources/fr/HomeController.resx", "Controllers/HomeController.fr.cs", "Resources/HomeController.resx.fr"], "answer": 0, "explain": "Week 12, localization: Dot form: Resources/Controller.HomeController.fr.resx."},
  {"q": "Which is a built-in Static Web Apps feature?", "options": ["Free SSL certificates", "A managed SQL Server", "Unlimited server CPU", "Desktop app hosting"], "answer": 0, "explain": "Week 7, static web apps: Slide 3."},
  {"q": "You know every client supports only long polling. How do you skip negotiation?", "options": ["connection.start({ transport: 'longPolling' });", "connection.hub.logging = true;", "connection.invoke('longPolling');", "app.MapHub<ChatHub>(\"/longPolling\");"], "answer": 0, "explain": "Week 7, SignalR: Slide 14."},
  {"q": "A Blazor WebAssembly app needs data in SQL Server. How does it get it?", "options": ["It calls a Web API with HttpClient", "It opens a SqlConnection in the browser", "It uses EF Core in the component", "It reads the .mdf file"], "answer": 0, "explain": "Blazor: Midterm Q13's point."},
  {"q": "What address does the Ollama demo connect to?", "options": ["http://localhost:11434", "http://localhost:5272/v1/", "http://localhost:6379", "http://localhost:1433"], "answer": 0, "explain": "AI: 5272 is AI Toolkit; 6379 Redis; 1433 SQL Server."},
  {"q": "Which should NOT be output-cached?", "options": ["A shopping cart", "A product catalogue", "Documentation pages", "Public lookup data"], "answer": 0, "explain": "Week 13, caching: Slide 25."},
  {"q": "A browser opens the gRPC server's URL. What does it get?", "options": ["\"An HTTP/1.x request was sent to an HTTP/2 only endpoint\"", "The service's JSON", "A Swagger page", "The .proto file"], "answer": 0, "explain": "Week 10, gRPC: gRPC needs a gRPC client."},
  {"q": "Which AppHost line adds a Redis resource?", "options": ["builder.AddRedis(\"redis\");", "builder.Services.AddRedis();", "builder.AddProject<Redis>(\"redis\");", "builder.UseRedis(\"redis\");"], "answer": 0, "explain": "Week 9, Aspire: Slide 26."}
]
```

## Part 2: 30 more multiple choice

```quiz
[
  {"q": "What does `[Fact(Timeout=50)]` set?", "options": ["A maximum run time of 50 ms", "50 repetitions", "A 50-second delay", "Skip after 50 runs"], "answer": 0, "explain": "Week 12, TDD: Slide 9."},
  {"q": "Through what does ML.NET offer AutoML?", "options": ["The ML.NET CLI and Model Builder", "Only Python notebooks", "Azure Functions", "NuGet restore"], "answer": 0, "explain": "Week 11, ML.NET: Slide 12."},
  {"q": "What does a first line of `#!/usr/bin/env dotnet` allow?", "options": ["Running the .cs file directly on macOS or Linux", "Running on Windows only", "Compiling to JavaScript", "Skipping dotnet"], "answer": 0, "explain": "Week 6, file-based apps: After chmod +x."},
  {"q": "Which call lets validation messages be translated?", "options": ["AddDataAnnotationsLocalization()", "AddViewLocalization()", "AddLocalization()", "UseRequestLocalization()"], "answer": 0, "explain": "Week 12, localization: RazorInternational's Contact model."},
  {"q": "Which is a limitation of Azure Static Web Apps?", "options": ["Complex server-side logic needs APIs or App Service", "No custom domains", "No GitHub support", "No HTTPS"], "answer": 0, "explain": "Week 7, static web apps: Front-end focus."},
  {"q": "How do you see which transport a connection is using?", "options": ["Set connection.hub.logging = true and open the browser console", "Read appsettings.json", "Run dotnet signalr list", "Call Clients.Caller.transport()"], "answer": 0, "explain": "Week 7, SignalR: Slide 13."},
  {"q": "Where does `@using SchoolLibrary` go so every component can use Student?", "options": ["_Imports.razor", "Program.cs", "NavMenu.razor", "appsettings.json"], "answer": 0, "explain": "Blazor: Week 7, Blazor CRUD pages."},
  {"q": "In lab 9, what kind of Azure app hosts the MCP server?", "options": ["An Azure Functions app", "An Azure Static Web App", "A virtual machine", "An Azure SQL database"], "answer": 0, "explain": "AI: Week 9."},
  {"q": "What does Redis Sentinel provide?", "options": ["Failover", "Sharding", "Persistence", "Authentication"], "answer": 0, "explain": "Week 13, caching: Cluster provides sharding."},
  {"q": "How does the console client create its client object?", "options": ["new Greeter.GreeterClient(GrpcChannel.ForAddress(url))", "new Greeter.GreeterBase(url)", "new HttpClient(url).Greeter", "GrpcChannel.Create<Greeter>(url)"], "answer": 0, "explain": "Week 10, gRPC: Week 10, the lab."},
  {"q": "What does `.WaitFor(api)` do?", "options": ["Starts the project only after the API is running", "Waits for the user to log in", "Delays every request", "Retries the API forever"], "answer": 0, "explain": "Week 9, Aspire: The SoccerFIFA lab."},
  {"q": "Which assertion passes?", "code": "var months = new List<string> { \"April\", \"May\" };", "options": ["Assert.Contains(\"May\", months)", "Assert.DoesNotContain(\"May\", months)", "Assert.Empty(months)", "Assert.Null(months)"], "answer": 0, "explain": "Week 12, TDD: months holds April and May."},
  {"q": "R² is 0.95. What does that mean?", "options": ["The model explains most of the variation in the label", "Predictions are 0.95 units off", "95% of rows were used", "The model trained for 0.95 s"], "answer": 0, "explain": "Week 11, ML.NET: Near 1 is good."},
  {"q": "How does a file-based app reference a class library?", "options": ["#:project ./MyLibrary/MyLibrary.csproj", "#:package MyLibrary", "using project MyLibrary;", "#r MyLibrary.dll"], "answer": 0, "explain": "Week 6, file-based apps: Week 6, the lab."},
  {"q": "Which client call runs the hub's SendMessage method?", "options": ["connection.invoke(\"SendMessage\", user, message)", "connection.on(\"SendMessage\", user, message)", "connection.start(\"SendMessage\")", "Clients.All.SendAsync(\"SendMessage\")"], "answer": 0, "explain": "Week 7, SignalR: invoke calls the server."},
  {"q": "After saving, the add page returns to the list. Which call does that?", "options": ["NavManager.NavigateTo(\"/students\")", "Response.Redirect(\"/students\")", "return RedirectToPage(\"/students\")", "window.location = \"/students\""], "answer": 0, "explain": "Blazor: Injected NavigationManager."},
  {"q": "Which language is NOT in the Copilot SDK's list?", "options": ["PHP", "TypeScript", "Go", "Rust"], "answer": 0, "explain": "AI: TS, Python, .NET, Java, Go, Rust."},
  {"q": "What does `SETEX destination 10 \"Tokyo\"` do?", "options": ["Stores the value with a 10-second time to live", "Stores 10 copies", "Waits 10 seconds, then stores it", "Stores it in database 10"], "answer": 0, "explain": "Week 13, caching: TTL then counts down."},
  {"q": "An rpc needs no input. What does the proto do?", "options": ["Declares an empty message, such as `message Empty {}`, and takes that", "Leaves the parentheses empty", "Uses `void`", "Uses `null`"], "answer": 0, "explain": "Week 10, gRPC: Each rpc takes exactly one message."},
  {"q": "What does Aspire's service discovery remove?", "options": ["Hard-coded endpoints and ports", "The need for a database", "Logging", "HTTPS"], "answer": 0, "explain": "Week 9, Aspire: Call http://api instead."},
  {"q": "Which is one of slide 8's supported scenarios?", "options": ["CLI utilities", "Large multi-project solutions", "Enterprise-scale architectures", "Complex web apps"], "answer": 0, "explain": "Week 6, file-based apps: The others are limitations."},
  {"q": "A chat shows \"Ann is typing…\" to everyone but Ann. Which target does the hub use?", "options": ["Clients.Others", "Clients.All", "Clients.Caller", "Clients.Users(\"Ann\")"], "answer": 0, "explain": "Week 7, SignalR: Others excludes the caller."},
  {"q": "Which render mode sends plain HTML once, with no interactivity?", "options": ["Static Server", "Interactive Server", "Interactive WebAssembly", "Interactive Auto"], "answer": 0, "explain": "Blazor: An @onclick there does nothing."},
  {"q": "Which is a Copilot SDK best practice for tools?", "options": ["Keep each tool focused, like getStudentById()", "Write one doEverything() tool", "Leave descriptions empty", "Skip input validation"], "answer": 0, "explain": "AI: Slide 12."},
  {"q": "Which line makes ChatHub reachable at /chatHub?", "options": ["app.MapHub<ChatHub>(\"/chatHub\");", "builder.Services.AddSignalR(\"/chatHub\");", "app.UseHub(\"/chatHub\");", "app.MapGet(\"/chatHub\", ChatHub);"], "answer": 0, "explain": "Week 7, SignalR: After UseAuthorization."},
  {"q": "In a QuickGrid TemplateColumn, how do you refer to the row's item?", "options": ["@context", "@item", "@row", "this"], "answer": 0, "explain": "Blazor: Week 10."},
  {"q": "What does ChatHub inherit from?", "options": ["Hub", "Controller", "PageModel", "ComponentBase"], "answer": 0, "explain": "Week 7, SignalR: Hub manages connections, groups and messaging."},
  {"q": "An exception is thrown in a Blazor WebAssembly app. What happens?", "options": ["It becomes a JavaScript error in the console and the app keeps running", "The browser tab crashes", "The server restarts", "The page reloads"], "answer": 0, "explain": "Blazor: Slide 9."},
  {"q": "Why does chat.js replace &, < and > in each message before showing it?", "options": ["So a script typed into the chat is shown as text, not run", "To compress the message", "Because SignalR rejects those characters", "To translate the message"], "answer": 0, "explain": "Week 7, SignalR: HTML encoding."},
  {"q": "In DevTools, what is the first SignalR request the page makes?", "options": ["negotiate", "chatHub?id=…", "signalr/hubs", "websocket"], "answer": 0, "explain": "Week 7, SignalR: Its reply lists availableTransports."}
]
```

## Part 3: 10 matching rows in two sets

```quiz
[
  {"type": "match", "q": "Match each item to what it does.", "pairs": [["Clients.Users(\"Brady\")", "only the named user receives it"], ["@rendermode InteractiveServer", "the component runs on the server and stays interactive"], ["Redis hash", "a user profile of field-value pairs"], ["expires-after", "a TimeSpan after the <cache> entry was stored"], ["ServerCallContext", "the second parameter of every gRPC server override"]], "explain": "SignalR, Blazor, Redis, Tag Helpers, gRPC."},
  {"type": "match", "q": "Match each term to its meaning.", "pairs": [["Red", "write a test that fails"], ["Score", "the model's raw output"], ["MCP", "a protocol that exposes tools to AI models"], ["Aspire dashboard", "traces, logs and health of every service in one view"], ["priority=\"@CacheItemPriority.Low\"", "drop this <cache> entry first when memory is low"]], "explain": "TDD, ML.NET, AI, Aspire, Tag Helpers."}
]
```

## Part 4: the coding question

```quiz
[
  {"type": "free", "q": "`StudentRemote` is a gRPC service (from week 10) with `rpc RetrieveAllStudents (Empty) returns (StudentList);` and StudentModel fields studentId, firstName, lastName. Write the Program.cs line that registers its client for injection at `http://localhost:5099`, and an Interactive Server Blazor page at `/students` that loads every student when the page loads and lists their names.", "model": "See the listing below.", "points": ["`builder.Services.AddGrpcClient<StudentRemote.StudentRemoteClient>(o => o.Address = new Uri(\"http://localhost:5099\"));`", "package Grpc.Net.ClientFactory; proto copied with GrpcServices=\"Client\"", "`@page \"/students\"` and `@rendermode InteractiveServer`", "`@inject StudentRemote.StudentRemoteClient grpcClient`", "`OnInitializedAsync` awaits `RetrieveAllStudentsAsync(new Empty())`", "`students = reply.Items.ToList();` then `@foreach` with FirstName LastName"], "rows": 12, "explain": "Week 10, the Blazor gRPC client lab."}
]
```

### Model answer

```csharp
// Program.cs (package Grpc.Net.ClientFactory)
builder.Services.AddGrpcClient<StudentRemote.StudentRemoteClient>(options => {
  options.Address = new Uri("http://localhost:5099");
});
```

```razor
@page "/students"
@rendermode InteractiveServer
@inject StudentRemote.StudentRemoteClient grpcClient

<h1>Students</h1>
@if (students == null) {
  <p><em>Loading...</em></p>
} else {
  <ul>
    @foreach (var s in students) {
      <li>@s.StudentId @s.FirstName @s.LastName</li>
    }
  </ul>
}

@code {
  List<StudentModel>? students;
  protected override async Task OnInitializedAsync() {
    var reply = await grpcClient.RetrieveAllStudentsAsync(new Empty());
    students = reply.Items.ToList();
  }
}
```

Proto fields are camelCase and the generated C# is PascalCase, so `firstName` is read as `FirstName`. Under Aspire the address becomes `http://backend`.
