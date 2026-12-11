---
title: "MCP servers expose tools that an AI model calls; then the 15 midterm practice questions on Docker, MCP and Aspire, word for word"
minutes: 18
---

## An MCP server exposes tools an AI model can call

**MCP is the Model Context Protocol** (midterm Q46): an open standard for how an AI application gets context from outside the model. An **MCP server** offers **tools** (functions with a name, a description and typed parameters); an **MCP client**, such as Copilot chat in VS Code, lists those tools, and the model decides when to call one. Messages are **JSON** (Q55, JSON-RPC), sent over standard input/output locally or over **HTTP** remotely (Q65).

Lab 9 builds one as an **Azure Functions** app over the Hilltop University student data (the same students as the gRPC lab), deploys it to Azure, and tests it from VS Code. Its tools answer questions like:

- *Who is the youngest student at Hilltop University?*
- *How many students are studying Medicine at Hilltop University?*
- *Who are the females at Hilltop University?*
- *Which students have first name Ann / last name Smith at Hilltop University?*

The model reads "How many study Medicine?", picks a tool such as `GetStudentsBySchool` from its description, calls it with `school = "Medicine"`, gets JSON back, and answers in a sentence. The lab pins `Microsoft.Azure.Functions.Worker` version 2.0.0.

The midterm's view of MCP (Q21, Q29, Q52) is broader: a protocol **to define and exchange contextual data between models**, which **enables interoperability between heterogeneous models**, used for **context-aware simulation and decision support**.

## The midterm practice questions, word for word

These are the instructor's practice questions on this week's topics, with options in their original order and answers from your answer key. In Q2 the lab password is replaced with `<password>`.

```quiz
[
  { "q": "2. What happens when you execute this docker command in a terminal window with a -p option? docker run --cap-add SYS_PTRACE -e ACCEPT_EULA=Y -e MSSQL_SA_PASSWORD=<password> -p 1444:1433 --name azsql -d mcr.microsoft.com/azure-sql-edge", "options": ["a. Port 1433 in the container is mapped to ports 1433 and 1444 on the host machine.", "b. Port 1443 in the host computer is mapped to port 1444 on the container.", "c. Port 1433 in the container is mapped to port 1444 on the host computer.", "d. Docker CLI will issue the error: \"Invalid syntax - using hyphen is not allowed with the -p option.\"", "e. All Docker AI Toolkit containers run on ports 1433 and 1444."], "answer": 2, "shuffle": false, "explain": "c. -p host:container. Lesson: Docker." },
  { "q": "6. _____ is a tool for defining and running multi-container Docker applications.", "options": ["a. Docker Swarm", "b. Docker Hub", "c. Docker Cloud", "d. Docker Compose", "e. Docker Volume"], "answer": 3, "shuffle": false, "explain": "d. Lesson: Docker." },
  { "q": "19. Which Docker command displays a list of networks, including those created by Docker?", "options": ["a. docker network ls", "b. docker networks", "c. docker net", "d. docker-compose network ls", "e. docker-compose networks"], "answer": 0, "shuffle": false, "explain": "a. Lesson: Docker." },
  { "q": "21. What is the primary purpose of the Model Context Protocol (MCP) in server environments?", "options": ["a. To monitor hardware performance", "b. To compress server logs", "c. To manage user authentication", "d. To generate AI models", "e. To define and exchange contextual data between models"], "answer": 4, "shuffle": false, "explain": "e. Section above." },
  { "q": "24. The following Docker command: docker push user_name/repository_name is used to:", "options": ["a. Activate default VM machine", "b. Push changes done in a docker image into Docker Hub", "c. Build an image", "d. Commit changes done in a docker image", "e. Activate an image"], "answer": 1, "shuffle": false, "explain": "b. Lesson: Docker." },
  { "q": "27. What is the following Docker command used for? docker exec -it container_id bash", "options": ["a. Activate default VM machine", "b. Access a running container", "c. Build an image", "d. Commit changes done in an docker image", "e. Stop a running container"], "answer": 1, "shuffle": false, "explain": "b. Lesson: Docker." },
  { "q": "29. What is a key benefit of using MCP in distributed systems?", "options": ["a. It reduces power consumption", "b. It increases screen resolution", "c. It replaces cyber security administrators", "d. It eliminates the need for databases", "e. It enables interoperability between heterogeneous models"], "answer": 4, "shuffle": false, "explain": "e. Section above." },
  { "q": "35. Consider the following docker command: docker push bingo/ringo:tango. What do the components bingo, ringo & tango represent on docker hub?", "options": ["a. bingo is a tag; ringo is a username; tango is a repository", "b. bingo is a username; ringo is a repository; tango is a tag", "c. bingo is a username; ringo is a tag; tango is a repository", "d. bingo is a tag; ringo is a repository; tango is a username"], "answer": 1, "shuffle": false, "explain": "b. username/repository:tag. Lesson: Docker." },
  { "q": "46. What does MCP stand for in the context of server management?", "options": ["a. Minecraft Control Panel", "b. Model Context Protocol", "c. Managed Control Protocol", "d. Multi-Channel Processor", "e. Modular Computing Platform"], "answer": 1, "shuffle": false, "explain": "b." },
  { "q": "52. Which of the following is a common use case for MCP servers?", "options": ["a. Context-aware simulation and decision support", "b. Image compression", "c. Email delivery", "d. Video streaming", "e. Audio Streaming"], "answer": 0, "shuffle": false, "explain": "a." },
  { "q": "55. Which data format is commonly used for MCP message exchange?", "options": ["a. YAML", "b. CSV", "c. HTML", "d. JSON", "e. XML"], "answer": 3, "shuffle": false, "explain": "d. JSON-RPC messages." },
  { "q": "65. Which protocol is MCP most likely to use for communication over the network?", "options": ["a. FTP", "b. SMTP", "c. HTTP", "d. SNMP", "e. gRPC"], "answer": 2, "shuffle": false, "explain": "c. The lab's Azure Functions server is reached over HTTP." },
  { "q": "66. Docker containers are based on open standard,", "options": ["a. allowing containers to run only on all major Linux distributions.", "b. allowing containers to run only on all Microsoft operating systems.", "c. allowing containers to run on all major Linux distributions, Mac OS and Microsoft operating systems", "d. allowing containers to only run in the cloud.", "e. allowing containers to only run in VirtualBox virtual machines"], "answer": 2, "shuffle": false, "explain": "c. Lesson: Docker." },
  { "q": "68. Which deployment environment is commonly targeted by .NET Aspire applications?", "options": ["a. Mobile devices", "b. Gaming consoles", "c. On-premises servers", "d. Cloud platforms", "e. Embedded systems"], "answer": 3, "shuffle": false, "explain": "d. Cloud-native apps. Lesson: Aspire." },
  { "q": "70. In a .NET Aspire solution, which command do you add to a project's Program.cs file so that it participates in the plumbing for observability, resilience, and service-to-service communication?", "options": ["a. builder.AddServiceDefaults();", "b. builder.AddAspireDefaults();", "c. builder.AddServiceAgent();", "d. builder.AddAspireAgent();", "e. builder.AddAspire();"], "answer": 0, "shuffle": false, "explain": "a. Lesson: Aspire." }
]
```
