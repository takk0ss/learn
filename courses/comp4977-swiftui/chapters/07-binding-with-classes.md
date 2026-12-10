---
title: "A class model needs ObservableObject and @Published; the owner uses @StateObject, a child @ObservedObject, and the whole app @EnvironmentObject"
minutes: 14
---

Week 9's *Binding with Classes in SwiftUI* deck (18 slides) and the *Exploring state with classes* script. This is the week of the Swift and SwiftUI topic that falls after the midterm, so expect it on the final; the Firebase view models in the to-do app are built the same way.

## Why use a class at all

Slide 4 lists the reasons: **shared state across many views**, reference semantics, large objects that should not be copied, app-wide data models, and observable data sources. Slide 17's rule still stands: *use structs whenever possible*, classes for shared mutable data.

## Three problems, three fixes

The script turns week 3's `Task` struct into a class and follows the errors.

**1. `@State` does not watch a class.** With `@State private var theTask = Task(...)`, the app compiles but the UI may not update. *@State is designed primarily for value types.* Setting `theTask.isComplete = true` changes a property inside the object; the reference held in `@State` never changes, so SwiftUI sees nothing.

**2. The class must be observable.** It adopts **`ObservableObject`** (from Combine), and the view that creates it uses **`@StateObject`**:

```swift
class Task: ObservableObject {
    let name: String
    @Published var isComplete: Bool
    init(name: String, isComplete: Bool) {
        self.name = name
        self.isComplete = isComplete
    }
}

struct ContentView: View {
    @StateObject private var theTask = Task(name: "Check all windows", isComplete: false)
    ...
}
```

Slide 7: `@StateObject` *creates the object once, preserves the object across view refreshes, manages the object's lifetime, prevents accidental recreation.* *Think of it as "This view owns this object."* Classes also get no free initializer, so the `init` is written by hand.

**3. SwiftUI must know which properties matter.** Even then the screen may not refresh until the property is marked **`@Published`**. *Whenever the isComplete value changes, SwiftUI receives a notification and refreshes affected views.* The rule: any property that should trigger UI updates is `@Published`.

## Two ways to give a child the object

**Bind to one property.** `$theTask` on a class often causes problems, so bind to the property instead:

```swift
ControlPanel(isComplete: $theTask.isComplete)

struct ControlPanel: View {
    @Binding var isComplete: Bool
    var body: some View { Button("Toggle") { isComplete.toggle() } }
}
```

The child receives only what it needs, which improves encapsulation and reuse (slide 9).

**Pass the object.** A class is a reference, so both views can share the one object. The child marks it **`@ObservedObject`**:

```swift
ControlPanel(theTask: theTask)

struct ControlPanel: View {
    @ObservedObject var theTask: Task
    var body: some View { Button("Toggle") { theTask.isComplete.toggle() } }
}
```

*"I observe this object, but I do not own it."*

| | `@StateObject` | `@ObservedObject` |
|---|---|---|
| Use when | creating and owning the object | receiving it from elsewhere |
| Lifetime | kept across view refreshes | belongs to whoever created it |
| Written | `@StateObject var task = Task(...)` | `@ObservedObject var task: Task` |
| Usual place | parent | child |

![Visual summary: struct-based state goes @State to @Binding; class-based state goes @StateObject to @ObservedObject, with @Published on the properties that trigger view updates (Binding with Classes, slide 16)](courses/comp4977-swiftui/figures/state-summary.png)

The script's summary line: *Use @State & @Binding with data modelled with struct. Use @StateObject & @ObservedObject with data modelled with class.*

## @EnvironmentObject skips the passing

In a deep view hierarchy, passing the object through every level is tedious. **`@EnvironmentObject`** reads it from the environment that every SwiftUI view lives in. The app creates it once and injects it with **`.environmentObject(...)`**:

```swift
@main
struct StateDemoApp: App {
    @StateObject private var task = Task(name: "Check all windows", isComplete: false)
    var body: some Scene {
        WindowGroup { ContentView().environmentObject(task) }
    }
}

struct ContentView: View {
    @EnvironmentObject var theTask: Task
    ...
}
```

The preview must inject one too (`ContentView().environmentObject(Task(...))`), or the view crashes looking for it. Week 6's tidbits compares it to dependency injection in C#: register once, use anywhere.

**`@Environment`** is a different wrapper: it reads SwiftUI's own built-in values by key path, such as `@Environment(\.colorScheme)`, `\.locale`, `\.calendar` and `\.horizontalSizeClass`. Midterm question 76 asked for exactly that: system-provided values like colour scheme or locale.

| Wrapper | Holds | Comes from |
|---|---|---|
| `@State` | a value type the view owns | the view |
| `@Binding` | a reference to someone else's value | the parent, via `$` |
| `@StateObject` | an ObservableObject the view creates | the view |
| `@ObservedObject` | an ObservableObject passed in | the parent |
| `@EnvironmentObject` | an ObservableObject shared app-wide | `.environmentObject()` higher up |
| `@Environment` | a system value | SwiftUI, by key path |

```quiz
[
  {
    "q": "Which protocol must a class adopt so SwiftUI can watch it?",
    "options": ["ObservableObject", "Identifiable", "Codable", "View"],
    "answer": 0,
    "explain": "Midterm question 3 asked for it as \"the class used to manage shared data across views\"."
  },
  {
    "q": "A view creates and owns a class instance. Which wrapper does it use?",
    "options": ["`@StateObject`", "`@ObservedObject`", "`@State`", "`@Binding`"],
    "answer": 0,
    "explain": "Slide 7: \"This view owns this object.\""
  },
  {
    "q": "The class adopts ObservableObject and the view uses @StateObject, but changing isComplete does not refresh the screen. What is missing?",
    "options": ["`@Published` on isComplete", "`@Binding` on the class", "A `struct` keyword", "`.environmentObject()` on the button"],
    "answer": 0,
    "explain": "Slides 10 and 11: SwiftUI must know which properties trigger updates."
  },
  {
    "type": "match",
    "q": "Match each property wrapper to its job.",
    "pairs": [
      ["`@StateObject`", "creates and owns an observable object"],
      ["`@ObservedObject`", "observes an object it was given"],
      ["`@Published`", "announces a property's changes"],
      ["`@EnvironmentObject`", "reads a shared object injected higher up"],
      ["`@Environment`", "reads a system value such as colorScheme"]
    ],
    "explain": "Slides 15 to 18 and the week 6 tidbits."
  },
  {
    "q": "The parent holds `@StateObject var theTask`. How can a child with `@Binding var isComplete: Bool` be created?",
    "options": ["`ControlPanel(isComplete: $theTask.isComplete)`", "`ControlPanel(isComplete: theTask)`", "`ControlPanel(isComplete: $theTask)`", "`ControlPanel(isComplete: @theTask.isComplete)`"],
    "answer": 0,
    "explain": "Bind directly to the class's property (slide 9)."
  },
  {
    "q": "A view declares `@EnvironmentObject var nameInfo: NameInfo`. What else is needed for the app to run?",
    "options": ["`.environmentObject(NameInfo())` on an ancestor view, such as ContentView in the App struct", "`@Published var nameInfo` in the view", "A `@Binding` in the parent", "Nothing"],
    "answer": 0,
    "explain": "Without the injection the view finds no object in the environment and crashes."
  },
  {
    "type": "tf",
    "q": "For data modelled with a class, the course pairs @StateObject in the parent with @ObservedObject in the child.",
    "answer": true,
    "explain": "Slide 15's common pattern; structs pair @State with @Binding."
  }
]
```
