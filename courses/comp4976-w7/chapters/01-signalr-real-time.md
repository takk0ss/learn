---
title: "SignalR keeps one connection open so the server can call the browser: transports, fallback and the four Clients targets"
minutes: 14
---

SignalR is the final's largest single topic: **11 of 70 questions**. This lesson is week 7's SignalR deck; the next one is its lab.

## SignalR is an abstraction over persistent HTTP connections

Slide 4: *SignalR is a series of abstractions around various methods of providing persistent HTTP connections distributed as open source code.* In plain English: *SignalR makes real-time HTTP so easy, it seems like magic* (slide 2 quotes Arthur C. Clarke: *any sufficiently advanced technology is indistinguishable from magic*).

Slide 3 lists what it gives you:

- **abstraction over transports**: you never pick WebSockets or long polling yourself;
- **events instead of task/async**: the client registers a handler and the server fires it;
- **connection management**;
- **broadcast to all, target a specific group, or target a specific client**.

The central piece is the **Hub** (slide 5): *a more high-level pipeline that allows your client and server to call methods on each other directly.*

## Polling asks again and again; real time keeps the line open

Without SignalR a page that wants fresh data must **poll**: send a GET every few seconds and usually get nothing back (slide 6).

![The client browser sends HTTP GET "Got data?" six times; only one request gets "Here's some data!" back (W7 SignalR, slide 6)](courses/comp4976-w7/figures/polling.png)

With a real-time connection the two sides agree once and then talk both ways on the same connection (slide 7). Example: a dashboard showing 500 users' job progress. With polling every 2 seconds that is 250 requests a second, nearly all empty; with SignalR the server pushes only when a job's progress changes.

![Client: "I do real time, do you?" Server: "Yep! I love real-time." Client: "Let's boogie!" then a two-way "Awesome" arrow (W7 SignalR, slide 7)](courses/comp4976-w7/figures/real-time-handshake.png)

## What SignalR does (slide 10)

- client-to-server **persistent connection over HTTP**;
- easily build **multi-user, real-time** web applications;
- **auto-negotiates transport**;
- allows **server-to-client RPC** (remote procedure calls);
- **built-in async** to scale to thousands of connections;
- **open source on GitHub**.

Typical apps (slide 11): **dashboards, monitoring applications, collaborative applications (simultaneous editing of documents), job progress updates, real-time forms, real-time gaming.**

## It falls back from WebSockets to long polling

SignalR tries the best transport first and falls back when the browser or server cannot use it (slide 12):

![The fallback curve: WebSockets at the top, then Server-Sent Events, Forever Frames, and Long Polling at the bottom (W7 SignalR, slide 12)](courses/comp4976-w7/figures/transport-fallback.png)

| Order | Transport | How it works |
|---|---|---|
| 1 (best) | **WebSockets** | one full-duplex connection |
| 2 | **Server-Sent Events** | server streams events down an open HTTP response |
| 3 | **Forever Frames** | a hidden iframe whose response never ends (old Internet Explorer) |
| 4 (last resort) | **Long Polling** | the request is held open until there is data, then sent again |

To see which transport is in use, turn on logging and open the browser console (slide 13): `connection.hub.logging = true;`. Negotiating takes time and resources, so if you already know what the client supports you can force one (slide 14): `connection.start({ transport: 'longPolling' });`.

In the lab's DevTools Network tab (next lesson) the first SignalR request is **`negotiate`**; its reply lists `availableTransports`, starting with `WebSockets`.

## The server calls JavaScript functions in the browser

Slide 15: *SignalR provides a simple API for creating server-to-client remote procedure calls (RPC) that call JavaScript functions in client browsers (and other client platforms) from server-side .NET code.* The call also works the other way: the client calls a hub method.

![Top: the server invokes the client method myClientFunc() through the hub and the hub proxy. Bottom: the client invokes the server method MyServerFunc() (W7 SignalR, slide 15)](courses/comp4976-w7/figures/hub-rpc.png)

Slide 9: in classic ASP.NET SignalR the generated client proxy is at **`/signalr/hubs`**; add it to the URL to see the proxy file.

## Four ways to choose who receives a message

Inside a hub, `Clients` picks the receivers. In slides 16 to 19, Jon calls the hub, and Scott and Brady are also connected.

| Call | Who receives it |
|---|---|
| `Clients.All.doWork()` | every connected client, Jon included |
| `Clients.Caller.doWork()` | only Jon, the client that called |
| `Clients.Others.doWork()` | everyone except Jon: Scott and Brady |
| `Clients.Users("Brady").doWork()` | only the named user, Brady |

![Clients.All: arrows from the hub to Jon, Scott and Brady (W7 SignalR, slide 16)](courses/comp4976-w7/figures/clients-all.png)

![Clients.Caller: the arrow goes back to Jon only (W7 SignalR, slide 17)](courses/comp4976-w7/figures/clients-caller.png)

![Clients.Others: arrows to Scott and Brady, not to Jon (W7 SignalR, slide 18)](courses/comp4976-w7/figures/clients-others.png)

![Clients.Users("Brady"): a single arrow from Jon through the hub to Brady (W7 SignalR, slide 19)](courses/comp4976-w7/figures/clients-users.png)

A chat that echoes your own message back to you uses `All`. A "someone is typing…" notice uses `Others`, and a private message uses `Users`.

```quiz
[
  { "q": "Which transport does SignalR try first?", "options": ["WebSockets", "Long Polling", "Forever Frames", "Server-Sent Events"], "answer": 0, "explain": "Slide 12: WebSockets, then Server-Sent Events, Forever Frames, Long Polling." },
  { "q": "Which transport is SignalR's last resort?", "options": ["Long Polling", "WebSockets", "Server-Sent Events", "Forever Frames"], "answer": 0, "explain": "Long polling works almost everywhere, so it is the final fallback." },
  { "q": "Jon calls the hub. Which call reaches Scott and Brady but not Jon?", "options": ["`Clients.Others`", "`Clients.All`", "`Clients.Caller`", "`Clients.Users(\"Jon\")`"], "answer": 0, "explain": "Slide 18: Others excludes the caller." },
  { "q": "Which call sends a message back only to the client that invoked the hub method?", "options": ["`Clients.Caller`", "`Clients.All`", "`Clients.Others`", "`Clients.Group(\"x\")`"], "answer": 0, "explain": "Slide 17." },
  { "q": "Which line turns on logging so the browser console shows the transport in use?", "options": ["`connection.hub.logging = true;`", "`connection.start({ logging: true });`", "`builder.Services.AddLogging();`", "`console.transport = true;`"], "answer": 0, "explain": "Slide 13." },
  { "q": "How do you start a connection that skips negotiation and uses long polling?", "options": ["`connection.start({ transport: 'longPolling' });`", "`connection.hub.logging = 'longPolling';`", "`app.MapHub<ChatHub>(\"/longPolling\");`", "`new signalR.LongPolling().start();`"], "answer": 0, "explain": "Slide 14: specify the transport when the client capabilities are known." },
  { "type": "tf", "q": "True or false: SignalR lets server-side .NET code call JavaScript functions in the browser.", "answer": true, "explain": "Slide 15: server-to-client RPC." },
  { "q": "Which is NOT one of slide 11's examples of SignalR apps?", "options": ["A static company landing page", "Dashboards", "Job progress updates", "Real-time gaming"], "answer": 0, "explain": "A static page has nothing to push; the slide lists dashboards, monitoring, collaboration, job progress, real-time forms and gaming." },
  { "q": "What is the problem with polling that SignalR solves?", "options": ["The client keeps sending requests that mostly return no new data", "The server cannot send JSON", "HTTP cannot carry text", "Browsers block GET requests"], "answer": 0, "explain": "Slide 6: six \"Got data?\" requests for one \"Here's some data!\"" },
  { "type": "match", "q": "Match each call to who receives it when Jon invokes the hub.", "pairs": [["`Clients.All`", "Jon, Scott and Brady"], ["`Clients.Caller`", "Jon only"], ["`Clients.Others`", "Scott and Brady"], ["`Clients.Users(\"Brady\")`", "Brady only"]], "explain": "Slides 16 to 19." }
]
```
