---
title: "gRPC calls a method on another machine through a shared .proto contract, sending binary Protobuf over HTTP/2"
minutes: 14
---

gRPC has **6 of the final's 70 questions**. The deck is short (4 slides), so expect recall of its bullets, the `.proto` syntax and the NuGet packages.

## An RPC framework built on HTTP/2 and Protobuf

Slide 2, *What is gRPC?*:

- a **popular open-source RPC framework**, with the largest RPC mindshare;
- a **Cloud Native Computing Foundation (CNCF)** project;
- built with modern technologies: **HTTP/2** and **Protobuf** (Protocol Buffers);
- designed for modern apps: **high performance** and **platform independent**.

RPC means *remote procedure call*. The client calls `client.SayHelloAsync(request)` as if it were a local method; gRPC sends the call over the network, runs it on the server, and returns the result. That is what slide 3 means by *hides remoting complexity*.

## Contract first and binary, versus content first and readable

Slide 3 compares gRPC with HTTP (REST) APIs:

| gRPC remote procedure calls | HTTP APIs |
|---|---|
| **Contract first** (proto file) | **Content first** (URL, HTTP method, JSON) |
| Content is **binary**, for computers | Content is **human readable** |
| **Hides remoting complexity** | **Emphasises HTTP** |

![The four qualities the slide weighs: performance, wide audience, developer productivity, ease of getting started (W10 gRPC deck, slide 3; the scanned slide's right edge is cut off)](courses/comp4976-w10/figures/grpc-vs-http-tradeoffs.png)

gRPC wins on **performance** and on developer productivity once the contract exists, since the client code is generated. HTTP APIs with JSON win on **wide audience** and **ease of getting started**: any browser or `curl` can call them, and a person can read the reply. A student record in JSON repeats every field name as text; in Protobuf each field is sent as its number (`1`, `2`, ...) plus the value, so the same record is much smaller and faster to parse.

## The contract is shared between client and server

Slide 4, *gRPC and .NET*:

- gRPC is *a method of web communication like CORBA, WCF, .NET Remoting, SOAP, etc.*;
- it *relies on known configuration shared between client and server*;
- the contracts are called **protocol buffers**;
- it communicates with a **binary stream**, more efficient than services that use JSON or XML;
- the **server app is equivalent to a Web API**;
- **proto files define the contract** between server and client;
- NuGet packages: **Google.Protobuf, Grpc.Net.Client, Grpc.Tools**.

## A .proto file declares services, rpcs and messages

The lab's `greet.proto`, which `dotnet new grpc` creates:

```proto
syntax = "proto3";                               // Protobuf version 3
option csharp_namespace = "GrpcStudentsServer";  // namespace of the generated C#
package greet;

service Greeter {                                // becomes the Greeter class
  rpc SayHello (HelloRequest) returns (HelloReply);
}

message HelloRequest {
  string name = 1;     // 1 is the field number, not a value
}
message HelloReply {
  string message = 1;
}
```

- `service` lists the callable methods. Each `rpc` takes exactly **one message** and returns **one message**.
- `message` is a data type. Each field has a type (`string`, `int32`, `bool`) and a unique **field number**; the binary stream carries the number, not the name.
- A method with no input still needs a message, so the lab declares `message Empty {}`.
- `repeated` makes a list: `repeated StudentModel items = 1;`.
- `optional` lets a field be absent: `optional string dateOfBirth = 6;`.

Field names are camelCase in the proto and PascalCase in the generated C#: `studentId` becomes `StudentId`, `isOk` becomes `IsOk`.

## Browsers can't talk to it directly

The server listens on **HTTP/2 only**: the lab's appsettings.json sets `"Protocols": "Http2"` under Kestrel's `EndpointDefaults`. A browser opening that plain-HTTP URL sends HTTP/1.1, and the server answers *An HTTP/1.x request was sent to an HTTP/2 only endpoint*. Even the template's own root page (`app.MapGet("/", ...)`) only says *Communication with gRPC endpoints must be made through a gRPC client*. A console app or a Blazor Server app is the client instead.

```quiz
[
  { "q": "Which two technologies is gRPC built on?", "options": ["HTTP/2 and Protobuf", "HTTP/1.1 and JSON", "WebSockets and XML", "TCP and SOAP"], "answer": 0, "explain": "Slide 2." },
  { "q": "Which foundation hosts gRPC?", "options": ["Cloud Native Computing Foundation", ".NET Foundation", "Apache Software Foundation", "Linux Foundation AI"], "answer": 0, "explain": "Slide 2." },
  { "q": "What does \"contract first\" mean for gRPC?", "options": ["The .proto file is written before the code, and both sides follow it", "The client signs a licence", "The URL and HTTP method come first", "The JSON schema is generated from the database"], "answer": 0, "explain": "Slide 3; HTTP APIs are content first." },
  { "q": "How is gRPC content sent?", "options": ["As a binary stream", "As human-readable JSON", "As XML", "As HTML"], "answer": 0, "explain": "Slides 3 and 4." },
  { "q": "Which NuGet packages does slide 4 list?", "options": ["Google.Protobuf, Grpc.Net.Client, Grpc.Tools", "Newtonsoft.Json, RestSharp, Swashbuckle", "Grpc.Json, Grpc.Http, Grpc.Proto", "Microsoft.AspNetCore.SignalR, Grpc.Core"], "answer": 0, "explain": "The client project adds all three." },
  { "q": "In `string name = 1;`, what is the 1?", "options": ["The field number used in the binary stream", "The default value", "The maximum length", "The array index"], "answer": 0, "explain": "Each field in a message needs a unique number." },
  { "q": "Which proto keyword declares a list field?", "options": ["`repeated`", "`list`", "`array`", "`many`"], "answer": 0, "explain": "`repeated StudentModel items = 1;`" },
  { "q": "You open a gRPC server's endpoint in a browser. What happens?", "options": ["It fails: the browser sends HTTP/1.x to an HTTP/2-only endpoint", "It shows the .proto file", "It returns JSON", "It downloads a client"], "answer": 0, "explain": "A gRPC client is required." },
  { "type": "tf", "q": "True or false: a gRPC rpc can take several separate parameters, like `rpc Add (int32 a, int32 b)`.", "answer": false, "explain": "Each rpc takes one message; put the values in a message." },
  { "type": "match", "q": "Match each .proto keyword to its job.", "pairs": [["`service`", "groups the callable methods"], ["`rpc`", "one method: one message in, one message out"], ["`message`", "a data type with numbered fields"], ["`repeated`", "a list field"]], "explain": "greet.proto and students.proto." }
]
```
