---
title: "The SignalR lab: a ChatHub class, AddSignalR and MapHub on the server, then HubConnectionBuilder, on, start and invoke in chat.js"
minutes: 15
---

The lab builds two apps in one Razor Pages project: a chat room and a shared sketchpad. Know the five server lines and the four client calls by name; a question can show any of them and ask what it does. The coding question could be this hub and its client.

## Create the project and get the client library

```bash
mkdir SignalrChat
cd SignalrChat
dotnet new webapp --no-https
dotnet tool install -g Microsoft.Web.LibraryManager.Cli
libman install @aspnet/signalr -p unpkg -d wwwroot/lib/signalr --files dist/browser/signalr.js --files dist/browser/signalr.min.js
```

**LibMan** (Library Manager) copies client libraries into the project. **unpkg** is a CDN that serves anything in npm. The flags are: `-p unpkg` the provider, `-d wwwroot/lib/signalr` the destination, `--files` copy only these files.

## The hub is a class that inherits from Hub

```csharp
// Hubs/ChatHub.cs
using Microsoft.AspNetCore.SignalR;

public class ChatHub : Hub {
  public async Task SendMessage(string user, string message) {
    await Clients.All.SendAsync("ReceiveMessage", user, message);
  }
}
```

*The ChatHub class inherits from the SignalR Hub class. The Hub class manages connections, groups, and messaging.* `SendMessage` is called by a JavaScript client. It calls the client function named `"ReceiveMessage"` on **all** clients, passing `user` and `message`.

## Two lines in Program.cs

```csharp
builder.Services.AddSignalR();          // before var app = builder.Build();
// ...
app.MapHub<ChatHub>("/chatHub");        // after app.UseAuthorization();
```

`AddSignalR()` registers the SignalR services. `MapHub<ChatHub>("/chatHub")` exposes the hub at the URL `/chatHub`, which the client connects to.

## The page loads signalr.js, then chat.js

`Pages/Index.cshtml` has a user box, a message box, a **Send Message** button and an empty `<ul id="messagesList">`. Its last two lines load the library and the app code (the code-behind `Index.cshtml.cs` is deleted, because it isn't needed):

```html
<script src="~/lib/signalr/dist/browser/signalr.js"></script>
<script src="~/js/chat.js"></script>
```

## chat.js: build, listen, start, invoke

```js
"use strict";
var connection = new signalR.HubConnectionBuilder().withUrl("/chatHub").build();   // 1 build

document.getElementById("sendButton").disabled = true;   // until connected

connection.on("ReceiveMessage", function (user, message) {   // 2 listen
  var msg = message.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  var encodedMsg = user + " says " + msg;
  var li = document.createElement("li");
  li.textContent = encodedMsg;
  document.getElementById("messagesList").appendChild(li);
});

connection.start().then(function () {   // 3 start
  document.getElementById("sendButton").disabled = false;
}).catch(function (err) { return console.error(err.toString()); });

document.getElementById("sendButton").addEventListener("click", function (event) {
  var user = document.getElementById("userInput").value;
  var message = document.getElementById("messageInput").value;
  connection.invoke("SendMessage", user, message)   // 4 invoke
    .catch(function (err) { return console.error(err.toString()); });
  event.preventDefault();
});
```

| Client call | What it does |
|---|---|
| `new signalR.HubConnectionBuilder().withUrl("/chatHub").build()` | creates the connection object for the hub's URL |
| `connection.on("ReceiveMessage", fn)` | registers the function the **server** calls |
| `connection.start()` | opens the connection; returns a promise |
| `connection.invoke("SendMessage", user, message)` | calls the **hub** method by name |

The names must match exactly: `invoke("SendMessage")` matches the C# method `SendMessage`, and `SendAsync("ReceiveMessage")` matches `on("ReceiveMessage")`. The `replace` calls HTML-encode the message so a script typed into the chat is shown, not run.

Running `dotnet run`, then opening the same URL in a second browser: fred types *I need coffee* and both windows show "fred says I need coffee".

```diagram
{ "type": "sequence", "title": "One chat message, two browsers", "nodes": [ { "id": "f", "label": "fred's browser", "kind": "lane" }, { "id": "h", "label": "ChatHub (server)", "kind": "lane" }, { "id": "j", "label": "john's browser", "kind": "lane" } ], "edges": [ { "from": "f", "to": "h", "label": "invoke(\"SendMessage\", \"fred\", \"I need coffee\")" }, { "from": "h", "to": "f", "label": "Clients.All: ReceiveMessage(\"fred\", ...)" }, { "from": "h", "to": "j", "label": "Clients.All: ReceiveMessage(\"fred\", ...)" } ], "hi": ["1"], "caption": "The client invokes a hub method; the hub calls a client function on every connection." }
```

## The draw hub uses the same pattern for coordinates

```csharp
public class DrawDotHub : Hub {
  public async Task UpdateCanvas(int x, int y) {
    await Clients.All.SendAsync("updateDot", x, y);
  }
  public async Task ClearCanvas() {
    await Clients.All.SendAsync("clearCanvas");
  }
}
// Program.cs
app.MapHub<DrawDotHub>("/drawDotHub");
```

```js
var connection = new signalR.HubConnectionBuilder().withUrl("/drawDotHub").build();
connection.on("updateDot", function (x, y) { drawDot(x, y, 8); });
connection.on("clearCanvas", function () { ctx.clearRect(0, 0, canvas.width, canvas.height); });
// on mousedown / mousemove with the button held:
connection.invoke("UpdateCanvas", mouseX, mouseY);
// the Clear Canvas button:
function tellServerToClear() { connection.invoke("ClearCanvas"); }
```

`Privacy.cshtml` is renamed `Draw.cshtml`, and the page is at `http://localhost:5000/draw`. A dot drawn in one browser appears in every open one.

## DevTools shows negotiate, then the hub connection

In F12 → Network the requests are `signalr.js`, `chat.js`, **`negotiate`**, then `chatHub?id=…`. The `negotiate` response holds a `connectionId` and `availableTransports: [{transport: "WebSockets", transferFormats: ["Text", "Binary"]}, …]`; the **WS** filter shows the WebSocket frames.

```quiz
[
  { "q": "Which class must a SignalR hub inherit from?", "options": ["`Hub`", "`Controller`", "`PageModel`", "`SignalR`"], "answer": 0, "explain": "`public class ChatHub : Hub`." },
  { "q": "Which line in Program.cs exposes ChatHub at the URL /chatHub?", "options": ["`app.MapHub<ChatHub>(\"/chatHub\");`", "`builder.Services.AddSignalR();`", "`app.UseHub(\"/chatHub\");`", "`app.MapControllers(\"/chatHub\");`"], "answer": 0, "explain": "`AddSignalR` registers services; `MapHub` maps the route." },
  { "q": "Which line registers SignalR's services?", "options": ["`builder.Services.AddSignalR();`", "`app.MapHub<ChatHub>(\"/chatHub\");`", "`app.UseSignalR();`", "`services.AddHub<ChatHub>();`"], "answer": 0, "explain": "Added before `var app = builder.Build();`." },
  { "q": "In chat.js, which call runs the hub's C# method SendMessage?", "options": ["`connection.invoke(\"SendMessage\", user, message)`", "`connection.on(\"SendMessage\", ...)`", "`connection.start(\"SendMessage\")`", "`Clients.All.SendAsync(\"SendMessage\")`"], "answer": 0, "explain": "`invoke` calls the server; `on` registers what the server calls." },
  { "q": "Which client call registers the function the server calls with `SendAsync(\"ReceiveMessage\", ...)`?", "options": ["`connection.on(\"ReceiveMessage\", function (user, message) { ... })`", "`connection.invoke(\"ReceiveMessage\")`", "`connection.withUrl(\"ReceiveMessage\")`", "`connection.start(\"ReceiveMessage\")`"], "answer": 0, "explain": "The string names must match." },
  { "q": "What creates the client's connection object?", "options": ["`new signalR.HubConnectionBuilder().withUrl(\"/chatHub\").build()`", "`new WebSocket(\"/chatHub\")`", "`signalR.connect(\"/chatHub\")`", "`new HubConnection(\"/chatHub\")`"], "answer": 0, "explain": "Builder, URL, build." },
  { "q": "Which tool did the lab use to copy signalr.js from unpkg into wwwroot/lib/signalr?", "options": ["LibMan (Library Manager)", "NuGet", "Docker", "dotnet-ef"], "answer": 0, "explain": "`libman install @aspnet/signalr -p unpkg -d wwwroot/lib/signalr ...`" },
  { "q": "What is unpkg?", "options": ["A CDN that serves anything found in npm", "A .NET package manager", "A SignalR transport", "A Razor directive"], "answer": 0, "explain": "The script's own definition." },
  { "q": "Why is the Send button disabled until `connection.start()` resolves?", "options": ["Invoking before the connection is open fails", "SignalR needs the button disabled to negotiate", "Razor Pages require it", "The hub only accepts one message"], "answer": 0, "explain": "The `then` re-enables it once connected." },
  { "q": "In the browser's Network tab, which request does the SignalR client send first to learn the available transports?", "options": ["`negotiate`", "`handshake`", "`connect`", "`transport`"], "answer": 0, "explain": "Its reply lists `availableTransports`, WebSockets first." },
  { "type": "match", "q": "Match each DrawDotHub piece to its role.", "pairs": [["`UpdateCanvas(int x, int y)`", "hub method the browser invokes on mouse down or move"], ["`SendAsync(\"updateDot\", x, y)`", "makes every browser draw the dot"], ["`connection.on(\"clearCanvas\", ...)`", "clears the canvas when the server says so"], ["`app.MapHub<DrawDotHub>(\"/drawDotHub\")`", "exposes the hub's URL"]], "explain": "Same build, on, start, invoke pattern as the chat." }
]
```
