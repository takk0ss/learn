---
title: "The Fall 2025 midterm: the 16 state, binding and data questions"
minutes: 8
---

These are the Fall 2025 midterm's questions, word for word, with the options in the paper's order and the posted answer key. Question numbers are the paper's. The instructor's style carries over to the final: short recall of an API name, a property wrapper or a line of output. Answer each one before opening its explanation. State and binding (weeks 3 and 9) and REST, JSON and files (weeks 4 and 6) are part of the final's 22 Swift and SwiftUI questions.

## @State owns a value and @Binding borrows it

```quiz
[
  {
    "q": "Question 11. What is the purpose of the `@State` property wrapper in SwiftUI?",
    "options": [
      "To store complex values that can be modified.",
      "To store simple values that cannot be modified.",
      "To store simple values that can be modified.",
      "To store complex values that cannot be modified."
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "`@State` holds simple values that the view owns and changes; changing one re-renders the view. Mark it `private`, since no other view should set it directly."
  },
  {
    "q": "Question 20. SwiftUI uses the _____ property wrapper to allow us to modify values inside a struct, which would normally not be allowed because structs are value types.",
    "options": [
      "@EnvironmentObject",
      "@ObservedObject",
      "@Published",
      "@State"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "View structs are immutable, so their stored properties cannot change. `@State` stores the value outside the struct, managed by SwiftUI, which is what makes it changeable."
  },
  {
    "q": "Question 6. ____ let us declare that one Swift value comes from elsewhere and should be shared in both places. Alternatively, it establishes a two-way read/write dependency.",
    "options": [
      "@Binding",
      "@EnvironmentObject",
      "@State",
      "@ObservedObject"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "**@Binding** is a reference to a value owned elsewhere (usually a parent's `@State`), giving the child two-way read/write access. The parent passes it with `$`: `ChildView(isOn: $isOn)`."
  },
  {
    "q": "Question 34. What is the difference between @Binding and @State?",
    "options": [
      "Sub-views use @State variables to modify @Binding variables in super-views.",
      "A @State variable cannot be created on its own.",
      "The @State variable is the original variable, and @Binding is used to modify that variable in a separate view.",
      "The @Binding callout is implicit and is always used by default."
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "The `@State` variable is the source of truth; `@Binding` in a child view refers to it so the child can change it. Pass it with `$`."
  },
  {
    "q": "Question 46. When would you use neither a @State nor @Binding callout?",
    "options": [
      "When you need better performance in your app.",
      "When you're working with a variable that is only used by one view.",
      "When your app is only on one screen.",
      "When you're working with a variable that is used in multiple views."
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "The key's answer is b: a value used only inside one view (for example a constant, or one that never changes after the view is created) can be a plain property. `@State` is for values the view changes; `@Binding` is for sharing with another view."
  },
  {
    "q": "Question 9. What type of binding is typically used to control the visibility of an alert in SwiftUI?",
    "options": [
      "@State var alertText: String",
      "@State var showAlert: Bool",
      "@Binding var alertTitle: String",
      "@ObservedObject var alertManager",
      "@EnvironmentObject var alertFlag"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "A Bool in `@State`, toggled to `true` to show the alert: `@State var showAlert = false` with `.alert(\"Title\", isPresented: $showAlert) { ... }`. SwiftUI sets it back to `false` when the alert is dismissed."
  }
]
```

## Classes are shared through ObservableObject and the environment

```quiz
[
  {
    "q": "Question 3. Which SwiftUl class is used to manage shared data across multiple views?",
    "options": [
      "SwiftObject",
      "LocalObject",
      "Binding",
      "Published",
      "Observable Object"
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "**ObservableObject** (a protocol, written as one word in code) makes a class observable; its `@Published` properties refresh every view that watches it through `@StateObject`, `@ObservedObject` or `@EnvironmentObject`. `@Published` and `Binding` are wrappers, not the class you share."
  },
  {
    "q": "Question 36. The _____ property is a value that is made available to your views through the application itself - it's shared data that every view can read.",
    "options": [
      "@BindingObject",
      "@EnvironmentObject",
      "@StateObject",
      "@ObservedObject"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "`@EnvironmentObject` reads a shared `ObservableObject` that an ancestor injected with `.environmentObject(obj)`; every descendant can read it without passing it down by hand."
  },
  {
    "q": "Question 49. What is the purpose of the @EnvironmentObject property wrapper in SwiftUI?",
    "options": [
      "To share data between views.",
      "To store data that can be modified.",
      "To store data that cannot be modified.",
      "To create a two-way connection between a view and its parent."
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "`@EnvironmentObject` shares one observable object with every view below the one that injected it."
  },
  {
    "q": "Question 76. What is the primary purpose of @Environment in SwiftUI?",
    "options": [
      "To store user preferences in UserDefaults",
      "To pass data between views using bindings",
      "To access system-provided values like color scheme or locale",
      "To manage view animations",
      "To decode JSON from the app bundle"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "`@Environment(\\.key)` reads values the system provides: `colorScheme`, `locale`, `horizontalSizeClass`, `dismiss`, `modelContext`."
  }
]
```

## URLSession fetches, JSONDecoder decodes, FileManager stores

Question 69's posted key is wrong; the explanation says why.

```quiz
[
  {
    "q": "Question 41. The Swift _____ class provides a complete networking API for uploading and downloading content.",
    "options": [
      "URLSession",
      "URLConnection",
      "URLServer",
      "URLProtocol"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "`URLSession` is the networking API: `let (data, _) = try await URLSession.shared.data(from: url)`."
  },
  {
    "q": "Question 67. Which class can be used to read REST data in SwiftUI applications?",
    "options": [
      "Alamofire",
      "URL URLSession",
      "WebSocketTask",
      "Core Data",
      "UserDefaults"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "`URLSession` reads REST data (option b is printed as \"URL URLSession\"). Alamofire is a third-party library; Core Data and UserDefaults are local storage."
  },
  {
    "q": "Question 54. Which Swift method is commonly used to decode JSON data into Swift types?",
    "options": [
      "JSONDecoder().encode()",
      "JSONSerialization.jsonObject()",
      "decodeJSON(from:)",
      "JSONDecoder().decode()",
      "parseJSONData()"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "`try JSONDecoder().decode([Student].self, from: data)` turns JSON `Data` into `Decodable` types. `encode` goes the other way."
  },
  {
    "q": "Question 75. What is the first step to decode a local JSON file in SwiftUI?",
    "options": [
      "Use URLSession.shared.dataTask",
      "Create a Codable struct matching the JSON structure",
      "Use NSJSONSerialization",
      "Import UIKit",
      "Use FileManager.default.contents"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "First declare a `Codable` struct whose properties match the JSON keys; then load the file from the bundle and `JSONDecoder().decode` it into that struct."
  },
  {
    "q": "Question 66. The SwiftUI _____ object lets you examine the contents of the file system and make changes to it.",
    "options": [
      "CloudManager",
      "SystemManager",
      "FileManager",
      "FolderManager",
      "DirectoryManager"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "`FileManager` reads and changes the file system: find directories, check, copy, move and delete files."
  },
  {
    "q": "Question 69. What is the purpose of the FileManager.default.urls(for:in:) method in SwiftUI FileManager?",
    "options": [
      "It returns an array of URLs for the specified directory in the user domain mask.",
      "It checks if a file exists at the specified URL.",
      "It deletes the file at the specified URL.",
      "It creates a new directory at the specified URL.",
      "It copies a file from one directory to another."
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "**Flag: the posted key says d, which is wrong.** `FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)` returns an **array of URLs** for that directory in that domain; the course uses `.first!` to get the Documents folder before reading or writing a file. It creates nothing, so a is graded right here."
  }
]
```
