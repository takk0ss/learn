---
title: ".NET Aspire orchestrates a distributed app: the AppHost starts every service, wires them by name, and opens a dashboard of logs, metrics and traces"
minutes: 15
---

Aspire has **6 of the final's 70 questions**. Midterm practice questions 68 and 70 (in the practice lesson) show the style.

## A framework for cloud-native, distributed apps

Slide 2: *.NET Aspire is a Microsoft framework designed to simplify the development of cloud-native and distributed applications.* It provides **project orchestration, service discovery, health monitoring, logging, telemetry, and cloud-ready deployment support.**

Slide 3 lists what developers struggle with: running multiple services locally, configuring APIs and databases, managing service communication, debugging distributed systems, and monitoring application health. Aspire answers with simpler setup, standard projects, automatic configuration, observability tools and better developer productivity.

![A traditional monolithic app is one Web Application over one Database; a cloud-native distributed app is a Frontend calling an API that fans out to Orders, Inventory and Users services. Multiple small services work together; Aspire helps manage this complexity (W9 Aspire, slide 4)](courses/comp4976-w9/figures/aspire-monolith-vs-distributed.png)

Five services means five processes to start in the right order, five ports to remember, and five sets of logs. That is the problem Aspire takes over.

## Four components, with the AppHost at the top

Slide 5:

1. **App Host**: orchestrates all services.
2. **Service Defaults**: provides common configuration.
3. **Individual services**: APIs, Blazor apps, worker services, databases.
4. **Dashboard**: visibility into the running application.

![AppHost above API, Blazor and Database. AppHost manages startup order, service dependencies, configuration, observability (W9 Aspire, slide 6)](courses/comp4976-w9/figures/aspire-architecture.png)

Slide 7: *the App Host project is the heart of Aspire.* It **starts all services, stops all services, configures dependencies, provides service discovery, and opens the monitoring dashboard.** The analogy: *the App Host is like a conductor leading an orchestra.*

## Service discovery replaces hard-coded URLs

Slide 8. Without it, the web app calls `https://localhost:7234`, and that port changes between machines and environments. With Aspire, each project is registered under a name:

```csharp
builder.AddProject<Projects.ApiService>("api");   // in the AppHost
```

Other services then call `http://api` and Aspire supplies the real address. The benefits: **no hard-coded endpoints, easier deployment, better scalability.**

## Service Defaults switch on the plumbing

Slide 9: Service Defaults provide **logging, metrics, tracing and health checks**, configured automatically instead of one by one. Each service opts in with one line in its own Program.cs:

```csharp
builder.AddServiceDefaults();
```

Midterm Q70 asks exactly this: the line that makes a project take part in observability, resilience and service-to-service communication.

## Observability: logs, metrics, traces

Slide 10: *observability means understanding what your application is doing.*

| Signal | Question it answers |
|---|---|
| **Logs** | What happened? |
| **Metrics** | How often did it happen? |
| **Traces** | Where did it happen? |

A slow page load is the example. The trace shows the request went Web → API → database, with 900 ms spent in the database call. The log line from the API shows the query. The metric shows that this happens on 3% of requests.

The **dashboard** (slides 11 and 22) shows running services, request traces, application logs, health checks and dependencies: *a control center for your application*. **Health checks** (slide 12) are added with `builder.Services.AddHealthChecks();` and show as **Healthy** (green), **Warning** (yellow) or **Unhealthy** (red).

## Where Aspire runs and what it runs

- **Containers and hosting** (slide 13): Docker, Kubernetes, Azure Container Apps, Azure App Service. *Development can occur locally before deployment to the cloud.* Q68's answer: Aspire apps target **cloud platforms**.
- **Application types** (slide 14): ASP.NET Core APIs, Blazor applications, worker services, background jobs, databases, Redis, messaging systems.
- **Benefits** (slide 27): faster development, better monitoring, easier scaling, modern practices, developer productivity.
- **Use cases** (slide 28): microservices, internal business apps, cloud-native web apps, distributed APIs, Azure deployments, enterprise systems.
- **Best practices** (slide 29): keep services independent, use service discovery, monitor dashboards, add health checks, avoid hard-coded endpoints, centralize logging, design for scalability.
- **Beginner mistakes** (slide 30): hard-coding URLs, ignoring health checks, oversized services, not reviewing traces, mixing unrelated responsibilities into one service.

```quiz
[
  { "q": "What is .NET Aspire?", "options": ["A Microsoft framework that simplifies building cloud-native, distributed apps", "A JavaScript front-end framework", "A database engine", "A replacement for C#"], "answer": 0, "explain": "Slide 2." },
  { "q": "Which Aspire project is \"like a conductor leading an orchestra\"?", "options": ["App Host", "Service Defaults", "Dashboard", "ApiService"], "answer": 0, "explain": "Slide 7." },
  { "q": "Which is not an App Host responsibility?", "options": ["Writing the services' business logic", "Starting and stopping all services", "Providing service discovery", "Opening the dashboard"], "answer": 0, "explain": "Slide 7." },
  { "q": "What does `builder.AddServiceDefaults();` give a service?", "options": ["Logging, metrics, tracing and health checks", "A SQL Server database", "A Blazor UI", "A Docker image"], "answer": 0, "explain": "Slide 9; midterm Q70." },
  { "q": "Which observability signal answers \"Where did it happen?\"", "options": ["Traces", "Logs", "Metrics", "Health checks"], "answer": 0, "explain": "Slide 10: logs what, metrics how often, traces where." },
  { "q": "What problem does service discovery solve?", "options": ["Hard-coded URLs such as https://localhost:7234", "Slow database queries", "Missing NuGet packages", "Browser compatibility"], "answer": 0, "explain": "Slide 8." },
  { "q": "Which line adds health checks to a service?", "options": ["`builder.Services.AddHealthChecks();`", "`app.UseHealth();`", "`builder.AddDashboard();`", "`builder.Services.AddMonitoring();`"], "answer": 0, "explain": "Slide 12." },
  { "q": "Which is a slide 30 beginner mistake?", "options": ["Hard-coding URLs", "Adding health checks", "Using service discovery", "Keeping services independent"], "answer": 0, "explain": "The other three are best practices." },
  { "type": "match", "q": "Match each Aspire component to its job.", "pairs": [["App Host", "orchestrates all services"], ["Service Defaults", "common configuration: logging, metrics, tracing, health"], ["Dashboard", "visibility into the running app"], ["Individual services", "APIs, Blazor apps, workers, databases"]], "explain": "Slide 5." }
]
```
