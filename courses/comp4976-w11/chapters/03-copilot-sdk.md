---
title: "The GitHub Copilot SDK embeds Copilot's agent runtime in your app: you write tools and instructions, the SDK plans and calls them"
minutes: 16
---

The Copilot SDK counts toward the final's **7 AI questions**, with SLMs (week 6) and MCP (week 9).

## Build agents on Copilot's runtime

Slide 3: the SDK is *a framework that enables developers to* **create custom AI agents, embed Copilot capabilities into applications, build tools that interact with files and code, automate development workflows, and leverage Copilot's agent runtime.** The notes: it embeds *the same agent capabilities used by Copilot CLI*.

Slide 4, the key idea. Instead of building your own AI orchestration framework, **you** focus on **defining agent behavior, creating tools and processing results**. **The SDK handles planning, tool invocation, agent execution and context management.**

Why use it (slides 5 and 6): **faster development** (less infrastructure code, built-in agent capabilities); **multi-language support** (TypeScript, Python, .NET, Java, Go, Rust); **production ready** (the same runtime that powers Copilot CLI); **extensible** (custom tools, APIs, databases, enterprise systems).

## Prompt in, tools called, answer out

![User Prompt → Copilot Agent → Planning Engine → Tool Calls → Results Returned. Workflow: the user submits a prompt; Copilot analyzes it; the agent decides which tools to use; tools execute; results are combined; the response is returned (W11 Copilot SDK, slide 7)](courses/comp4976-w11/figures/copilot-architecture.png)

![Common use cases: software development (code generation, code review, documentation), DevOps (deployment assistants, server diagnostics, configuration), enterprise applications (internal knowledge assistants, database query helpers, support bots), education (programming tutors, lab assistants, code evaluation tools) (W11 Copilot SDK, slide 8)](courses/comp4976-w11/figures/copilot-use-cases.png)

![Core concepts. Agent: the AI worker that receives prompts and coordinates actions. Tool: a function the agent can execute, such as reading a file, calling a REST API, retrieving database records, generating reports. Session: maintains conversation state and context. Prompt: instructions given to the agent (W11 Copilot SDK, slide 9)](courses/comp4976-w11/figures/copilot-core-concepts.png)

## The weather assistant: one tool, one agent

```bash
dotnet new console -n WeatherAgent
dotnet add package GitHub.Copilot.SDK
dotnet add package Microsoft.Agents.AI.GitHub.Copilot
```

```csharp
public static class WeatherTools {
  public static string GetWeather(string city) => $"{city}: 12°C, Cloudy";
}

AIFunction weatherTool = CopilotTool.DefineTool(
  (string city) => WeatherTools.GetWeather(city),
  toolOptions: new CopilotToolOptions { SkipPermission = true },
  factoryOptions: new AIFunctionFactoryOptions {
    Name = "GetWeather",
    Description = "Returns weather information for a city."   // how the AI chooses it
  });

await using var copilotClient = new CopilotClient();
await copilotClient.StartAsync();

AIAgent agent = copilotClient.AsAIAgent(
  name: "Weather Assistant",
  tools: [weatherTool],
  instructions: "Help users retrieve weather information.");

AgentResponse response = await agent.RunAsync("What is the weather in Vancouver?");
Console.WriteLine(response.Text);     // Vancouver: 12°C and cloudy.
```

The model reads the prompt, sees a tool whose description matches, calls `GetWeather("Vancouver")`, and writes the sentence from the result. The extension lists models with `client.ListModelsAsync()` and passes the choice in a **`SessionConfig`** (`Model`, `Tools`, `SystemMessage`).

## The Blazor school agent: tools over a database

The second tutorial puts the agent behind a Blazor Interactive Server page over a SQLite student table:

```csharp
await using var client = new CopilotClient(new CopilotClientOptions { LogLevel = CopilotLogLevel.Info });
await client.StartAsync();

var tools = new List<AIFunctionDeclaration> {
  AIFunctionFactory.Create(
    async (int studentId) => await toolService.GetStudentDetailsByIdAsync(studentId),
    "get_student_details", "Look up student details."),
  // ... process_withdrawal, get_students_by_school, get_all_students
};

var config = new SessionConfig {
  Model = "auto",
  OnPermissionRequest = PermissionHandler.ApproveAll,   // demo only
  Tools = tools
};
await using var session = await client.CreateSessionAsync(config);
```

The service listens with `session.On<SessionEvent>`: `AssistantMessageEvent` carries reply text, `ToolExecutionStartEvent` names the tool being run, `SessionIdleEvent` means the answer is complete. Asking *What is the status of student 76?* makes the model call `get_student_details` with 76. The tutorial warns that `ApproveAll` is not authorization: a real app needs authenticated users and confirmation before writes.

## Practices, security, deployment

- **Observability** (slide 11): which tool was called, with what parameters, did it succeed, how long it took. Enable logging, record tool usage, track failures, review prompts.
- **Best practices** (slide 12): **keep tools focused** (`getStudentById()`, not `doEverything()`); **provide good descriptions**; **validate inputs** (missing parameters, invalid data, unexpected values); **handle errors gracefully** with meaningful messages.
- **Security** (slide 13): **least privilege** (only the APIs, databases and files required); **protect secrets** (never hard-code API keys, passwords, connection strings); **validate user requests**.
- **Deployment** (slide 14), three options: a **fine-grained personal access token**; **GitHub OAuth**, where each user signs in and their token is passed to the SDK; an **Azure-hosted model** instead of GitHub-hosted inference, for a school app.

Option 1 (slide 15): create a fine-grained PAT with the **"Copilot Requests"** permission, then:

```csharp
new CopilotClientOptions {
  LogLevel = CopilotLogLevel.Info,
  GitHubToken = Environment.GetEnvironmentVariable("COPILOT_GITHUB_TOKEN"),
  UseLoggedInUser = false
}
```

The token lives in the environment variable `COPILOT_GITHUB_TOKEN`, not in the code.

```quiz
[
  { "q": "According to slide 4, which does the SDK handle for you?", "options": ["Planning, tool invocation, agent execution, context management", "Defining agent behavior", "Writing your tools", "Processing your results"], "answer": 0, "explain": "You define behavior, create tools, process results." },
  { "q": "Which runtime does the Copilot SDK use?", "options": ["The same runtime that powers Copilot CLI", "A Python-only runtime", "Azure Functions", "The browser"], "answer": 0, "explain": "Slide 6." },
  { "q": "Which is not a language slide 5 lists?", "options": ["PHP", "Rust", "Go", ".NET"], "answer": 0, "explain": "TypeScript, Python, .NET, Java, Go, Rust." },
  { "q": "In slide 9's core concepts, what maintains conversation state and context?", "options": ["Session", "Tool", "Prompt", "Agent"], "answer": 0, "explain": "A tool is a function; a prompt is instructions; an agent coordinates." },
  { "q": "Why does a tool need a good description?", "options": ["The AI uses it to decide when to call the tool", "It is shown to the user as help text", "It sets the tool's timeout", "It is required by C#"], "answer": 0, "explain": "Slide 12 and the tutorial." },
  { "q": "Which tool design follows slide 12?", "options": ["`getStudentById()`", "`doEverything()`", "`handleAllRequests()`", "`runAnything(string code)`"], "answer": 0, "explain": "Keep tools focused." },
  { "q": "Which permission does the fine-grained personal access token need?", "options": ["Copilot Requests", "Repository admin", "Delete packages", "Read:org"], "answer": 0, "explain": "Slide 15." },
  { "q": "Where should the token go?", "options": ["The environment variable COPILOT_GITHUB_TOKEN", "A string literal in Program.cs", "The page's HTML", "The README"], "answer": 0, "explain": "Never hard-code secrets (slide 13)." },
  { "q": "Which call runs the weather agent on a prompt?", "options": ["`agent.RunAsync(prompt)`", "`agent.Ask(prompt)`", "`copilotClient.Send(prompt)`", "`weatherTool.Invoke(prompt)`"], "answer": 0, "explain": "It returns an AgentResponse." },
  { "type": "match", "q": "Match each deployment option to its description.", "pairs": [["Fine-grained personal access token", "one token with Copilot Requests permission"], ["GitHub OAuth", "each user signs in and passes their own token"], ["Azure-hosted model", "the school's model instead of GitHub-hosted inference"], ["COPILOT_GITHUB_TOKEN", "where the token is read from"]], "explain": "Slides 14 and 15." }
]
```
