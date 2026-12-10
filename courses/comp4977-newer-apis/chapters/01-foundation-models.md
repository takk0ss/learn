---
title: "Foundation Models gives Swift the on-device model behind Apple Intelligence: a LanguageModelSession answers respond(to:), and @Generable returns Swift structs"
minutes: 12
---

Week 6's script "Building iOS App with Apple Intelligence Using Foundation Models". The final gives this topic 5 questions. The script is short, so every name in it is fair game: the framework, the session class, the two `respond` calls, `@Generable` and the availability check.

## The framework is the model behind Apple Intelligence

Foundation Models gives Swift developers direct access to the large language model behind Apple Intelligence through a native Swift API. The script lists four things it supports: **text generation, structured output, tool calling and image understanding**, all while keeping user data private. The model runs on the device, so a prompt never leaves the phone and no request is billed.

The prerequisites are a checklist the exam can turn into a "which is NOT required" question:

| Needed | Not needed |
|---|---|
| Xcode 26 or later | an API key |
| iOS 26 or later | a Swift package (the framework is built into the SDK) |
| a device that supports Apple Intelligence | an internet connection |
| Apple Intelligence turned on in Settings | a Firebase project |

The import is `import FoundationModels`.

## A LanguageModelSession sends the prompt and keeps the conversation

The script wraps the model in a small service class:

```swift
import Foundation
import FoundationModels

@Observable
class AIService {
    private let session = LanguageModelSession()

    func ask(_ prompt: String) async throws -> String {
        let response = try await session.respond(
            to: prompt
        )
        return response.content
    }
}
```

"A LanguageModelSession maintains conversation context and communicates with the model." Three things to read off this code:

- `respond(to:)` is **async throws**, so the call needs `try await`.
- The answer text is in `response.content`.
- The session is kept as a property, so a second question in the same session sees the first one. A new `LanguageModelSession()` starts with no history.

The view calls it from a button. A button's action is synchronous, so the async call goes inside a `Task`:

```swift
Button("Ask Apple Intelligence") {
    Task {
        isLoading = true
        do {
            answer = try await ai.ask(question)
        } catch {
            answer = error.localizedDescription
        }
        isLoading = false
    }
}
.buttonStyle(.borderedProminent)
```

While `isLoading` is true the view shows a `ProgressView()`, and the answer sits in a `ScrollView` because a model's reply can be long. Asked "How many countries are in Africa?", the app shows the model's sentence in that scroll view.

## @Generable makes the model fill in a Swift struct

"One of the most impressive features is generating Swift objects directly." Mark a struct `@Generable` and ask for that type with `generating:`:

```swift
@Generable
struct QuizQuestion {
    let question: String
    let answer: String
}

let response: LanguageModelSession.Response<QuizQuestion> =
    try await session.respond(to: prompt, generating: QuizQuestion.self)
let quiz = response.content      // a QuizQuestion, not a String
```

The response type is generic: `Response<String>` for plain text, `Response<QuizQuestion>` for structured output. `response.content` is then a real `QuizQuestion`, so the view reads `quiz.question` and `quiz.answer` with no JSON parsing. This is the "structured output" item in the framework's list.

Beyond the script, two related names are worth knowing: `@Guide(description:)` on a property tells the model what to put in that field, and `LanguageModelSession(instructions:)` gives the session standing instructions (for example "Answer in one sentence") that apply to every prompt.

## Check availability before asking

The model is missing on older devices and when Apple Intelligence is off, so the script checks first:

```swift
if SystemLanguageModel.default.isAvailable {
    print("Model available")
} else {
    print("Apple Intelligence unavailable")
}
```

`SystemLanguageModel.default` is the on-device model. An app should test it and hide or disable the AI feature when it returns false, rather than let `respond` throw.

## Names to match

| Name | What it is |
|---|---|
| `FoundationModels` | the framework to import |
| `LanguageModelSession` | keeps context and talks to the model |
| `respond(to:)` | async throws; sends a prompt, returns a response |
| `response.content` | the generated text or object |
| `@Generable` | lets the model produce an instance of this struct |
| `respond(to:generating:)` | asks for a `@Generable` type |
| `SystemLanguageModel.default.isAvailable` | whether the model can be used on this device |

```quiz
[
  {
    "q": "Which class maintains conversation context and communicates with the model?",
    "options": ["`LanguageModelSession`", "`SystemLanguageModel`", "`AIService`", "`URLSession`"],
    "answer": 0,
    "explain": "The script's own sentence. `AIService` is the class the script writes around it."
  },
  {
    "q": "Which is NOT a prerequisite in the script?",
    "options": ["An API key from Apple", "Xcode 26 or later", "A device that supports Apple Intelligence", "Apple Intelligence enabled on the device"],
    "answer": 0,
    "explain": "The framework is built into the SDK and the model runs on the device: no key, no package."
  },
  {
    "q": "Why is `ai.ask(question)` called inside `Task { }` in the button?",
    "options": ["It is async, and a button's action is synchronous", "Task makes the call run on a background server", "Task retries the call if it fails", "SwiftUI forbids `try` in a button"],
    "answer": 0,
    "explain": "`respond(to:)` is async throws, so it needs `try await` inside an async context."
  },
  {
    "q": "What does `@Generable` on `struct QuizQuestion` allow?",
    "options": ["The model can return a `QuizQuestion` directly", "The struct can be saved by SwiftData", "The struct can be decoded from JSON", "The struct can be shown in a Chart"],
    "answer": 0,
    "explain": "Used with `respond(to:generating: QuizQuestion.self)`; the result is `Response<QuizQuestion>`."
  },
  {
    "q": "Where is the generated answer in the value `respond(to:)` returns?",
    "options": ["`response.content`", "`response.text`", "`response.data`", "`response.body`"],
    "answer": 0,
    "explain": "The script returns `response.content`, for text and for structured output."
  },
  {
    "type": "tf",
    "q": "`SystemLanguageModel.default.isAvailable` is false on a device where Apple Intelligence is turned off.",
    "answer": true,
    "explain": "The model needs a supported device with Apple Intelligence enabled; check before calling `respond`."
  }
]
```
