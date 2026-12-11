---
title: "The gRPC lab: a server that maps StudentsService over SQLite, and a console client that copies the proto and calls it"
minutes: 18
---

## Two projects: a grpc server and a console client

```bash
dotnet new sln
dotnet new grpc -o GrpcStudentsServer          # the server template
cd GrpcStudentsServer
dotnet add package Microsoft.EntityFrameworkCore.Sqlite
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet add package Grpc.Tools
cd ..
dotnet new console -o GrpcStudentsClient       # the client is a plain console app
cd GrpcStudentsClient
dotnet add package Google.Protobuf             # message types
dotnet add package Grpc.Net.Client             # GrpcChannel
dotnet add package Grpc.Tools                  # compiles .proto into C#
```

The server template already references **Grpc.AspNetCore**. Both projects get `dotnet sln add`.

## The server: proto, generated base class, override

The csproj tells Grpc.Tools to generate **server** code from each proto:

```xml
<ItemGroup>
  <Protobuf Include="Protos\greet.proto" GrpcServices="Server" />
  <Protobuf Include="Protos\students.proto" GrpcServices="Server" />
</ItemGroup>
```

For `service Greeter`, the build generates an abstract class **`Greeter.GreeterBase`** in `GreetGrpc.cs`, regenerated on every build. The service inherits it and **overrides** each rpc:

```csharp
public class GreeterService : Greeter.GreeterBase {
  public override Task<HelloReply> SayHello(HelloRequest request,
                                            ServerCallContext context) {
    return Task.FromResult(new HelloReply {
      Message = "Hello " + request.Name          // proto 'name' → C# Name
    });
  }
}
```

Every override has the same shape: **the request message, plus a `ServerCallContext`**, returning **`Task<ReplyMessage>`**.

Program.cs registers gRPC and maps each service:

```csharp
builder.Services.AddGrpc();
builder.Services.AddDbContext<SchoolDbContext>(options =>
    options.UseSqlite(connectionString!));
var app = builder.Build();
app.MapGrpcService<GreeterService>();
app.MapGrpcService<StudentsService>();
```

## students.proto: five rpcs for CRUD

```proto
service StudentRemote {
  rpc GetStudentInfo (StudentLookupModel) returns (StudentModel);
  rpc InsertStudent (StudentModel) returns (Reply);
  rpc UpdateStudent (StudentModel) returns (Reply);
  rpc DeleteStudent (StudentLookupModel) returns (Reply);
  rpc RetrieveAllStudents (Empty) returns (StudentList);
}
message Reply { string result = 1; bool isOk = 2; }
message Empty {}
message StudentLookupModel { int32 studentId = 1; }
message StudentModel {
  int32 studentId = 1; string firstName = 2; string lastName = 3;
  string school = 4;   string gender = 5;    optional string dateOfBirth = 6;
}
message StudentList { repeated StudentModel items = 1; }
```

Protobuf has no date type in this lab, so the `DateOnly` birth date travels as a `"yyyy-MM-dd"` string.

`StudentsService : StudentRemote.StudentRemoteBase` gets the `SchoolDbContext` by constructor injection. `GetStudentInfo` copies an entity into the message:

```csharp
public override Task<StudentModel> GetStudentInfo(StudentLookupModel request,
                                                  ServerCallContext context) {
  StudentModel output = new StudentModel();
  var c = _context.Students!.Find(request.StudentId);
  if (c != null) {
    output.StudentId = c.StudentId;
    output.FirstName = c.FirstName;
    // ... LastName, School, Gender, DateOfBirth as "yyyy-MM-dd"
  }
  return Task.FromResult(output);
}
```

The write methods return a **`Reply`**. `InsertStudent` returns `IsOk = false` and *"Student {first} {last} already exists."* if `Find` succeeds; otherwise it adds the student, calls `SaveChanges()`, and returns `IsOk = true`. `UpdateStudent` and `DeleteStudent` return `IsOk = false` when `Find` returns null. `RetrieveAllStudents` builds a list and calls **`list.Items.AddRange(studentList)`**: a `repeated` field is a read-only collection property, filled with `Add` or `AddRange`, never assigned.

## The client copies the proto

The client gets the contract by **copying the Protos folder**, then changing one line and the csproj:

```proto
option csharp_namespace = "GrpcStudentsClient";   // the client's namespace
```

```xml
<Protobuf Include="Protos\students.proto" GrpcServices="Client" />
```

`GrpcServices="Client"` generates **`StudentRemote.StudentRemoteClient`** instead of the base class. Program.cs:

```csharp
// The port number must match the port of the gRPC server.
using var channel = GrpcChannel.ForAddress("http://localhost:5285");
var sClient = new StudentRemote.StudentRemoteClient(channel);

var sReply = await sClient.GetStudentInfoAsync(
    new StudentLookupModel { StudentId = 3 });
Console.WriteLine($"Name = {sReply.FirstName} {sReply.LastName}");

var all = sClient.RetrieveAllStudents(new Empty());   // synchronous form
foreach (var item in all.Items)
  Console.WriteLine($"{item.StudentId} {item.FirstName} {item.LastName}");
```

Each rpc is generated twice: **`GetStudentInfo`** (blocking) and **`GetStudentInfoAsync`** (awaitable). The greeter version prints `Greeting: Hello Jane Bond`.

| Step | Server | Client |
|---|---|---|
| Proto | written here | copied, namespace changed |
| csproj | `GrpcServices="Server"` | `GrpcServices="Client"` |
| Generated | `StudentRemote.StudentRemoteBase` | `StudentRemote.StudentRemoteClient` |
| Code | `override` each rpc | `GrpcChannel.ForAddress(...)`, then call |
| Program.cs | `AddGrpc()`, `MapGrpcService<T>()` | none needed |

Run the server first, then the client.

```quiz
[
  { "q": "Which template creates the gRPC server project?", "options": ["`dotnet new grpc`", "`dotnet new webapi --grpc`", "`dotnet new protobuf`", "`dotnet new console`"], "answer": 0, "explain": "The client is `dotnet new console`." },
  { "q": "What does the server's `GreeterService` inherit from?", "options": ["`Greeter.GreeterBase`", "`ControllerBase`", "`Hub`", "`Greeter.GreeterClient`"], "answer": 0, "explain": "Generated from `service Greeter`." },
  { "q": "Which line makes a gRPC service reachable on the server?", "options": ["`app.MapGrpcService<StudentsService>();`", "`app.MapControllers();`", "`app.MapHub<StudentsService>(\"/students\");`", "`builder.Services.AddScoped<StudentsService>();`"], "answer": 0, "explain": "After `builder.Services.AddGrpc()`." },
  { "q": "What are the parameters of a gRPC override such as `SayHello`?", "options": ["The request message and a `ServerCallContext`", "An `HttpContext` only", "A JSON string", "The channel and the client"], "answer": 0, "explain": "It returns `Task<HelloReply>`." },
  { "q": "How does the client project get the service contract?", "options": ["Copy the Protos folder and change `csharp_namespace`", "Download it from /swagger", "Add a project reference to the server", "Call `GetContractAsync()`"], "answer": 0, "explain": "Then reference it with `GrpcServices=\"Client\"`." },
  { "q": "Which csproj attribute generates a client class from a proto?", "options": ["`GrpcServices=\"Client\"`", "`GrpcServices=\"Server\"`", "`Generate=\"Client\"`", "`Role=\"Consumer\"`"], "answer": 0, "explain": "The server uses `\"Server\"`." },
  { "q": "Which line creates the client's connection?", "options": ["`GrpcChannel.ForAddress(\"http://localhost:5285\")`", "`new HttpClient(\"http://localhost:5285\")`", "`new HubConnectionBuilder().withUrl(...)`", "`Grpc.Connect(5285)`"], "answer": 0, "explain": "The port must match the server's." },
  { "q": "`RetrieveAllStudents` takes no input. What does the proto pass?", "options": ["An empty message: `message Empty {}`", "`void`", "Nothing; the rpc has no parentheses", "`null`"], "answer": 0, "explain": "Every rpc takes exactly one message." },
  { "q": "How does the server fill `StudentList`'s repeated `items` field?", "options": ["`list.Items.AddRange(studentList)`", "`list.Items = studentList`", "`list.SetItems(studentList)`", "`list.items.push(studentList)`"], "answer": 0, "explain": "Repeated fields are read-only collections." },
  { "type": "match", "q": "Match each name to where it comes from.", "pairs": [["`StudentRemote.StudentRemoteBase`", "generated for the server"], ["`StudentRemote.StudentRemoteClient`", "generated for the client"], ["`GetStudentInfoAsync`", "awaitable client call"], ["`Reply.IsOk`", "proto field `isOk`"]], "explain": "Lesson table." }
]
```
