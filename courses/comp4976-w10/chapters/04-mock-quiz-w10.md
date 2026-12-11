---
title: "Mock quiz, week 10: 6 gRPC and 4 Blazor questions, and two gRPC coding questions"
minutes: 25
---

The final gives **gRPC 6** of its 70 questions. Blazor's 9 are split between weeks 7 and 10; 4 of them are here. Allow about 9 minutes.

## gRPC: 6

```quiz
[
  { "q": "Which statement about gRPC is false?", "options": ["Its messages are human-readable JSON", "It uses HTTP/2", "It is contract first", "It is a CNCF project"], "answer": 0, "explain": "Content is binary Protobuf." },
  { "q": "Which is the correct proto syntax for a method?", "options": ["`rpc SayHello (HelloRequest) returns (HelloReply);`", "`method SayHello(HelloRequest): HelloReply;`", "`rpc SayHello returns HelloReply (HelloRequest);`", "`public HelloReply SayHello(HelloRequest r);`"], "answer": 0, "explain": "Inside a `service` block." },
  { "q": "Which package compiles .proto files into C# during the build?", "options": ["Grpc.Tools", "Google.Protobuf", "Grpc.Net.Client", "Grpc.Net.ClientFactory"], "answer": 0, "explain": "Google.Protobuf holds the message runtime; Grpc.Net.Client holds GrpcChannel." },
  { "q": "A client calls `GetStudentInfoAsync` and gets `Unimplemented`. The server has the StudentsService class. What is most likely missing?", "options": ["`app.MapGrpcService<StudentsService>();`", "`builder.Services.AddControllers();`", "`app.UseCors();`", "`[ApiController]` on the class"], "answer": 0, "explain": "An unmapped service is not reachable." },
  { "q": "Server and client both have students.proto. What must differ between them?", "options": ["`csharp_namespace` and the `GrpcServices` value", "The field numbers", "The rpc names", "The message names"], "answer": 0, "explain": "Field numbers and types decide how the binary decodes, and the package, service and rpc names form the call path, so those must match." },
  { "type": "match", "q": "Match each line to its project.", "pairs": [["`builder.Services.AddGrpc();`", "server Program.cs"], ["`GrpcChannel.ForAddress(...)`", "console client Program.cs"], ["`<Protobuf ... GrpcServices=\"Server\" />`", "server csproj"], ["`AddGrpcClient<StudentRemote.StudentRemoteClient>`", "Blazor client Program.cs"]], "explain": "Lessons: the gRPC lab and Blazor Server." }
]
```

## Blazor: 4

```quiz
[
  { "q": "Which render mode keeps all component code on the server and sends UI diffs over SignalR?", "options": ["Interactive Server", "Interactive WebAssembly", "Static Server", "Interactive Auto, after the bundle downloads"], "answer": 0, "explain": "Render location: server." },
  { "q": "Which command creates a Blazor app with server interactivity?", "options": ["`dotnet new blazor -int Server -o MyApp`", "`dotnet new blazorwasm -o MyApp`", "`dotnet new grpc -o MyApp`", "`dotnet new blazor --wasm`"], "answer": 0, "explain": "The lab's command." },
  { "q": "What does this produce?", "code": "GridSort<Student>.ByAscending(_ => _.FirstName)\n                 .ThenAscending(_ => _.LastName)", "options": ["A sort for a TemplateColumn: by first name, then last name", "A filter on first names", "Two separate grids", "A pagination state"], "answer": 0, "explain": "Passed as `SortBy`." },
  { "q": "After `dotnet scaffold`, what must you add yourself so users can reach the Students pages?", "options": ["A `NavLink` to `students` in NavMenu.razor", "A controller", "A `<Router>`", "A gRPC service"], "answer": 0, "explain": "The walkthrough's last step." }
]
```

## Coding question 1: a gRPC service from the contract up

```quiz
[
  { "type": "free", "q": "Write a proto with a service `Calculator` and an rpc `Add` that takes two `int32` values `a` and `b` and returns their `int32` sum. Then write the server class that implements it, and the Program.cs lines that register gRPC and map the service.", "model": "See the listing below.", "points": ["`message AddRequest { int32 a = 1; int32 b = 2; }` and `message AddReply { int32 sum = 1; }`", "`service Calculator { rpc Add (AddRequest) returns (AddReply); }`", "`class CalculatorService : Calculator.CalculatorBase`", "`public override Task<AddReply> Add(AddRequest request, ServerCallContext context)`", "returns `Task.FromResult(new AddReply { Sum = request.A + request.B })`", "`builder.Services.AddGrpc()` and `app.MapGrpcService<CalculatorService>()`"], "rows": 12, "explain": "The same pattern as greet.proto and GreeterService." }
]
```

### Model answer

```proto
syntax = "proto3";
option csharp_namespace = "GrpcCalc";
package calc;

service Calculator {
  rpc Add (AddRequest) returns (AddReply);
}
message AddRequest { int32 a = 1; int32 b = 2; }   // one message in
message AddReply   { int32 sum = 1; }              // one message out
```

```csharp
// Services/CalculatorService.cs
using Grpc.Core;
public class CalculatorService : Calculator.CalculatorBase {
  public override Task<AddReply> Add(AddRequest request, ServerCallContext context) {
    return Task.FromResult(new AddReply { Sum = request.A + request.B });
  }
}

// Program.cs
builder.Services.AddGrpc();
var app = builder.Build();
app.MapGrpcService<CalculatorService>();
```

## Coding question 2: the console client

```quiz
[
  { "type": "free", "q": "The proto above is copied into a console app. Write the csproj item that generates the client, and the Program.cs that connects to `http://localhost:5285`, calls `Add` with 2 and 3, and prints the sum.", "model": "See the listing below.", "points": ["`<Protobuf Include=\"Protos\\calc.proto\" GrpcServices=\"Client\" />`", "`using var channel = GrpcChannel.ForAddress(\"http://localhost:5285\");`", "`var client = new Calculator.CalculatorClient(channel);`", "`var reply = await client.AddAsync(new AddRequest { A = 2, B = 3 });`", "`Console.WriteLine(reply.Sum);` prints 5"], "rows": 8, "explain": "The lab's GrpcStudentsClient pattern." }
]
```

### Model answer

```xml
<ItemGroup>
  <Protobuf Include="Protos\calc.proto" GrpcServices="Client" />
</ItemGroup>
```

```csharp
using Grpc.Net.Client;
using GrpcCalc;          // or the client's own csharp_namespace

using var channel = GrpcChannel.ForAddress("http://localhost:5285");
var client = new Calculator.CalculatorClient(channel);
var reply = await client.AddAsync(new AddRequest { A = 2, B = 3 });
Console.WriteLine(reply.Sum);   // 5
```
