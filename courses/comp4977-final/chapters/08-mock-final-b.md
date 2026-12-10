---
title: "Mock final B: a second set of 50 multiple choice and 20 matching questions in the final's topic mix"
minutes: 60
---

A second full-length practice final, in the same posted topic mix as mock A (Swift & SwiftUI 21, Firebase 13, Adaptive UI 9, Map 6, Testing 6, Foundation Models 5, Chart 3, SwiftData 3, Localization 2, Photos 2). No question repeats mock A, the midterm, a lesson or a module mock. Take it after reviewing what mock A showed you missed, with a 60-minute timer.

## Part 1: 25 multiple choice

```quiz
[
  {
    "q": "What does this print?",
    "code": "let s: Set = [1, 2, 2, 3]\nprint(s.count)",
    "options": ["3", "4", "2", "A compile error: sets cannot hold duplicates"],
    "answer": 0,
    "explain": "Swift & SwiftUI, collections: a set keeps one copy of each value."
  },
  {
    "q": "What does BaaS stand for in \"Firebase is a cloud-based BaaS platform\"?",
    "options": ["Backend-as-a-Service", "Build-as-a-Service", "Browser-as-a-Service", "Backup-as-a-Service"],
    "answer": 0,
    "explain": "Firebase, what Firebase is: slide 3."
  },
  {
    "q": "What does this print?",
    "code": "var d = [\"a\": 1]\nd[\"b\"] = 2\nprint(d.count)",
    "options": ["2", "1", "3", "nil"],
    "answer": 0,
    "explain": "Assigning to a new key adds it."
  },
  {
    "q": "Which test shows a two-column form only when there is a lot of width?",
    "options": ["`if horizontalSizeClass == .regular`", "`if verticalSizeClass == .regular`", "`if UIScreen.main.bounds.width > 0`", "`if horizontalSizeClass == .compact`"],
    "answer": 0,
    "explain": "Adaptive UI, size classes: regular width means room for two columns."
  },
  {
    "q": "Which Firebase service sends push notifications?",
    "options": ["Messaging", "Crashlytics", "Analytics", "Storage"],
    "answer": 0,
    "explain": "Firebase, what Firebase is: slide 5."
  },
  {
    "q": "What does this print?",
    "code": "let p = (x: 3, y: 4)\nprint(p.y)",
    "options": ["4", "3", "(3, 4)", "y"],
    "answer": 0,
    "explain": "Swift & SwiftUI, tuples: named elements are read by name."
  },
  {
    "q": "In the UIKit-era MapKit deck, which protocol does an object adopt to be shown as a pin?",
    "options": ["`MKAnnotation`", "`MKOverlay`", "`MKMapViewDelegate`", "`CLLocationManagerDelegate`"],
    "answer": 0,
    "explain": "MapKit, the deck's UIKit names: an annotation has a coordinate, title and subtitle."
  },
  {
    "q": "Which folder in the Weather project holds the XCUITest tests?",
    "options": ["WeatherUITests", "WeatherTests", "Weather", "Tests/UI"],
    "answer": 0,
    "explain": "Newer APIs, UI testing: unit tests go in WeatherTests."
  },
  {
    "q": "What does this print?",
    "code": "func add(_ a: Int, _ b: Int = 10) -> Int {\n    a + b\n}\nprint(add(5))",
    "options": ["15", "5", "10", "A compile error: b is missing"],
    "answer": 0,
    "explain": "A parameter with a default value may be left out."
  },
  {
    "q": "How is the Foundation Models framework added to a project?",
    "options": ["Just `import FoundationModels`: it is built into the SDK", "Add a Swift package from GitHub", "Download a model file into the bundle", "Install it with CocoaPods"],
    "answer": 0,
    "explain": "Newer APIs, Foundation Models: no additional packages are required."
  },
  {
    "q": "Which `try` form returns nil instead of throwing when the call fails?",
    "options": ["`try?`", "`try!`", "`try`", "`try catch`"],
    "answer": 0,
    "explain": "Swift & SwiftUI, errors: `try!` crashes on failure; plain `try` needs do/catch or a throwing caller."
  },
  {
    "q": "An iPad app is shown in a narrow Split View beside another app. What happens to its horizontal size class?",
    "options": ["It becomes compact", "It stays regular", "It becomes unspecified", "Size classes do not apply to iPad"],
    "answer": 0,
    "explain": "Multitasking is an operating-system state that changes the space the app gets."
  },
  {
    "q": "Which module is imported to use `Auth.auth()`?",
    "options": ["`FirebaseAuth`", "`FirebaseCore`", "`FirebaseFirestore`", "`Firebase.Auth`"],
    "answer": 0,
    "explain": "Firebase, setup: each package product is a module."
  },
  {
    "q": "What is `Planet.earth.rawValue`?",
    "code": "enum Planet: Int {\n    case mercury = 1, venus, earth\n}",
    "options": ["3", "2", "1", "\"earth\""],
    "answer": 0,
    "explain": "Integer raw values count up from the first one given."
  },
  {
    "q": "Which mapStyle shows satellite imagery with roads and labels on top?",
    "options": ["`.hybrid`", "`.standard`", "`.imagery`", "`.satellite(labels: true)`"],
    "answer": 0,
    "explain": "MapKit, mapStyle: `.imagery` has no labels."
  },
  {
    "q": "What is a regression bug?",
    "options": ["Something that worked breaks after a change", "A bug in a statistics calculation", "A bug only UI tests can find", "A crash at launch"],
    "answer": 0,
    "explain": "Newer APIs, unit testing: tests catch regressions when the code changes."
  },
  {
    "q": "What does this print?",
    "code": "struct S { var v = 1 }\nvar a = S()\nvar b = a\nb.v = 5\nprint(a.v)",
    "options": ["1", "5", "6", "A compile error"],
    "answer": 0,
    "explain": "Structs are values: b is a copy, so a is unchanged."
  },
  {
    "q": "In a GeometryReader, which expression gives the width offered to the view?",
    "code": "GeometryReader { geometry in\n    Rectangle()\n        .frame(width: /* ? */ * 0.8)\n}",
    "options": ["`geometry.size.width`", "`geometry.width`", "`UIScreen.width`", "`geometry.frame.maxX`"],
    "answer": 0,
    "explain": "Adaptive UI, GeometryReader."
  },
  {
    "q": "Why does `addDocument(from: task)` need `try`?",
    "options": ["Encoding the Codable struct can throw", "It always fails offline", "Firestore requires try for every call", "It returns an optional"],
    "answer": 0,
    "explain": "Firebase, Firestore writes: the `from:` forms encode the struct first."
  },
  {
    "q": "Which SectorMark parameter sets each slice's share of the circle?",
    "options": ["`angle`", "`innerRadius`", "`outerRadius`", "`angularInset`"],
    "answer": 0,
    "explain": "Newer APIs, charts: `angle: .value(\"Stream\", stream.value)`."
  },
  {
    "q": "What does `if let name = optionalName { ... }` do?",
    "options": ["Runs the block only when optionalName has a value, with `name` unwrapped", "Crashes if optionalName is nil", "Assigns nil to name", "Loops over optionalName"],
    "answer": 0,
    "explain": "Swift & SwiftUI, optionals: optional binding."
  },
  {
    "q": "Which line is a computed property?",
    "options": ["`var area: Double { width * height }`", "`var area: Double = 0`", "`let area = width * height`", "`lazy var area = 0.0`"],
    "answer": 0,
    "explain": "It is recalculated each time it is read and stores nothing."
  },
  {
    "q": "In the Firestore Standard edition, how large can one document be?",
    "options": ["1 MiB", "1 KiB", "10 MiB", "No limit"],
    "answer": 0,
    "explain": "Firebase, setup. Large files belong in Storage."
  },
  {
    "q": "Where does the Foundation Models language model run?",
    "options": ["On the device", "On Google's servers", "On the developer's Mac", "In iCloud"],
    "answer": 0,
    "explain": "Apple Intelligence's model is on-device, which keeps user data private."
  },
  {
    "q": "Which statement about `ViewThatFits` is true?",
    "options": ["It tries its children in order and shows the first that fits", "It scales its child down until it fits", "It shows all children in a scroll view", "It picks the smallest child"],
    "answer": 0,
    "explain": "Adaptive UI: put the preferred, wider layout first."
  }
]
```

## Part 2: 25 more multiple choice

```quiz
[
  {
    "q": "What does this print?",
    "code": "extension Int {\n    var squared: Int { self * self }\n}\nprint(4.squared)",
    "options": ["16", "8", "4", "A compile error: Int cannot be extended"],
    "answer": 0,
    "explain": "Swift & SwiftUI, extensions add computed properties to existing types."
  },
  {
    "q": "In the to-do app's fetchUser(), what type is `snapshot?.data()`?",
    "options": ["`[String: Any]?`", "`User`", "`Data`", "`String`"],
    "answer": 0,
    "explain": "Firebase, reading: each field is then cast with `as?`."
  },
  {
    "q": "In a VStack, what does a `Spacer()` between two Texts do?",
    "options": ["Pushes them apart, to the top and bottom", "Adds 8 points between them", "Centres both", "Nothing in a VStack"],
    "answer": 0,
    "explain": "A Spacer takes all the free space along the stack's axis."
  },
  {
    "q": "A view declares `@ObservedObject var vm = ViewModel()`. What can go wrong?",
    "options": ["The object can be recreated when the view is redrawn, losing its data", "It will not compile", "The object is shared with every other view", "Its @Published properties stop working"],
    "answer": 0,
    "explain": "A view that creates and owns an object uses @StateObject."
  },
  {
    "q": "What does `.measure { }` do in a test?",
    "options": ["Times the code inside it", "Counts the assertions", "Measures code coverage", "Checks memory leaks"],
    "answer": 0,
    "explain": "The template's performance test."
  },
  {
    "q": "Which `order(by:)` effect does FireTask rely on?",
    "options": ["Firestore returns the tasks sorted by createdTime", "Tasks are sorted on the phone after download", "Only the newest task is returned", "The tasks are grouped by user"],
    "answer": 0,
    "explain": "Firebase, reading: filter and sort run on the server, which is why the index is needed."
  },
  {
    "q": "What does `.onAppear { loadData() }` do?",
    "options": ["Runs loadData when the view is shown", "Runs loadData before the app launches", "Runs loadData every second", "Runs loadData when the view is removed"],
    "answer": 0,
    "explain": "Swift & SwiftUI, REST: the usual place to start a download."
  },
  {
    "q": "What does `UserAnnotation()` add to a Map?",
    "options": ["The blue dot at the user's location", "A marker the user can drag", "A label with the user's name", "A permission prompt"],
    "answer": 0,
    "explain": "MapKit, location: permission still has to be requested."
  },
  {
    "q": "Why is `testLoadTemperature` marked `@MainActor`?",
    "options": ["WeatherVM is a `@MainActor` class", "All tests must be on the main actor", "It makes the test faster", "So it can use XCUIApplication"],
    "answer": 0,
    "explain": "Newer APIs, unit testing: the test calls a main-actor ViewModel."
  },
  {
    "q": "An app creates a new `LanguageModelSession()` for every question. What is lost?",
    "options": ["The context of the earlier questions", "Access to the model", "Structured output", "The availability check"],
    "answer": 0,
    "explain": "A session keeps the conversation; a new one starts empty."
  },
  {
    "q": "Which view loads and shows an image from a web URL?",
    "options": ["`AsyncImage(url:)`", "`Image(url:)`", "`UIImage(contentsOf:)`", "`RemoteImage(url:)`"],
    "answer": 0,
    "explain": "Swift & SwiftUI, REST."
  },
  {
    "q": "An alert is shown with `.alert(\"Saved\", isPresented: $showAlert) { Button(\"OK\") { } }`. What happens to `showAlert` when OK is tapped?",
    "options": ["SwiftUI sets it back to false", "It stays true until code resets it", "It becomes nil", "The app must call dismiss()"],
    "answer": 0,
    "explain": "The binding lets the alert close itself."
  },
  {
    "q": "On an iPhone in portrait, what is the horizontal size class?",
    "options": ["Compact", "Regular", "Wide", "Unspecified"],
    "answer": 0,
    "explain": "Portrait iPhone: compact width, regular height."
  },
  {
    "q": "What does `app.navigationBars[\"Tasks\"].exists` check?",
    "options": ["That a navigation bar titled Tasks is on screen", "That a variable named Tasks exists", "That the Tasks array is not empty", "That the app has a NavigationStack"],
    "answer": 0,
    "explain": "Newer APIs, UI testing: the first test, testAppLaunches."
  },
  {
    "q": "Which file is found with `Bundle.main.url(forResource: \"students\", withExtension: \"json\")`?",
    "options": ["students.json shipped inside the app", "students.json in the documents directory", "students.json on a web server", "A Firestore collection called students"],
    "answer": 0,
    "explain": "Swift & SwiftUI, JSON files: the bundle is read-only and ships with the app."
  },
  {
    "q": "A view uses `.frame(width: 400)` on an iPhone whose screen is 375 points wide. What happens?",
    "options": ["The view is wider than the screen and is cut off", "SwiftUI shrinks it to 375 automatically", "It becomes a scroll view", "It compiles only for iPad"],
    "answer": 0,
    "explain": "Adaptive UI: fixed sizes may not fit small screens; use maxWidth instead."
  },
  {
    "q": "How should the Foundation Models demo show progress while it waits?",
    "options": ["Show a `ProgressView()` while `isLoading` is true", "Block the main thread until the answer arrives", "Show an alert", "Disable the whole app"],
    "answer": 0,
    "explain": "The script sets isLoading before and after the awaited call."
  },
  {
    "q": "How does the pie chart make the Sponsors slice stand out?",
    "options": ["It gives that slice a larger `outerRadius`", "It gives it a larger `angularInset`", "It adds `.bold()` to the SectorMark", "It moves it with `.offset`"],
    "answer": 0,
    "explain": "`outerRadius: stream.name == \"Sponsors\" ? 180 : 120`."
  },
  {
    "q": "Why does the polish script move the `@Query` into a sub-view, `MovieView`?",
    "options": ["So the query can be rebuilt in `init` with the search text and sort order", "Because ContentView cannot import SwiftData", "To make the list load faster", "Because @Query only works in a List"],
    "answer": 0,
    "explain": "Newer APIs, search and sort."
  },
  {
    "q": "What does `.onDelete(perform: delete)` pass to `delete`?",
    "options": ["An `IndexSet` of the swiped rows", "The deleted Movie", "The row's title", "Nothing"],
    "answer": 0,
    "explain": "The function loops over the offsets and calls `modelContext.delete`."
  },
  {
    "q": "What file extension does a String Catalog have?",
    "options": ["`.xcstrings`", "`.strings`", "`.stringsdict`", "`.xcassets`"],
    "answer": 0,
    "explain": "Newer APIs, localization: `Localizable.xcstrings`; the other two are legacy."
  },
  {
    "q": "What starts loading the photo after the user picks one?",
    "options": ["`.onChange(of: selectedItem, loadPhoto)` on the Form", "`.onAppear(loadPhoto)`", "`PhotosPicker(onPick: loadPhoto)`", "A Save button"],
    "answer": 0,
    "explain": "Newer APIs, photos."
  },
  {
    "q": "Which code shows the stored photo `Data` on screen?",
    "options": ["`Image(uiImage: UIImage(data: imageData)!)`", "`Image(data: imageData)`", "`AsyncImage(data: imageData)`", "`Text(imageData)`"],
    "answer": 0,
    "explain": "The script unwraps with `if let uiImage = UIImage(data: imageData)`."
  },
  {
    "q": "Which `LazyVGrid` columns give exactly two columns on every device?",
    "options": ["`[GridItem(.flexible()), GridItem(.flexible())]`", "`[GridItem(.adaptive(minimum: 100))]`", "`[GridItem(.adaptive(minimum: 2))]`", "`[GridItem(.fixed(2))]`"],
    "answer": 0,
    "explain": "Adaptive UI: one GridItem per column; only `.adaptive` changes the count with the width."
  },
  {
    "q": "Which statement about an anonymous user's uid is true?",
    "options": ["It works like any uid, so data can be filtered by it", "It changes on every launch", "It cannot be used in Firestore", "It is the device's serial number"],
    "answer": 0,
    "explain": "Firebase, anonymous auth: FireTask stores it as userId on every task."
  }
]
```

## Part 3: 20 matching rows in four sets

```quiz
[
  {
    "type": "match",
    "q": "Match each Swift keyword or operator to what it does.",
    "pairs": [
      ["`let`", "declares a constant"],
      ["`guard`", "exits early when a condition fails"],
      ["`defer`", "runs when the current scope exits"],
      ["`===`", "checks two references are the same instance"],
      ["`??`", "supplies a default when an optional is nil"]
    ],
    "explain": "Swift & SwiftUI, the Swift language."
  },
  {
    "type": "match",
    "q": "Match each Firestore read or write to its behaviour.",
    "pairs": [
      ["`@FirestoreQuery`", "a property that stays in sync with a collection path"],
      ["`addSnapshotListener`", "runs now and after every change"],
      ["`getDocument`", "reads one document once"],
      ["`setData`", "writes to the id you choose"],
      ["`addDocument`", "Firestore generates the id"]
    ],
    "explain": "Firebase, Firestore writes and reading."
  },
  {
    "type": "match",
    "q": "Match each MapKit or adaptive UI name to its job.",
    "pairs": [
      ["MKMapView", "the UIKit view that displays a map"],
      ["MKOverlay", "a shape drawn over a UIKit map"],
      ["LookAroundPreview", "street-level imagery of a place"],
      ["`.regular`", "the roomy size class value"],
      ["Spacer", "takes the free space in a stack"]
    ],
    "explain": "MapKit and adaptive UI."
  },
  {
    "type": "match",
    "q": "Match each name to what it does.",
    "pairs": [
      ["`@Bindable`", "binds form fields to a SwiftData model object"],
      ["LocalizedStringKey", "what a string literal in Text becomes"],
      ["`XCTAssertTrue`", "passes when the condition is true"],
      ["SystemLanguageModel", "the on-device model behind Apple Intelligence"],
      ["`.foregroundStyle(by:)`", "colours chart marks by a value and adds a legend"]
    ],
    "explain": "SwiftData, Localization, Testing, Foundation Models and Chart."
  }
]
```
