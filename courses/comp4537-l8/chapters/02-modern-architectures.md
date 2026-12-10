---
title: "Modern web architectures and why they appeared"
minutes: 10
---

Slides 15 to 19 extend lecture 2's monolith, layered and microservices with seven newer patterns, then list the pressures that produced them. Expect a definition to match or a "which architecture" scenario.

## Seven architectures in one line each (slides 16 and 17)

| Architecture | Slide's definition | Recognise it by |
|---|---|---|
| **Microservices** | *breaking down applications into smaller, independent services that communicate with each other often over APIs*; *Single Responsibility Principle (modularity), scalability, each service for a specific function, facilitates CI/CD* | one service per function, deployed on its own |
| **Serverless** | *developers don't need to worry about the underlying infrastructure and focus solely on the business logic … the cloud provider automatically handles the deployment, scaling, and server management* | AWS Lambda, Azure Functions, Google Cloud |
| **API-first** | *applications are designed with the API as the primary focus, ensuring that the API server (backend) is robust, scalable, and flexible* | the API is designed before any client |
| **Edge computing** | *rather than processing all data in a centralized data center, edge computing processes data closer to the source of data (like a user's device). This reduces latency* | processing near the user |
| **Headless** | *decouples the frontend presentation layer from the backend logic and data layers … allows for multiple frontends (web, mobile, IoT) to use the same backend*; popular in CMS systems | one content backend, many frontends over APIs |
| **Domain-Driven Design (DDD)** | *promoting a separation of concerns and modularity by dividing the system into bounded contexts* | bounded contexts |
| **DOMA** | Domain-Oriented Microservice Architecture: Uber's microservices *grew rapidly, leading to hundreds of services with overlapping responsibilities and no clear boundaries*, so they were grouped into domains | Uber, too many services |

A worked scenario: a news company keeps one content store and serves it to a website, a phone app and smart TVs. The presentation is decoupled from the content, which arrives over APIs: **headless**. If the same company moves its image resizing into functions the cloud runs on demand with no servers to manage: **serverless**.

## Why architectures changed (slide 18)

*Architectures provide options for developers to consider, for specific requirement.* The slide's pressures, each with the pattern it pushes toward:

- **Increasing user expectations**: *fast, reliable, and always available*.
- **Mobile and IoT devices**: many screen sizes and *billion of IoT nodes* → headless, API-first.
- **Modularity** → microservices adoption.
- **Serverless computing**: *run code in response to events without managing the underlying infrastructure, leading to cost savings and scalability*.
- **API-first design**: easier to connect third-party services and add functions.
- **Simpler deployment, scaling and management** → containers and orchestration.
- **AI and ML integration**: architectures must handle AI workloads.
- **Security concerns**: *modern web architectures prioritize security*.
- **Low latency** → computing pushed toward client devices (edge).
- **Resilience and fault isolation**: *in microservices when one module is down, it does not take down the whole application*.
- **Continuous deployment**: *updating one module does not need shutting down entire application*.

The last two are the monolith's weaknesses from lecture 2 turned around: there, adding a feature meant shutting down the whole app and recompiling.

## AI web architectures (slide 19), lightly

Slide 19 lists microservices for AI (one service per AI function), AI-as-a-Service (pre-trained models from Google Cloud AI, AWS AI Services, Azure Cognitive Services) and AutoML or no-code AI (AutoML, H2O, Hugging Face, Kaggle). The exam email excludes *how to host a pre-trained language model, or any AI related*, so treat this slide as context only. Slide 20's Sentimenter demo is an API-centric sentiment-analysis app: the same client, API server and model shape as the term project.

```quiz
[
  { "q": "A company's content backend serves the same articles over APIs to a website, a mobile app and smart TVs. Which architecture?", "options": ["Headless", "Edge computing", "Serverless", "Monolithic"], "answer": 0, "explain": "Headless decouples the presentation from the backend so several frontends use one backend (slide 17)." },
  { "q": "Which architecture lets developers *focus solely on the business logic* while the cloud provider handles deployment, scaling and servers?", "options": ["Serverless", "Microservices", "Domain-Driven Design", "API-first"], "answer": 0, "explain": "Slide 16: serverless, with AWS Lambda and Azure Functions as examples." },
  { "q": "What problem led Uber toward DOMA?", "options": ["Hundreds of microservices with overlapping responsibilities and no clear boundaries", "A monolith that could not scale", "Too much latency at the edge", "No API documentation"], "answer": 0, "explain": "Slide 17: rapid growth gave hundreds of services with overlapping responsibilities; DOMA groups them into domains." },
  { "q": "True or false: edge computing processes data in a central data center to reduce latency.", "type": "tf", "answer": false, "explain": "The opposite: it processes data *closer to the source of data (like a user's device)*." },
  { "q": "Match each architecture with its defining idea.", "type": "match", "pairs": [["Microservices", "independent services, one function each"], ["API-first", "the API is the primary focus"], ["DDD", "bounded contexts"], ["Edge computing", "processing near the data source"], ["Serverless", "provider manages infrastructure"]], "explain": "Slides 16 and 17." },
  { "type": "free", "q": "Give three reasons from lecture 8 why modern web architectures moved away from the monolith.", "model": "Modularity: microservices give each function its own service. Resilience and fault isolation: one module down does not take down the whole application. Continuous deployment: updating one module does not mean shutting down the entire application. Others: scalability, mobile and IoT clients, low latency, serverless cost savings.", "points": ["modularity / single responsibility", "fault isolation", "partial or continuous deployment", "any further valid pressure (IoT, latency, scaling, user expectations)"], "rows": 4, "explain": "Slide 18." }
]
```
