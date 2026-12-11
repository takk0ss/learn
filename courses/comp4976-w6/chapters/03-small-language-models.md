---
title: "Small language models are compact LLMs you download and run locally: made small by distillation, pruning and quantization, called from C#"
minutes: 14
---

SLMs count toward the final's **7 AI questions** (with MCP in week 9 and the Copilot SDK in week 11).

## Compact models that run on your computer

Slide 3:

- **Definition:** SLMs are *compact versions of large language models (LLMs), typically ranging from a few million to ~10 billion parameters. You can download these models onto your computer.*
- **Purpose:** designed for efficiency, they do natural language tasks such as **summarization, translation and Q&A on resource-constrained devices**.
- **Comparison:** *while LLMs like GPT-5 may have trillions of parameters, SLMs focus on doing fewer things well.*

Size in practice: a parameter stored as a 16-bit number takes 2 bytes, so a 3.8-billion-parameter model needs about 7.6 GB. Stored at 4 bits it needs about 1.9 GB, small enough for a laptop. That reduction is quantization, the third technique below.

## Four ways to make a model smaller

Slide 4:

| Technique | What it does |
|---|---|
| **Knowledge distillation** | a smaller **student** model learns from a larger **teacher** model |
| **Pruning** | removes redundant or less impactful **parameters** |
| **Quantization** | reduces **numerical precision** to save memory and compute |
| **Architecture tweaks** | streamlined layers and tokenization for faster inference |

## Benefits, uses and examples

Slide 5: **efficiency** (lower latency, less energy, faster deployment) and **privacy** (on-device apps where data should not leave the device). Use cases: mobile assistants, customer support bots, real-time translation, domain-specific tools such as healthcare and finance. A clinic can summarize patient notes with a local model and no record ever leaves the building.

Slide 6, popular SLMs: **Llama3.2-1B (Meta), Qwen2.5-1.5B (Alibaba), Phi-3.5-Mini-3.8B (Microsoft).** The number in each name is the parameter count. The trend: SLMs are *sustainable, customizable alternatives to LLMs*, with more open-source, task-tuned models expected for edge and enterprise use.

![Tools that run models locally: LM Studio, vLLM, LocalAI, Ollama, Docker Model Runner, VS Code with the AI Toolkit extension, GPT4ALL (W6 SLM deck, slide 2)](courses/comp4976-w6/figures/slm-local-runtimes.png)

## Three demos, two SDK styles

Each demo runs a model locally and calls it from a C# console app.

| Demo | Model host | Local endpoint | C# SDKs |
|---|---|---|---|
| 1 | **Ollama** (`ollama pull phi3:latest`) | `http://localhost:11434` | OllamaSharp; Semantic Kernel |
| 2 | **AI Toolkit** extension in VS Code (an ONNX Mistral 7B) | `http://localhost:5272/v1/` | OpenAI; Semantic Kernel |
| 3 | **Docker Model Runner** (`docker model pull ai/deepseek-r1-distill-llama`) | `http://localhost:12345/engines/llama.cpp/v1` | OpenAI; Semantic Kernel |

Ollama's commands: `ollama pull`, `ollama list` (or `ollama ls`), `ollama show phi3:latest`. Docker's runner is switched on with `docker desktop enable model-runner --tcp=12345`.

Demo 1 with OllamaSharp keeps a chat history and streams the reply:

```csharp
using Microsoft.Extensions.AI;
using OllamaSharp;

IChatClient chatClient = new OllamaApiClient(new Uri("http://localhost:11434/"), "phi3");
List<ChatMessage> chatHistory = new();

chatHistory.Add(new ChatMessage(ChatRole.User, Console.ReadLine()));
var response = "";
await foreach (ChatResponseUpdate item in chatClient.GetStreamingResponseAsync(chatHistory)) {
  Console.Write(item.Text);          // print each piece as it arrives
  response += item.Text;
}
chatHistory.Add(new ChatMessage(ChatRole.Assistant, response));  // remember the answer
```

Demos 2 and 3 use the **OpenAI SDK against a local OpenAI-compatible server**: only the endpoint changes, and the API key is the placeholder `"unused"`:

```csharp
OpenAIClientOptions options = new() { Endpoint = new Uri("http://localhost:5272/v1/") };
ChatClient client = new OpenAIClient(new ApiKeyCredential("unused"), options)
                        .GetChatClient("mistral-7b-v02-int4-cpu");
var response = await client.CompleteChatAsync("Analyze the sentiment of these reviews: ...");
Console.WriteLine(response.Value.Content[0].Text);
```

**Semantic Kernel** wraps either host: `Kernel.CreateBuilder()`, then `AddOllamaChatCompletion("phi3", uri)` or `AddOpenAIChatCompletion(modelId, apiKey, endpoint)`, then `kernel.GetRequiredService<IChatCompletionService>()`, a `ChatHistory` with a system message, and `GetStreamingChatMessageContentsAsync`. Settings like `MaxTokens = 50` and `Temperature = 1` go in `OpenAIPromptExecutionSettings`.

```quiz
[
  { "q": "What parameter range does the deck give for SLMs?", "options": ["A few million to about 10 billion", "1 to 10 trillion", "Exactly 1 billion", "Under 1,000"], "answer": 0, "explain": "Slide 3." },
  { "q": "Which technique trains a small student model from a large teacher model?", "options": ["Knowledge distillation", "Pruning", "Quantization", "Tokenization"], "answer": 0, "explain": "Slide 4." },
  { "q": "Which technique reduces numerical precision to save memory?", "options": ["Quantization", "Distillation", "Pruning", "Fine-tuning"], "answer": 0, "explain": "Slide 4." },
  { "q": "Why is an SLM a good fit for a health app that must keep data on the device?", "options": ["Privacy: it runs locally, so data need not leave the device", "It has trillions of parameters", "It requires a cloud subscription", "It cannot be quantized"], "answer": 0, "explain": "Slide 5." },
  { "q": "Which is Microsoft's SLM on slide 6?", "options": ["Phi-3.5-Mini-3.8B", "Llama3.2-1B", "Qwen2.5-1.5B", "GPT-5"], "answer": 0, "explain": "Llama is Meta's, Qwen is Alibaba's." },
  { "q": "Which command downloads the Phi-3 model into Ollama?", "options": ["`ollama pull phi3:latest`", "`ollama install phi3`", "`docker pull phi3`", "`dotnet add package phi3`"], "answer": 0, "explain": "Then `ollama list` shows it." },
  { "q": "Demos 2 and 3 call a local model with the OpenAI SDK. What changes compared with calling OpenAI's cloud?", "options": ["The endpoint URL (and the key is a placeholder)", "The programming language", "Nothing; it calls the cloud", "The model must be GPT-5"], "answer": 0, "explain": "Local OpenAI-compatible servers." },
  { "type": "match", "q": "Match each C# type to its SDK.", "pairs": [["`OllamaApiClient`", "OllamaSharp"], ["`OpenAIClient` with a local Endpoint", "OpenAI SDK"], ["`Kernel.CreateBuilder()`", "Semantic Kernel"], ["`IChatClient`", "Microsoft.Extensions.AI"]], "explain": "The SLM demos." }
]
```
