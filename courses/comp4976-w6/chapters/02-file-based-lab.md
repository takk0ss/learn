---
title: "The file-based apps lab: #!, #:package, #:property, #:project and #:sdk directives, a one-file Web API, and build, publish and convert"
minutes: 15
---

## Directives go at the top of the file

Every setting a `.csproj` would hold becomes a `#:` line before the code:

| Directive | Replaces | Lab example |
|---|---|---|
| `#:package Name@version` | `<PackageReference>` | `#:package Spectre.Console@0.49.1` |
| `#:property Name=Value` | any MSBuild property | `#:property TargetFramework=net9.0`, `#:property LangVersion=preview` |
| `#:project path` | `<ProjectReference>` | `#:project ./MyLibrary/MyLibrary.csproj` |
| `#:sdk Name` | the `Sdk=` attribute | `#:sdk Microsoft.NET.Sdk.Web` |
| `#!/usr/bin/env dotnet` | nothing; a Unix "shebang" | makes the file directly executable |

## Example 2: run the .cs file itself on Mac or Linux

```csharp
#!/usr/bin/env dotnet
var name = args.Length > 0 ? args[0] : "World";
Console.WriteLine($"Hello, {name}!");
```

```bash
chmod +x HelloDevs.cs     # mark it executable
ls -l HelloDevs.cs        # -rwxr-xr-x ... HelloDevs.cs
./HelloDevs.cs            # Hello, World!
./HelloDevs.cs Ann        # Hello, Ann!
```

The first line tells the shell to run the file with `dotnet`. It works **only on macOS and Linux**. A copy without the `.cs` extension runs the same way. Top-level code still receives `args`. In VS Code, the C# Dev Kit setting *Projects: Enable File Based Programs* (preview) turns on editing and debugging support.

## Example 4: reference a class library

```bash
dotnet new classlib -o MyLibrary     # contains a Person record
```

```csharp
#:project ./MyLibrary/MyLibrary.csproj
using MyLibrary;

var person = new Person { FirstName = "John", LastName = "Doe",
                          DateOfBirth = new DateTime(1990, 1, 1) };
Console.WriteLine($"Name: {person.FirstName} {person.LastName}");
```

The EF_FileBased demo combines everything: `#:package` lines for Spectre.Console and EF Core SQLite, `#:project ./NwLib/NwLib.csproj` for the Northwind entity classes, then `NorthwindContext context = new();` and a Spectre table of `context.Categories.ToList()`.

## A minimal Web API in one file

```csharp
#!/usr/bin/env dotnet
#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.AspNetCore.OpenApi@10.0.0
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);
builder.Services.ConfigureHttpJsonOptions(options => {
  options.SerializerOptions.TypeInfoResolverChain.Insert(0, AppJsonSerializerContext.Default);
});
var settingsFile = $"{builder.Environment.ApplicationName}.appsettings.json";
builder.Configuration.AddJsonFile(settingsFile, optional: true, reloadOnChange: true);
builder.Services.AddOpenApi();

var app = builder.Build();
app.MapGet("/", () => new HelloResponse { Message = "Hello, World!" });
app.Run();

[JsonSerializable(typeof(HelloResponse))]
internal partial class AppJsonSerializerContext : JsonSerializerContext { }

public record HelloResponse { public string Message { get; init; } = string.Empty; }
```

- **`#:sdk Microsoft.NET.Sdk.Web`** makes it a web app, so `WebApplication` is available.
- Two side files share the app's name: **`webapi.appsettings.json`** plays appsettings.json, and **`webapi.run.json`** plays launchSettings.json. The run log shows *Using launch settings from .../Webapi.run.json*, then *Now listening on: http://localhost:5145*.
- The `JsonSerializerContext` lets the JSON serializer work without reflection: file-based apps are published with native AOT by default. The EF demo opts out with `#:property PublishAot=false`.

Browsing to `http://localhost:5145/` returns `{"message":"Hello, World!"}`.

## Build, publish, convert

```bash
dotnet restore Webapi.cs        # the usual commands take the file name
dotnet build Webapi.cs
dotnet clean Webapi.cs
dotnet publish Webapi.cs        # output in artifacts/Webapi
./artifacts/Webapi/Webapi
dotnet project convert webapi.cs -o ../DemoWebAPI   # becomes a .csproj project
```

```quiz
[
  { "q": "Which line adds the Spectre.Console package to a .NET 10 file-based app?", "options": ["`#:package Spectre.Console@0.49.1`", "`#:project Spectre.Console`", "`using package Spectre.Console;`", "`#:sdk Spectre.Console`"], "answer": 0, "explain": "Name@version." },
  { "q": "What does `#!/usr/bin/env dotnet` on the first line allow?", "options": ["Running the file directly as `./app.cs` on macOS or Linux", "Running on Windows without .NET", "Using preview language features", "Targeting .NET 9"], "answer": 0, "explain": "After `chmod +x`." },
  { "q": "Which directive sets an MSBuild property such as TargetFramework?", "options": ["`#:property`", "`#:package`", "`#:sdk`", "`#:define`"], "answer": 0, "explain": "`#:property TargetFramework=net9.0`." },
  { "q": "Which directive makes a file-based app a web app?", "options": ["`#:sdk Microsoft.NET.Sdk.Web`", "`#:package Microsoft.AspNetCore`", "`#:property Web=true`", "`#!/usr/bin/env aspnet`"], "answer": 0, "explain": "The lab's WebApi.cs." },
  { "q": "In the file-based Web API, what does `webapi.run.json` replace?", "options": ["launchSettings.json", "appsettings.json", "the .csproj", "Program.cs"], "answer": 0, "explain": "It holds the profiles and applicationUrl." },
  { "q": "How do you reference a class library from a file-based app?", "options": ["`#:project ./MyLibrary/MyLibrary.csproj`", "`#:package MyLibrary`", "`dotnet add reference` only", "It is not possible"], "answer": 0, "explain": "Example 4." },
  { "q": "Which command turns webapi.cs into a traditional project?", "options": ["`dotnet project convert webapi.cs -o ../DemoWebAPI`", "`dotnet new project webapi.cs`", "`dotnet publish --project webapi.cs`", "`dotnet migrate webapi.cs`"], "answer": 0, "explain": "The script's last step." },
  { "type": "match", "q": "Match each directive to what it replaces in a .csproj.", "pairs": [["`#:package`", "PackageReference"], ["`#:project`", "ProjectReference"], ["`#:sdk`", "the Sdk attribute"], ["`#:property`", "a PropertyGroup entry"]], "explain": "Table at the top." }
]
```
