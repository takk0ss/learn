---
title: "Mock Swift and SwiftUI questions in the final's format: 16 multiple choice and 6 matching rows"
minutes: 18
---

The final gives Swift and SwiftUI 22 questions, the largest single share. These are new questions in the instructor's style, spread over weeks 1 to 6 and week 9's binding with classes; none repeats a midterm question or a lesson quiz item. Aim for about 50 seconds each.

## Multiple choice

```quiz
[
  {
    "q": "Which declaration can hold `nil`?",
    "options": ["`var nickname: String?`", "`var nickname: String`", "`let nickname = \"\"`", "`var nickname: Character`"],
    "answer": 0,
    "explain": "Only an optional type, marked `?`, can hold nil. An empty string is a value, not nil."
  },
  {
    "q": "What prints?",
    "code": "var scores = [3, 7, 1]\nscores.append(5)\nscores.sort()\nprint(scores[1])",
    "options": ["3", "7", "1", "5"],
    "answer": 0,
    "explain": "After append and sort the array is [1, 3, 5, 7]; index 1 is 3."
  },
  {
    "q": "What prints?",
    "code": "let age = 20\nswitch age {\ncase 13...19: print(\"teen\")\ncase 20...:   print(\"adult\")\ndefault:      print(\"child\")\n}",
    "options": ["adult", "teen", "teen then adult", "child"],
    "answer": 0,
    "explain": "20 is outside 13...19; `20...` is a one-sided range that includes 20. There is no fall-through."
  },
  {
    "q": "Which call matches `func greet(_ name: String, from city: String)`?",
    "options": ["`greet(\"Ann\", from: \"Burnaby\")`", "`greet(name: \"Ann\", city: \"Burnaby\")`", "`greet(\"Ann\", \"Burnaby\")`", "`greet(_ \"Ann\", from: \"Burnaby\")`"],
    "answer": 0,
    "explain": "`_` removes the first label; `from` is the second parameter's external name."
  },
  {
    "q": "What prints?",
    "code": "let words = [\"kiwi\", \"fig\", \"banana\"]\nlet short = words.filter { $0.count <= 4 }\nprint(short.count)",
    "options": ["2", "1", "3", "0"],
    "answer": 0,
    "explain": "kiwi (4) and fig (3) pass; banana (6) does not."
  },
  {
    "q": "Which statement about classes and structs in Swift is true?",
    "options": ["A class can inherit from one superclass; a struct cannot inherit", "A struct can inherit from one other struct", "Both get a memberwise initializer", "Both are value types"],
    "answer": 0,
    "explain": "Week 2's comparison slide."
  },
  {
    "q": "What prints?",
    "code": "struct Point { var x = 0 }\nvar p1 = Point()\nvar p2 = p1\np2.x = 9\nprint(p1.x)",
    "options": ["0", "9", "nil", "It does not compile"],
    "answer": 0,
    "explain": "p2 is a copy; changing it leaves p1 alone. With `class Point` it would print 9."
  },
  {
    "q": "What must a type do to conform to the View protocol?",
    "options": ["Provide a computed property named body that returns some View", "Inherit from UIView", "Adopt ObservableObject", "Provide an init with no parameters"],
    "answer": 0,
    "explain": "Week 3 Part 1, slide 7."
  },
  {
    "q": "Which modifier puts a title in the bar of a NavigationView?",
    "options": ["`.navigationTitle(\"Vancouver\")`", "`.title(\"Vancouver\")`", "`.tabItem { Text(\"Vancouver\") }`", "`.header(\"Vancouver\")`"],
    "answer": 0,
    "explain": "It goes on the content inside the NavigationView."
  },
  {
    "q": "A Toggle must change a Bool that its parent view owns. How is the Bool declared in the Toggle's view?",
    "options": ["`@Binding var isOn: Bool`", "`@State var isOn: Bool`", "`@Published var isOn: Bool`", "`let isOn: Bool`"],
    "answer": 0,
    "explain": "The parent holds `@State` and passes `$isOn`."
  },
  {
    "q": "In `TextField(\"Name\", text: $name)`, what is `$name`?",
    "options": ["A binding to the state variable name", "The text's current value", "A copy of name", "A string with a dollar sign"],
    "answer": 0,
    "explain": "The `$` prefix gives a two-way Binding<String>."
  },
  {
    "q": "A settings object must be readable in many views at different depths without passing it through each one. Which pair is used?",
    "options": ["`.environmentObject(settings)` and `@EnvironmentObject`", "`@State` and `@Binding`", "`@StateObject` and `@Binding`", "`@Environment(\\.colorScheme)` and `@Published`"],
    "answer": 0,
    "explain": "Inject once near the root, read anywhere below."
  },
  {
    "q": "A child view is given a class instance its parent created. How should the child declare it?",
    "options": ["`@ObservedObject var task: Task`", "`@StateObject var task = Task()`", "`@State var task: Task`", "`@EnvironmentObject var task = Task()`"],
    "answer": 0,
    "explain": "@StateObject would make the child own a second object; @ObservedObject observes the parent's."
  },
  {
    "q": "Which code shows a sheet when a button is tapped?",
    "options": ["`Button(\"Info\") { show = true }.sheet(isPresented: $show) { InfoView() }`", "`Button(\"Info\") { InfoView() }`", "`NavigationLink(\"Info\") { show = true }`", "`Button(\"Info\").alert(InfoView())`"],
    "answer": 0,
    "explain": "A @State Bool turns the sheet on; SwiftUI turns it off when the sheet is dismissed."
  },
  {
    "q": "What does `FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]` give?",
    "options": ["The URL of the app's documents directory", "A new empty file", "The app bundle", "The contents of the first document"],
    "answer": 0,
    "explain": "urls(for:in:) returns an array of URLs; [0] is the documents folder."
  },
  {
    "q": "A view loads data from a REST API when it first shows. Where is the call placed?",
    "options": ["In `.onAppear { }`", "In the struct's `init` of every row", "In `#Preview`", "In the App struct's body"],
    "answer": 0,
    "explain": "The REST script calls decodeAPI in .onAppear and stores the result in @State."
  }
]
```

## Matching

```quiz
[
  {
    "type": "match",
    "q": "Match each term to its definition.",
    "pairs": [
      ["Optional", "a type that may hold a value or nil"],
      ["Closure", "an unnamed block of code passed to be run later"],
      ["Protocol", "a blueprint of methods and properties a type adopts"],
      ["Tuple", "several values grouped into one compound value"],
      ["Extension", "adds behaviour to an existing type without inheritance"],
      ["Property wrapper", "a Data Manager such as @State that manages a value"]
    ],
    "explain": "Weeks 1, 2 and 3."
  }
]
```
