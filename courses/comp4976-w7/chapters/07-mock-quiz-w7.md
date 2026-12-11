---
title: "Mock quiz, week 7: 23 questions in the final's mix (SignalR 11, Blazor 9, static web apps 3) and a coding question"
minutes: 20
---

The final gives SignalR 11 questions, Blazor 9 and static web apps 3, as 60 multiple choice plus 10 matching across all its topics. This quiz uses the same counts and style, with new questions. Give each question about 40 seconds (the final's pace), then try the coding question in about 10 minutes.

## SignalR: 11

```quiz
[
  { "q": "SignalR is described in the deck as a series of abstractions around methods of providing", "options": ["persistent HTTP connections", "relational database access", "static file hosting", "server-side page rendering"], "answer": 0, "explain": "Slide 4. Lesson: SignalR concepts." },
  { "q": "Which transport comes between WebSockets and Forever Frames in SignalR's fallback order?", "options": ["Server-Sent Events", "Long Polling", "HTTP/2 push", "gRPC streaming"], "answer": 0, "explain": "WebSockets → Server-Sent Events → Forever Frames → Long Polling." },
  { "q": "A user posts in a chat room, and everyone except the sender must see a notice. Which target fits?", "options": ["`Clients.Others`", "`Clients.All`", "`Clients.Caller`", "`Clients.Users(\"sender\")`"], "answer": 0, "explain": "Slide 18." },
  { "q": "Which of these is NOT something slide 10 says SignalR does?", "options": ["Stores messages in a SQL database", "Auto-negotiates transport", "Allows server-to-client RPC", "Uses built-in async to scale to thousands of connections"], "answer": 0, "explain": "Persistence is not part of SignalR." },
  { "q": "Given `await Clients.All.SendAsync(\"ReceiveMessage\", user, message);` on the server, which client code receives it?", "options": ["`connection.on(\"ReceiveMessage\", (user, message) => { ... });`", "`connection.invoke(\"ReceiveMessage\", user, message);`", "`connection.start(\"ReceiveMessage\");`", "`signalR.receive(\"ReceiveMessage\");`"], "answer": 0, "explain": "`on` registers the handler the server calls." },
  { "q": "Where is `builder.Services.AddSignalR();` placed in Program.cs?", "options": ["Before `var app = builder.Build();`", "After `app.Run();`", "Inside the hub class", "In chat.js"], "answer": 0, "explain": "Services are registered before the app is built." },
  { "q": "What must happen before `connection.invoke(...)` can succeed?", "options": ["`connection.start()` must have completed", "`app.UseAuthorization()` must be removed", "The page must reload", "`connection.hub.logging` must be true"], "answer": 0, "explain": "That is why the lab disables Send until `start().then(...)`." },
  { "q": "Why does chat.js call `message.replace(/</g, \"&lt;\")` before showing a message?", "options": ["So a script typed into the chat is shown as text instead of running", "SignalR cannot send the < character", "To compress the message", "To pick the transport"], "answer": 0, "explain": "HTML-encoding protects every browser in the room." },
  { "q": "Which app gains least from SignalR?", "options": ["A page that shows the same terms of service to every visitor", "A stock-price dashboard", "A shared whiteboard", "A job-progress bar"], "answer": 0, "explain": "Nothing changes in real time, so there is nothing to push." },
  { "type": "match", "q": "Match each SignalR call to where it is written.", "pairs": [["`app.MapHub<ChatHub>(\"/chatHub\")`", "Program.cs"], ["`public class ChatHub : Hub`", "Hubs/ChatHub.cs"], ["`new signalR.HubConnectionBuilder()`", "wwwroot/js/chat.js"], ["`<script src=\"~/lib/signalr/dist/browser/signalr.js\">`", "Pages/Index.cshtml"]], "explain": "Lesson: the SignalR lab." },
  { "type": "match", "q": "Match each transport to its description.", "pairs": [["WebSockets", "one full-duplex connection, tried first"], ["Server-Sent Events", "server streams events down an open response"], ["Forever Frames", "a hidden iframe whose response never ends"], ["Long Polling", "a held request, re-sent after each reply; the last resort"]], "explain": "Slide 12." }
]
```

## Blazor: 9

```quiz
[
  { "q": "What does `@inject NavigationManager NavManager` let a component do?", "options": ["Redirect with `NavManager.NavigateTo(\"/students\")`", "Make HTTP requests", "Validate a form", "Define the page's route"], "answer": 0, "explain": "Lesson: Blazor CRUD pages." },
  { "q": "Which `EditForm` attribute names the method that runs only when validation passes?", "options": ["`OnValidSubmit`", "`OnSubmit`", "`OnClick`", "`Validate`"], "answer": 0, "explain": "`<EditForm Model=\"@student\" OnValidSubmit=\"@HandleAdd\">`." },
  { "q": "Which file gets `@using SchoolLibrary` so every component can use `Student`?", "options": ["`_Imports.razor`", "`App.razor`", "`Program.cs`", "`NavMenu.razor`"], "answer": 0, "explain": "Lesson: Blazor CRUD pages." },
  { "q": "Which HttpClient method sends a new Student as JSON?", "options": ["`PostAsJsonAsync(url, student)`", "`GetFromJsonAsync<Student>(url)`", "`DeleteAsync(url)`", "`SendAsync(\"student\")`"], "answer": 0, "explain": "POST creates." },
  { "q": "In Blazor WASM, where does your compiled C# run?", "options": ["In the browser, on a .NET runtime compiled to WebAssembly", "On the web server, sending HTML", "In a Docker container", "In Azure Functions"], "answer": 0, "explain": "Slide 3: WebAssembly creates a Mono environment that loads your DLL." },
  { "q": "Which package adds QuickGrid?", "options": ["`Microsoft.AspNetCore.Components.QuickGrid`", "`Microsoft.EntityFrameworkCore.Grid`", "`System.Data.QuickGrid`", "`Blazor.Tables`"], "answer": 0, "explain": "Plus `@using Microsoft.AspNetCore.Components.QuickGrid` in `_Imports.razor`." },
  { "q": "What does `@onclick=\"IncrementCount\"` do in the Counter page?", "options": ["Runs the C# method IncrementCount when the button is clicked", "Calls a JavaScript function", "Navigates to /IncrementCount", "Binds a text box"], "answer": 0, "explain": "Event handling in C#." },
  { "q": "A page has `@page \"/page2/{age}\"`. A user opens /page2/30. What fills the property?", "code": "[Parameter]\npublic string Age { get; set; }", "options": ["Age becomes \"30\"", "Age stays null", "Age becomes 30 as an int", "A 404 is shown"], "answer": 0, "explain": "Route values are strings here; the demo uses `int.Parse(Age) + 5`." },
  { "type": "match", "q": "Match each Blazor element to its job.", "pairs": [["`@page`", "declares the route"], ["`@code`", "holds the component's C#"], ["`<DataAnnotationsValidator />`", "applies [Required] rules"], ["`<NavLink>`", "menu anchor that highlights the current page"]], "explain": "Lessons: Blazor WebAssembly and CRUD pages." }
]
```

## Static web apps: 3

```quiz
[
  { "q": "Which of these is a typical GitHub Actions task in a Static Web Apps pipeline?", "options": ["Run tests", "Write SQL migrations by hand", "Approve DNS records", "Rotate SSL certificates manually"], "answer": 0, "explain": "Slide 11: build, run tests, generate artifacts, deploy." },
  { "q": "Where should a Static Web App's database connection string go?", "options": ["The app's Configuration → Application settings in Azure", "In the Blazor client's code", "In the public GitHub repo's README", "In the page's HTML"], "answer": 0, "explain": "Best practice: keep secrets out of source code." },
  { "q": "Which is an advantage listed for Azure Static Web Apps?", "options": ["Automatic scaling", "Unlimited server-side processing in the static site", "Desktop app packaging", "Built-in SQL Server"], "answer": 0, "explain": "Slide 5." }
]
```

## Coding question: a SignalR hub and its client

```quiz
[
  { "type": "free", "q": "Write a SignalR hub `ScoreHub` with a method `UpdateScore(string team, int score)` that sends `\"ScoreChanged\"` with both values to every connected client. Then write the Program.cs lines that register SignalR and map the hub at `/scoreHub`, and the JavaScript that connects, shows each change in a `<ul id=\"scores\">`, and sends Lions 3 when the button `#send` is clicked.", "model": "See the listing below.", "points": ["`ScoreHub : Hub` with `public async Task UpdateScore(string team, int score)`", "`await Clients.All.SendAsync(\"ScoreChanged\", team, score)`", "`builder.Services.AddSignalR()` before Build, `app.MapHub<ScoreHub>(\"/scoreHub\")`", "`new signalR.HubConnectionBuilder().withUrl(\"/scoreHub\").build()`", "`connection.on(\"ScoreChanged\", ...)` adds an li", "`connection.start()` then `connection.invoke(\"UpdateScore\", \"Lions\", 3)` on click"], "rows": 12, "explain": "Same pattern as the lab's ChatHub and chat.js." }
]
```

### Model answer

```csharp
// Hubs/ScoreHub.cs
using Microsoft.AspNetCore.SignalR;
public class ScoreHub : Hub {
  public async Task UpdateScore(string team, int score) {
    await Clients.All.SendAsync("ScoreChanged", team, score);
  }
}
// Program.cs
builder.Services.AddSignalR();            // before var app = builder.Build();
app.MapHub<ScoreHub>("/scoreHub");        // after app.UseAuthorization();
```

```js
// wwwroot/js/score.js (after signalr.js is loaded)
var connection = new signalR.HubConnectionBuilder().withUrl("/scoreHub").build();
connection.on("ScoreChanged", function (team, score) {
  var li = document.createElement("li");
  li.textContent = team + ": " + score;
  document.getElementById("scores").appendChild(li);
});
connection.start().catch(function (err) { return console.error(err.toString()); });
document.getElementById("send").addEventListener("click", function () {
  connection.invoke("UpdateScore", "Lions", 3)
    .catch(function (err) { return console.error(err.toString()); });
});
```
