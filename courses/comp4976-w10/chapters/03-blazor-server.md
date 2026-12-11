---
title: "Interactive Server Blazor runs components on the server and updates the browser over SignalR, so it can use EF Core and gRPC directly"
minutes: 16
---

Blazor has **9 of the final's 70 questions**. Week 7 covered Blazor WebAssembly; this lesson adds the server-side render mode, scaffolded CRUD pages, more QuickGrid, and the lab that makes Blazor a gRPC client.

## The components run on the server

![Browser (client) ↔ SignalR (real-time communication) ↔ dotnet.exe hosting ASP.NET Core with Blazor (UI and components) ↔ EF Core (data access, queries and updates) ↔ SQLite DB (Scaffold Interactive-Server Blazor CRUD pages, architecture)](courses/comp4976-w10/figures/blazor-server-architecture.png)

The walkthrough: *ASP.NET Core hosts the server-side app and sets up SignalR endpoints where clients connect. SignalR is responsible for updating the DOM on the client with any changes. The Blazor application on the server connects directly to the database using Entity Framework Core.*

Compare week 7. WebAssembly Blazor runs in the browser and must call a Web API for data (midterm Q13: it cannot talk to a database directly). Interactive Server Blazor runs next to the database, so a component can inject `SchoolDbContext` itself. A button click travels to the server over the SignalR connection, the C# handler runs there, and only the changed HTML goes back.

## Four render modes

| Name | Description | Render location | Interactive |
|---|---|---|---|
| Static Server | static server-side rendering (static SSR) | Server | ✗ |
| Interactive Server | interactive SSR using Blazor Server | Server | ✓ |
| Interactive WebAssembly | client-side rendering (CSR) using Blazor WebAssembly | Client | ✓ |
| Interactive Auto | Interactive Server first, then CSR on later visits once the Blazor bundle has downloaded | Server, then client | ✓ |

The mode is set with the **`@rendermode`** directive, on a component's definition or on one instance:

```razor
@rendermode InteractiveServer              @* top of a .razor page *@
<Dialog @rendermode="InteractiveServer" /> @* one instance *@
```

Static Server pages render once and send plain HTML: an `@onclick` there does nothing. Each template picks a default: `dotnet new blazor -int Server -o MyApp` makes a server-interactive app.

## Scaffolding writes the CRUD pages

The walkthrough builds BlazorEF with the same `Student` model, `SchoolDbContext`, connection string and migration as the gRPC server, then:

```bash
dotnet new blazor -o BlazorEF
dotnet tool install --global dotnet-ef
dotnet ef migrations add M1 -o Data/Migrations
dotnet tool install --global Microsoft.dotnet-scaffold
dotnet scaffold          # choose Blazor CRUD, the Student model, SchoolDbContext
```

The tool adds Create, Delete, Details, Edit and Index components for students; Index uses QuickGrid. Two clean-ups: delete the extra `"SchoolDbContext": "Data Source=SchoolDbContext.db"` connection string it adds, and add a menu entry to `Components/Layout/NavMenu.razor`:

```razor
<div class="nav-item px-3">
  <NavLink class="nav-link" href="students">
    <span class="bi bi-list-nested-nav-menu" aria-hidden="true"></span> Students
  </NavLink>
</div>
```

`context.Database.Migrate()` in a scope before `app.Run()` creates `college.db` and the seed rows at start-up, as in the gRPC server.

## QuickGrid: pagination, template columns, custom sort

The BlazorServer_QuickGrid notes use 46 sample students:

```razor
<QuickGrid Items="@students" Pagination="@pagination">
  <PropertyColumn Property="@(_ => _.Id)" Sortable="true" />
  <TemplateColumn Title="Name" SortBy="@sortByName">
    <strong>@context.FirstName @context.LastName</strong>
  </TemplateColumn>
  <PropertyColumn Property="@(_ => _.School)" Sortable="true" />
</QuickGrid>
<Paginator State="@pagination" />

@code {
  IQueryable<Student> students = Student.GetStudents();
  PaginationState pagination = new PaginationState { ItemsPerPage = 10 };
  GridSort<Student> sortByName = GridSort<Student>
      .ByAscending(_ => _.FirstName).ThenAscending(_ => _.LastName);
}
```

- **`PropertyColumn`** shows one property; `Sortable="true"` sorts on a header click.
- **`TemplateColumn`** shows any markup; **`@context`** is the row's item. It is not sortable until you give it **`SortBy`** with a **`GridSort<T>`**.
- **`PaginationState { ItemsPerPage = 10 }`** plus **`<Paginator State=...>`** splits 46 rows into 5 pages (10, 10, 10, 10, 6). The paginator can go above or below the grid. Week 7's older sample writes `Value=` for the same attribute.

## The lab: Blazor Server as the gRPC client

The week 10 lab builds a server-side Blazor app that lists, adds, updates and deletes students through the gRPC service:

```bash
dotnet new blazor -int Server -o BlazorGrpcClient
dotnet add package Grpc.Net.ClientFactory
```

```csharp
// Program.cs: register the generated client for injection
builder.Services.AddGrpcClient<StudentRemote.StudentRemoteClient>(options => {
  options.Address = new Uri("http://localhost:5099");
});
```

```razor
@page "/students"
@rendermode InteractiveServer
@inject StudentRemote.StudentRemoteClient grpcClient

@code {
  List<StudentModel> students = new();
  protected override async Task OnInitializedAsync() {
    var reply = await grpcClient.RetrieveAllStudentsAsync(new Empty());
    students = reply.Items.ToList();
  }
}
```

**`AddGrpcClient<T>`** replaces the hand-built `GrpcChannel` of the console client. The lab runs both projects under **.NET Aspire**: the AppHost adds the gRPC project as `"backend"` and the Blazor project `.WithReference(grpc)`, so the address becomes `new Uri("http://backend")` and service discovery supplies the real port.

```quiz
[
  { "q": "In Interactive Server Blazor, how do UI changes reach the browser?", "options": ["Over a SignalR connection", "By downloading .NET to the browser", "By full page reloads only", "Through gRPC"], "answer": 0, "explain": "SignalR updates the DOM with the changes." },
  { "q": "Why can Interactive Server Blazor use EF Core directly when WebAssembly Blazor cannot?", "options": ["Its components run on the server, next to the database", "It uses a faster browser", "EF Core is compiled to WebAssembly", "It disables security"], "answer": 0, "explain": "WASM runs in the browser and must call an API." },
  { "q": "Which render mode renders on the server first, then switches to WebAssembly once the bundle is downloaded?", "options": ["Interactive Auto", "Interactive Server", "Static Server", "Interactive WebAssembly"], "answer": 0, "explain": "Render location: server, then client." },
  { "q": "Which render mode is not interactive?", "options": ["Static Server", "Interactive Server", "Interactive Auto", "Interactive WebAssembly"], "answer": 0, "explain": "Static SSR sends plain HTML." },
  { "q": "Which directive sets a component's render mode?", "options": ["`@rendermode InteractiveServer`", "`@page InteractiveServer`", "`@mode server`", "`@inject InteractiveServer`"], "answer": 0, "explain": "Or `@rendermode=\"InteractiveServer\"` on an instance." },
  { "q": "Which command runs the scaffolding tool for CRUD pages?", "options": ["`dotnet scaffold`", "`dotnet new crud`", "`dotnet ef scaffold pages`", "`dotnet blazor generate`"], "answer": 0, "explain": "After `dotnet tool install --global Microsoft.dotnet-scaffold`." },
  { "q": "Inside a QuickGrid `TemplateColumn`, what refers to the current row?", "options": ["`@context`", "`@item`", "`@row`", "`@this`"], "answer": 0, "explain": "`@context.FirstName @context.LastName`." },
  { "q": "How is a `TemplateColumn` made sortable?", "options": ["Give it `SortBy` with a `GridSort<T>`", "Add `Sortable=\"true\"` only", "It sorts automatically", "It can never be sorted"], "answer": 0, "explain": "`GridSort<Student>.ByAscending(...).ThenAscending(...)`." },
  { "q": "A grid has 46 rows and `ItemsPerPage = 10`. How many pages does the Paginator show?", "options": ["5", "4", "10", "46"], "answer": 0, "explain": "Four full pages and one of 6." },
  { "q": "Which call registers the generated gRPC client for injection into Blazor components?", "options": ["`builder.Services.AddGrpcClient<StudentRemote.StudentRemoteClient>(...)`", "`builder.Services.AddGrpc()`", "`app.MapGrpcService<StudentRemoteClient>()`", "`builder.Services.AddHttpClient<StudentRemote>()`"], "answer": 0, "explain": "From the Grpc.Net.ClientFactory package." },
  { "type": "match", "q": "Match each QuickGrid piece to its job.", "pairs": [["`PropertyColumn`", "shows one property"], ["`TemplateColumn`", "shows custom markup per row"], ["`PaginationState`", "holds ItemsPerPage"], ["`Paginator`", "the page-switching control"]], "explain": "BlazorServer_QuickGrid notes." }
]
```
