---
title: "Data in and out: URLSession downloads, JSONDecoder decodes into Codable structs, FileManager finds the documents folder"
minutes: 14
---

Week 4's REST script and week 6's scripts on loading JSON, reading and writing text, and debugging. The midterm asked six questions here (41, 54, 66, 67, 69, 75) plus `_printChanges()` and `dump()`.

## Codable maps JSON onto a struct

The REST script calls `https://apipool.azurewebsites.net/api/toons`, which returns an array of objects like `{"id": 1, "firstName": "Fred", "lastName": "Flintstone", ...}`. The first step is a struct whose property names and types match the JSON keys, adopting **Codable**, *a type that can convert itself in and out of an external representation* such as JSON:

```swift
struct Toon: Codable {
    var id: Int
    var lastName: String
    var firstName: String
    var occupation: String
    var pictureUrl: String
    var votes: Int
}
```

Codable is Encodable plus Decodable. Midterm question 75: the first step in decoding a JSON file is to create a Codable struct matching its structure.

## URLSession downloads, JSONDecoder decodes

```swift
func decodeAPI(completion: @escaping ([Toon]) -> ()) {
    guard let url = URL(string: "https://apipool.azurewebsites.net/api/toons") else { return }
    let task = URLSession.shared.dataTask(with: url) { data, response, error in
        if let data = data {
            do {
                let toons = try JSONDecoder().decode([Toon].self, from: data)
                DispatchQueue.main.async { completion(toons) }
            } catch {
                print(error)
            }
        }
    }
    task.resume()
}
```

| Piece | Role |
|---|---|
| `URLSession` | *provides an API for downloading data from and uploading data to endpoints indicated by URLs*; `.shared` is the singleton for basic requests |
| `dataTask(with:)` | creates a task; its completion handler gets `data`, `response` (an `HTTPURLResponse` for HTTP) and `error` (nil on success) |
| `resume()` | starts the task; *after you create the task, you must start it* |
| `JSONDecoder().decode([Toon].self, from: data)` | turns the bytes into `[Toon]`; it throws, so it is in `do`/`try`/`catch` |
| `DispatchQueue.main.async` | runs the update on the main thread, where all UI changes must happen |
| `@escaping` | the completion closure is called after `decodeAPI` has returned |

The view stores the result in `@State var toons: [Toon]` and calls the function in **`.onAppear`**, which *adds an action to perform when this view appears*:

```swift
.onAppear {
    self.decodeAPI { toons in self.toons = toons }
}
```

Each row loads its picture with `AsyncImage(url: URL(string: toon.pictureUrl))`, which shows a `ProgressView()` placeholder until the image arrives.

## A JSON file in the app bundle

Week 6's LoadJSON script reads `students.json` that was dragged into the project:

```swift
class JsonLoader: ObservableObject {
    @Published var students = [Student]()
    init() { loadData() }
    func loadData() {
        guard let url = Bundle.main.url(forResource: "students", withExtension: "json") else {
            print("json file not found"); return
        }
        let data = try? Data(contentsOf: url)
        let students = try? JSONDecoder().decode([Student].self, from: data!)
        self.students = students!
    }
}
```

`Bundle.main` is the app's own files. `Student` adopts `Codable, Identifiable`, so the view can write `List(data.students) { item in ... }` with no `id:`.

## Text files in the documents directory

Every app gets a private directory for documents, backed up with iCloud:

```swift
func getDocDir() -> URL {
    let paths = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)
    return paths[0]
}
let url = getDocDir().appendingPathComponent("gandhi.txt")
try str.write(to: url, atomically: true, encoding: .utf8)   // write
let text = try String(contentsOf: url)                      // read
FileManager.default.fileExists(atPath: url.path)             // check
```

**FileManager** examines and changes the file system (midterm question 66). `urls(for:in:)` **returns an array of URLs** for the requested directory in the given domain, which is why the code takes `paths[0]`. The posted midterm key for question 69 says it creates a new directory; that is wrong, as flagged in the Final module. `atomically: true` writes to a temporary file first, so the data is written all at once or not at all.

## Four debugging tools

| Tool | What it does |
|---|---|
| `print()` | writes to the console (View > Debug Area > Activate Console); inside `body` write `let _ = print(...)` |
| `let _ = Self._printChanges()` | prints **what caused the view's body to be re-evaluated**, for example `@isTrue changed` |
| `dump(object)` | prints a detailed, nested description of a value, most useful for classes |
| a breakpoint | click the line number; the app pauses there in the simulator so you can inspect variables |

Midterm question 51's key calls `_printChanges()` a way "to visually represent the changes in a view"; the script's own description is the one above.

```quiz
[
  {
    "q": "Which Swift class provides the networking API for downloading data from a URL?",
    "options": ["URLSession", "FileManager", "JSONDecoder", "DispatchQueue"],
    "answer": 0,
    "explain": "Midterm questions 41 and 67."
  },
  {
    "q": "A dataTask is created but nothing is ever downloaded. What was forgotten?",
    "options": ["Calling `task.resume()`", "Calling `JSONDecoder()`", "Adding `@State`", "Using `DispatchQueue.main`"],
    "answer": 0,
    "explain": "A task does nothing until it is resumed."
  },
  {
    "q": "Which line decodes downloaded `data` into an array of Toon?",
    "options": ["`try JSONDecoder().decode([Toon].self, from: data)`", "`JSONDecoder().decode(data)`", "`try Toon(json: data)`", "`try JSONSerialization.decode([Toon], data)`"],
    "answer": 0,
    "explain": "The type to decode is passed as `[Toon].self`; decode throws, so it needs try."
  },
  {
    "q": "Why does the REST script wrap `completion(toons)` in `DispatchQueue.main.async`?",
    "options": ["UI updates must happen on the main thread, and the completion handler runs on a background one", "To make the download faster", "To retry on failure", "Because JSONDecoder requires it"],
    "answer": 0,
    "explain": "The same pattern updates @Published properties in the Firebase view models."
  },
  {
    "type": "match",
    "q": "Match each API to its job.",
    "pairs": [
      ["Codable", "converts a type to and from JSON"],
      ["Bundle.main.url(forResource:withExtension:)", "finds a file shipped in the app"],
      ["FileManager.default.urls(for:in:)", "returns the URLs of a system directory"],
      [".onAppear", "runs code when a view appears"],
      ["AsyncImage", "loads and shows an image from a URL"]
    ],
    "explain": "Weeks 4 and 6."
  },
  {
    "q": "What does `let _ = Self._printChanges()` in a view's body print?",
    "options": ["What caused the body to be re-evaluated", "A screenshot of the view", "Every property's type", "The view's frame"],
    "answer": 0,
    "explain": "A debugging aid; see the note on midterm question 51."
  },
  {
    "q": "What does `dump(schoolRegister)` do?",
    "options": ["Prints a detailed, nested description of the object", "Deletes the object", "Saves it to a file", "Converts it to JSON"],
    "answer": 0,
    "explain": "Midterm question 70."
  }
]
```
