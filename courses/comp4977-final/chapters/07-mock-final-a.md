---
title: "Mock final A: 50 multiple choice and 20 matching questions in the final's topic mix, one hour"
minutes: 60
---

A full-length practice final: 50 multiple choice and 20 matching, in the posted topic mix (Swift & SwiftUI 21, Firebase 13, Adaptive UI 9, Map 6, Testing 6, Foundation Models 5, Chart 3, SwiftData 3, Localization 2, Photos 2). Every question is new; none repeats the midterm, a lesson or a module mock. Set a timer for 60 minutes and answer from memory or your cheat sheet only. Missed questions go to the review queue, and each explanation names the lesson to reread.

## Part 1: 25 multiple choice

```quiz
[
  {
    "q": "Which two protocols does `Codable` combine?",
    "options": ["`Encodable` and `Decodable`", "`Hashable` and `Equatable`", "`Identifiable` and `Hashable`", "`Sendable` and `Decodable`"],
    "answer": 0,
    "explain": "Swift & SwiftUI, REST and JSON: `Codable` is a type alias for both."
  },
  {
    "q": "What does this print?",
    "code": "let n: Int? = nil\nprint(n ?? 7)",
    "options": ["7", "nil", "0", "Optional(7)"],
    "answer": 0,
    "explain": "`??` gives the default when the optional is nil."
  },
  {
    "q": "Which service in Firebase's list reports app crashes?",
    "options": ["Crashlytics", "Analytics", "Cloud Functions", "Messaging"],
    "answer": 0,
    "explain": "Firebase, what Firebase is: slide 5's seven services."
  },
  {
    "q": "What happens when this code is compiled?",
    "code": "let scores = [1, 2, 3]\nscores.append(4)",
    "options": ["A compile error: `scores` is a constant", "`scores` becomes [1, 2, 3, 4]", "A run-time crash", "`append` returns a new array and `scores` is unchanged"],
    "answer": 0,
    "explain": "An array declared with `let` cannot be changed. Use `var`."
  },
  {
    "q": "An iPad is in landscape, full screen. What are its size classes?",
    "options": ["Regular width, regular height", "Compact width, regular height", "Regular width, compact height", "Compact width, compact height"],
    "answer": 0,
    "explain": "Adaptive UI, size classes: an iPad is regular in both directions in either orientation."
  },
  {
    "q": "Which line imports Apple's on-device language model framework?",
    "options": ["`import FoundationModels`", "`import AppleIntelligence`", "`import CoreML`", "`import NaturalLanguage`"],
    "answer": 0,
    "explain": "Newer APIs, Foundation Models."
  },
  {
    "q": "What does this print?",
    "code": "for n in stride(from: 10, to: 0, by: -4) {\n    print(n, terminator: \" \")\n}",
    "options": ["10 6 2", "10 6 2 0", "10 6", "0 4 8"],
    "answer": 0,
    "explain": "`to:` excludes the end value; -2 is past it."
  },
  {
    "q": "Which code draws a 500-metre circle around Granville Island?",
    "options": ["`MapCircle(center: .granvilleIsland, radius: 500)`", "`MapPolyline(center: .granvilleIsland, radius: 500)`", "`Marker(radius: 500, coordinate: .granvilleIsland)`", "`Circle().frame(width: 500)`"],
    "answer": 0,
    "explain": "MapKit, annotations and overlays: the radius is in metres."
  },
  {
    "q": "Which assertion passes when a Bool is false?",
    "options": ["`XCTAssertFalse(x)`", "`XCTAssertNil(x)`", "`XCTAssertEqual(x, true)`", "`XCTAssertNotTrue(x)`"],
    "answer": 0,
    "explain": "Newer APIs, unit testing: the LoginVM test uses it for \"invalid\"."
  },
  {
    "q": "What does `@DocumentID var id: String?` do in a Codable Firestore model?",
    "options": ["Firestore fills it with the document's id when the document is decoded", "It generates a UUID when the struct is created", "It makes the field required", "It stores the signed-in user's uid"],
    "answer": 0,
    "explain": "Firebase, anonymous auth: it has no default value; Firestore manages it."
  },
  {
    "q": "Which value does this print?",
    "code": "let double = { (n: Int) -> Int in n * 2 }\nprint(double(4))",
    "options": ["8", "4", "16", "An error: closures cannot be stored in constants"],
    "answer": 0,
    "explain": "Swift & SwiftUI, closures: a closure is a value with a function type."
  },
  {
    "q": "Which keyword lets a struct's method change the struct's own properties?",
    "options": ["`mutating`", "`override`", "`inout`", "`dynamic`"],
    "answer": 0,
    "explain": "Struct methods cannot change `self` unless marked `mutating`, as in the to-do app's `setDone`."
  },
  {
    "q": "This `ViewThatFits` holds a wide HStack and a narrow VStack, and the HStack does not fit. What is shown?",
    "code": "ViewThatFits {\n    HStack { /* wide */ }\n    VStack { /* narrow */ }\n}",
    "options": ["The VStack, the first child that fits", "The HStack, cut off at the edge", "Both, one above the other", "Nothing"],
    "answer": 0,
    "explain": "Adaptive UI, adaptive layout: children are tried in order."
  },
  {
    "q": "Firestore's test mode leaves the database open to anyone for how long?",
    "options": ["30 days", "24 hours", "7 days", "Until you delete the project"],
    "answer": 0,
    "explain": "Firebase, setup: the rule is a date check 30 days out."
  },
  {
    "q": "Which code makes the model return a struct instead of a String?",
    "options": ["`session.respond(to: prompt, generating: QuizQuestion.self)` with `@Generable struct QuizQuestion`", "`session.respond(to: prompt) as! QuizQuestion`", "`JSONDecoder().decode(QuizQuestion.self, from: response)`", "`session.generate(QuizQuestion())`"],
    "answer": 0,
    "explain": "Newer APIs, Foundation Models: structured output."
  },
  {
    "q": "Which SwiftUI stack places its children on top of one another?",
    "options": ["`ZStack`", "`VStack`", "`HStack`", "`LazyVStack`"],
    "answer": 0,
    "explain": "Swift & SwiftUI, views and layout."
  },
  {
    "q": "Which modifier hides a Swift Charts legend?",
    "options": ["`.chartLegend(.hidden)`", "`.legendHidden(true)`", "`.chartStyle(.noLegend)`", "`.hidden()` on the Chart"],
    "answer": 0,
    "explain": "Newer APIs, charts: the script leaves it commented out."
  },
  {
    "q": "Which ModelConfiguration makes a SwiftData preview store nothing on disk?",
    "options": ["`ModelConfiguration(isStoredInMemoryOnly: true)`", "`ModelConfiguration(readOnly: true)`", "`ModelConfiguration(preview: true)`", "`ModelConfiguration(temporary: .memory)`"],
    "answer": 0,
    "explain": "Newer APIs, SwiftData: the in-memory container for #Preview."
  },
  {
    "q": "Which statement about `.padding().background(.yellow)` is true?",
    "options": ["The yellow covers the text and its padding", "The yellow covers only the text", "The padding is added outside the yellow", "Modifier order makes no difference"],
    "answer": 0,
    "explain": "Each modifier wraps the view before it: padding first, then a background behind the padded view."
  },
  {
    "q": "Which is NOT on slide 4's list of Firebase advantages?",
    "options": ["Unlimited free usage at any scale", "No server management", "Real-time synchronization", "A well-supported Swift SDK"],
    "answer": 0,
    "explain": "Firebase, what Firebase is: it has a free tier for learning and prototypes, not free use at any scale."
  },
  {
    "q": "Which environment value tells a view whether it has a compact or regular width?",
    "options": ["`@Environment(\\.horizontalSizeClass)`", "`@Environment(\\.widthClass)`", "`@Environment(\\.verticalSizeClass)`", "`@EnvironmentObject var sizeClass`"],
    "answer": 0,
    "explain": "Adaptive UI, size classes: width is horizontal."
  },
  {
    "q": "Which camera position starts at the user's location and uses the automatic position until one arrives?",
    "options": ["`.userLocation(fallback: .automatic)`", "`.automatic(user: true)`", "`.region(.user)`", "`.camera(.userLocation)`"],
    "answer": 0,
    "explain": "MapKit, annotations and location."
  },
  {
    "q": "What runs after each test method in an XCTestCase?",
    "options": ["`tearDownWithError()`", "`setUpWithError()`", "`deinit`", "`measure { }`"],
    "answer": 0,
    "explain": "Newer APIs, unit testing: setUp before each test, tearDown after each."
  },
  {
    "q": "A class is marked `final`. What does that prevent?",
    "options": ["Subclassing it", "Creating instances of it", "Changing its `var` properties", "Adopting protocols"],
    "answer": 0,
    "explain": "Swift & SwiftUI, classes: `final` stops inheritance and overriding."
  },
  {
    "q": "Where are new languages added to an Xcode project?",
    "options": ["Project settings, Info tab, Localizations, +", "Info.plist, a Languages key", "The String Catalog's file inspector only", "Build Settings, Swift Compiler"],
    "answer": 0,
    "explain": "Newer APIs, localization: step 1 adds French (fr)."
  }
]
```

## Part 2: 25 more multiple choice

```quiz
[
  {
    "q": "What does this print?",
    "code": "print([1, 2, 3].map { $0 * 10 })",
    "options": ["[10, 20, 30]", "60", "[1, 2, 3, 10]", "10 20 30"],
    "answer": 0,
    "explain": "`map` returns a new array with the closure applied to each element."
  },
  {
    "q": "In the to-do app's path `users/<uid>/todos/<itemId>`, what is `todos`?",
    "options": ["A subcollection inside the user's document", "A field of the user document", "A separate Firebase project", "A Storage folder"],
    "answer": 0,
    "explain": "Firebase, Firestore writes: paths alternate collection and document."
  },
  {
    "q": "A protocol declares `var name: String { get }`. What must a conforming type provide?",
    "options": ["A `name` that can at least be read", "A `name` that must be a `let`", "A `name` that must be settable", "A method called `getName()`"],
    "answer": 0,
    "explain": "`{ get }` is the minimum; a `var` with a setter also conforms."
  },
  {
    "q": "A grid uses `[GridItem(.adaptive(minimum: 150))]` on a view 320 points wide. How many columns does it show?",
    "options": ["2", "1", "3", "It depends on the number of items"],
    "answer": 0,
    "explain": "Adaptive columns fit as many 150-point columns as the width allows: two fit, three do not."
  },
  {
    "q": "Which line decodes a Firestore document into a `Task` struct?",
    "options": ["`try document.data(as: Task.self)`", "`JSONDecoder().decode(Task.self, from: document)`", "`document.decode(Task)`", "`Task(document.data())`"],
    "answer": 0,
    "explain": "Firebase, reading and listening: FireTask's compactMap."
  },
  {
    "q": "Which control lets the user switch the map between flat 2D and 3D?",
    "options": ["`MapPitchToggle()`", "`MapCompass()`", "`MapScaleView()`", "`MapUserLocationButton()`"],
    "answer": 0,
    "explain": "MapKit, map controls."
  },
  {
    "q": "In a UI test, what does `continueAfterFailure = false` do?",
    "options": ["Stops the test at the first failed assertion", "Retries failed tests", "Ignores failed assertions", "Skips the remaining test methods in the class"],
    "answer": 0,
    "explain": "Newer APIs, UI testing: later steps depend on earlier screens."
  },
  {
    "q": "What is required before the Foundation Models demo can run?",
    "options": ["iOS 26 on a device that supports Apple Intelligence", "An OpenAI key", "A Firebase project", "iOS 17 with Core ML installed"],
    "answer": 0,
    "explain": "Newer APIs, Foundation Models: Xcode 26, iOS 26, a supported device, Apple Intelligence on."
  },
  {
    "q": "Which wrapper suits a simple value that only one view owns and changes?",
    "options": ["`@State`", "`@ObservedObject`", "`@EnvironmentObject`", "`@Published`"],
    "answer": 0,
    "explain": "Swift & SwiftUI, state and binding."
  },
  {
    "q": "What does `@Published` do inside an `ObservableObject` class?",
    "options": ["Announces changes so the views watching the object redraw", "Saves the property to disk", "Makes the property public", "Sends the value to Firestore"],
    "answer": 0,
    "explain": "Swift & SwiftUI, binding with classes."
  },
  {
    "q": "Which of these does the adaptive UI script group under user settings?",
    "options": ["Dynamic Type", "Screen size", "Orientation", "Size class"],
    "answer": 0,
    "explain": "Device characteristics: size, orientation, size class. User settings: Dynamic Type, dark mode, language."
  },
  {
    "q": "In `Marker(\"Science World\", systemImage: \"tram.circle.fill\", coordinate: .scienceWorld)`, what does `systemImage` set?",
    "options": ["The SF Symbol inside the marker's balloon", "The map style", "A photo shown beside the marker", "The marker's tint colour"],
    "answer": 0,
    "explain": "MapKit, markers: the symbol replaces the default pin glyph."
  },
  {
    "q": "In a unit test, what does a mock service replace?",
    "options": ["The real dependency, such as the network API", "The test class", "The XCTest framework", "The ViewModel under test"],
    "answer": 0,
    "explain": "Newer APIs, unit testing: tests against the real API are slow, unreliable and need the internet."
  },
  {
    "q": "What does `@ServerTimestamp var createdTime: Timestamp?` do?",
    "options": ["Firestore sets the time on the server when the document is written", "It records the time the struct was created on the phone", "It stores the time as a string", "It sorts the collection"],
    "answer": 0,
    "explain": "Firebase, anonymous auth: FireTask's Task model."
  },
  {
    "q": "In `NavigationStack(path: $path)`, what does `path.append(movie)` do?",
    "options": ["Pushes the screen that `navigationDestination(for: Movie.self)` builds", "Adds the movie to the SwiftData store", "Adds a row to the List", "Nothing until the user taps a link"],
    "answer": 0,
    "explain": "The SwiftData script's `add()` uses this to open the new movie's edit screen."
  },
  {
    "q": "What does this print?",
    "code": "let x = 3.0\nprint(type(of: x))",
    "options": ["Double", "Float", "Int", "CGFloat"],
    "answer": 0,
    "explain": "Swift & SwiftUI, values: a literal with a decimal point is inferred as Double."
  },
  {
    "q": "Which modifier writes the dollar amount on top of each pie slice?",
    "options": ["`.annotation(position: .overlay) { Text(...) }`", "`.label(.overlay)`", "`.chartOverlay { Text(...) }`", "`.overlay(Text(...))` on the Chart"],
    "answer": 0,
    "explain": "Newer APIs, charts."
  },
  {
    "q": "For most new SwiftUI projects, which persistence framework does the deck recommend?",
    "options": ["SwiftData", "CoreData", "UserDefaults", "SQLite directly"],
    "answer": 0,
    "explain": "Newer APIs, SwiftData: SwiftData is newer and easier; CoreData is older and more mature."
  },
  {
    "q": "What is SwiftData built on top of?",
    "options": ["CoreData", "Firestore", "CloudKit", "Realm"],
    "answer": 0,
    "explain": "Slide 2 of the SwiftData or CoreData deck."
  },
  {
    "q": "In a legacy `Localizable.strings` file, which line is valid?",
    "options": ["`\"hello\" = \"Bonjour le monde\";`", "`hello: Bonjour le monde`", "`\"hello\": \"Bonjour le monde\",`", "`let hello = \"Bonjour le monde\"`"],
    "answer": 0,
    "explain": "Key, equals, value, semicolon."
  },
  {
    "q": "What type does the Movie model use to store a picked photo?",
    "options": ["`Data?`", "`UIImage?`", "`Image?`", "`URL?`"],
    "answer": 0,
    "explain": "`@Attribute(.externalStorage) var photo: Data?`; UIImage is made from it to display."
  },
  {
    "q": "What does this print?",
    "code": "let point = (3, 0)\nswitch point {\ncase (0, _):\n    print(\"y-axis\")\ncase (_, 0):\n    print(\"x-axis\")\ndefault:\n    print(\"elsewhere\")\n}",
    "options": ["x-axis", "y-axis", "elsewhere", "x-axis and elsewhere"],
    "answer": 0,
    "explain": "`_` matches anything; the second case matches y = 0. A switch never falls through."
  },
  {
    "q": "Which view gives an iPad a sidebar with a detail area beside it?",
    "options": ["`NavigationSplitView`", "`TabView`", "`NavigationLink`", "`GeometryReader`"],
    "answer": 0,
    "explain": "Adaptive UI: on iPhone it collapses to a stack."
  },
  {
    "q": "Which Firebase call returns the shared Authentication object?",
    "options": ["`Auth.auth()`", "`FirebaseAuth.shared`", "`Authentication.default()`", "`Auth.instance()`"],
    "answer": 0,
    "explain": "Firebase, email and password auth: the same pattern as `Firestore.firestore()`."
  },
  {
    "q": "Why does a button call `try await ai.ask(question)` and not just `ai.ask(question)`?",
    "options": ["`respond(to:)` is async and can throw", "SwiftUI requires try in every button", "`await` makes it run on the main thread", "Without try the prompt is not sent"],
    "answer": 0,
    "explain": "Newer APIs, Foundation Models: inside `Task { }`, with do/catch."
  }
]
```

## Part 3: 20 matching rows in four sets

```quiz
[
  {
    "type": "match",
    "q": "Match each expression to its result.",
    "pairs": [
      ["`[3, 1, 2].sorted()`", "[1, 2, 3]"],
      ["`[1, 2, 3].map { $0 * 2 }`", "[2, 4, 6]"],
      ["`[1, 2, 3, 4].filter { $0 % 2 == 0 }`", "[2, 4]"],
      ["`[1, 2, 3].reduce(0, +)`", "6"],
      ["`[1, 2, 3].count`", "3"]
    ],
    "explain": "Swift & SwiftUI, closures and collections."
  },
  {
    "type": "match",
    "q": "Match each Firebase call to what it does.",
    "pairs": [
      ["`FirebaseApp.configure()`", "connects the app to Firebase at launch"],
      ["`Auth.auth().signInAnonymously()`", "gives this device a uid with no credentials"],
      ["`Firestore.firestore()`", "returns the app's database"],
      ["`document(id).delete()`", "removes one document"],
      ["`Storage.storage().reference()`", "the root of the app's file storage"]
    ],
    "explain": "Firebase setup, anonymous auth, Firestore and Storage."
  },
  {
    "type": "match",
    "q": "Match each adaptive UI or MapKit name to its job.",
    "pairs": [
      ["GeometryReader", "reports the size the parent offers"],
      ["`.frame(maxWidth: .infinity)`", "stretches a view to the full width"],
      ["`.compact`", "the narrow size class value"],
      ["Annotation", "any SwiftUI view at a coordinate"],
      ["MapCompass", "shows the heading; tap to face north"]
    ],
    "explain": "Adaptive UI and MapKit."
  },
  {
    "type": "match",
    "q": "Match each name to what it does.",
    "pairs": [
      ["`.accessibilityIdentifier`", "names a control so a UI test can find it"],
      ["`@testable import`", "lets tests see the app's internal types"],
      ["`@Generable`", "lets the model fill in a Swift struct"],
      ["`innerRadius`", "turns a pie into a donut"],
      ["PhotosPickerItem", "the picked photo before it is loaded"]
    ],
    "explain": "Testing, Foundation Models, Chart and Photos."
  }
]
```
