---
title: "Mock Foundation Models, testing, SwiftData, photos, charts and localization questions in the final's format: 15 multiple choice and 6 matching rows"
minutes: 15
---

These six topics give the final 21 questions: Testing 6, Foundation Models 5, Charts 3, SwiftData 3, Localization 2, Photos 2. The 21 below are new, in the instructor's style, and none repeats a lesson or midterm question. Aim for about 50 seconds each.

## Multiple choice

```quiz
[
  {
    "q": "Which is NOT listed as something the Foundation Models framework supports?",
    "options": ["Cloud model training", "Text generation", "Structured output", "Tool calling"],
    "answer": 0,
    "explain": "The script lists text generation, structured output, tool calling and image understanding."
  },
  {
    "q": "Which call returns a `LanguageModelSession.Response<QuizQuestion>`?",
    "options": ["`session.respond(to: prompt, generating: QuizQuestion.self)`", "`session.respond(to: prompt)`", "`session.generate(QuizQuestion.self)`", "`JSONDecoder().decode(QuizQuestion.self, from: prompt)`"],
    "answer": 0,
    "explain": "`QuizQuestion` must be marked `@Generable`."
  },
  {
    "q": "An app keeps one `LanguageModelSession` as a property and asks two questions. What does the second question see?",
    "options": ["The first question and answer, as context", "Nothing: every respond call starts fresh", "Only the first answer's title", "An error, because a session answers once"],
    "answer": 0,
    "explain": "A session maintains conversation context."
  },
  {
    "q": "Which statement about unit tests and UI tests is correct?",
    "options": ["UI tests launch the app and are slower but more realistic", "Unit tests launch the app in the simulator", "UI tests are the most numerous in the pyramid", "Unit tests need accessibility identifiers"],
    "answer": 0,
    "explain": "Unit tests are fast, isolated and most numerous."
  },
  {
    "q": "A test calls the real weather API. Which problem does the deck NOT list?",
    "options": ["It cannot use XCTAssertEqual", "It becomes slow", "It becomes unreliable", "It depends on internet connectivity"],
    "answer": 0,
    "explain": "The fix is a protocol and a mock service."
  },
  {
    "q": "In `MockWeatherService`, why is `value` a `var`?",
    "options": ["So each test can set the temperature it expects", "Protocols forbid let properties", "XCTest only reads var properties", "So the mock can call the real API"],
    "answer": 0,
    "explain": "`mock.value = 25`, then assert the ViewModel shows 25."
  },
  {
    "q": "Which query finds the Add Task button in a UI test?",
    "options": ["`app.buttons[\"addButton\"]`", "`app.staticTexts[\"addButton\"]`", "`app.find(\"Add Task\")`", "`XCUIButton(\"addButton\")`"],
    "answer": 0,
    "explain": "It matches `.accessibilityIdentifier(\"addButton\")`."
  },
  {
    "q": "Which feature is listed for SwiftData rather than CoreData?",
    "options": ["Integrates seamlessly with SwiftUI", "More features", "More mature", "Uses .xcdatamodeld files"],
    "answer": 0,
    "explain": "CoreData is older, more mature and has more features."
  },
  {
    "q": "A view swipes a row to delete a Movie. Which line removes it from storage?",
    "options": ["`modelContext.delete(item)`", "`movies.remove(at: offset)`", "`item = nil`", "`modelContainer.remove(item)`"],
    "answer": 0,
    "explain": "@Query's array is read-only; changes go through the model context."
  },
  {
    "q": "Which property wrapper turns `movie` into something a TextField can bind to with `$movie.title`?",
    "options": ["`@Bindable`", "`@Query`", "`@Model`", "`@Environment`"],
    "answer": 0,
    "explain": "`@Bindable var movie: Movie` in AddEditMovieView."
  },
  {
    "q": "Which framework must be imported to use `PhotosPicker`?",
    "options": ["`PhotosUI`", "`Photos`", "`UIKit`", "`SwiftData`"],
    "answer": 0,
    "explain": "`import PhotosUI` in EditMovieView."
  },
  {
    "q": "After the user picks a photo, what turns the `PhotosPickerItem` into bytes?",
    "options": ["`try await selectedItem?.loadTransferable(type: Data.self)`", "`UIImage(named: selectedItem)`", "`selectedItem.data`", "`Data(contentsOf: selectedItem)`"],
    "answer": 0,
    "explain": "Then `UIImage(data:)` and `Image(uiImage:)` show it."
  },
  {
    "q": "Which value hides a chart's legend?",
    "options": ["`.chartLegend(.hidden)`", "`.legend(false)`", "`.chartStyle(.plain)`", "`.foregroundStyle(.clear)`"],
    "answer": 0,
    "explain": "The script leaves it commented out."
  },
  {
    "q": "What does `angularInset` set on a SectorMark?",
    "options": ["The gap between slices", "The size of the hole", "The slice's corner rounding", "Where the label goes"],
    "answer": 0,
    "explain": "innerRadius makes the hole, cornerRadius rounds, annotation places the label."
  },
  {
    "q": "The catalog has the key hello in English only, and the device language is French. What does `Text(\"hello\")` show?",
    "options": ["Hello World, the development language", "hello", "Nothing", "Bonjour le monde"],
    "answer": 0,
    "explain": "A missing translation falls back to the development language."
  }
]
```

## Matching

```quiz
[
  {
    "type": "match",
    "q": "Match each name to what it does.",
    "pairs": [
      ["SystemLanguageModel.default", "the on-device model, with isAvailable"],
      ["XCTestCase", "the class a unit test subclasses"],
      ["XCUIApplication", "launches and drives the app in a UI test"],
      ["#Predicate", "keeps or drops each object in a query"],
      ["SectorMark", "one slice of a pie or donut"],
      ["String Catalog", "Localizable.xcstrings, keys with values per language"]
    ],
    "explain": "One from each topic."
  }
]
```
