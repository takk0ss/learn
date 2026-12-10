---
title: "The Fall 2025 midterm: the 20 views, navigation and Xcode questions"
minutes: 10
---

These are the Fall 2025 midterm's questions, word for word, with the options in the paper's order and the posted answer key. Question numbers are the paper's. The instructor's style carries over to the final: short recall of an API name, a property wrapper or a line of output. Answer each one before opening its explanation. These cover SwiftUI views, navigation, alerts and sheets, and Xcode itself, the rest of the final's 22 Swift and SwiftUI questions.

## Views are structs that conform to View

```quiz
[
  {
    "q": "Question 30. SwiftUI views are:",
    "options": [
      "objects",
      "structs",
      "classes",
      "storyboards"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "SwiftUI views are structs that conform to the `View` protocol and provide `var body: some View`."
  },
  {
    "q": "Question 73. What SwiftUI class or protocol is used to define a reusable piece of UI?",
    "options": [
      "UIView",
      "Scene",
      "Component",
      "View",
      "Layout"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "`View` is the protocol every reusable piece of SwiftUI UI conforms to. `UIView` is UIKit."
  },
  {
    "q": "Question 33. What is an advantage of creating a custom SwiftUI view?",
    "options": [
      "It makes your code easily reusable.",
      "Significantly better performance at runtime.",
      "It is required when using any binding values.",
      "It helps minimize the number of swift files."
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "A custom view (its own struct) can be reused anywhere and keeps `body` small. It does not make the app faster."
  },
  {
    "q": "Question 56. Which is one way to modify the attributes of a SwiftUI object?",
    "options": [
      "using dot syntax on the object",
      "right clicking the object in code and modifying the attributes you want to modify",
      "modify clicking the item in the canvas",
      "using the library"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "Modifiers are chained with dot syntax: `Text(\"Hi\").font(.title).foregroundStyle(.blue)`. Each returns a new view."
  },
  {
    "q": "Question 7. How can you use a system icon named \"the.icon\" in SwiftUI?",
    "options": [
      "Image(named:\"the.icon\")",
      "Image().systemicon(\"the.icon\")",
      "Image(systemName: \"the.icon\")",
      "Image(\"the.icon\")"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "`Image(systemName: \"the.icon\")` loads an SF Symbol. `Image(\"the.icon\")` (option d) looks for an image in the asset catalog instead."
  },
  {
    "q": "Question 63. SwiftUI images are placed in the _____ tab in XCode.",
    "options": [
      "Resources",
      "Images",
      "Icons",
      "Assets",
      "Models"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "Images go in the asset catalog, **Assets** (`Assets.xcassets`), and load with `Image(\"name\")`."
  },
  {
    "q": "Question 62. What is the difference between a 'List' and a 'ScrollView' in SwiftUI?",
    "options": [
      "A ScrollView is used for displaying a collection of data, while a List is used for displaying a single view that is larger than the screen.",
      "A List is used for error handling, while a ScrollView is used for displaying data.",
      "A ScrollView is used for error handling, while a List is used for displaying data.",
      "There is no difference between them.",
      "A List is used for displaying a collection of data, while a ScrollView is used for displaying content that is larger than the screen."
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "List shows rows of data (with separators, swipe actions, selection); ScrollView scrolls any content bigger than the screen."
  }
]
```

## NavigationLink pushes, TabView switches, sheets and alerts present

```quiz
[
  {
    "q": "Question 18. What is the difference between a 'NavigationView' and a 'TabView' in SwiftUI?",
    "options": [
      "A NavigationView is used for creating a hierarchical navigation interface, while a TabView is used for creating a tabbed interface.",
      "A TabView is used for creating a hierarchical navigation interface, while a NavigationView is used for creating a tabbed interface.",
      "There is no difference between them.",
      "A NavigationView is used for error handling, while a TabView is used for displaying data.",
      "A TabView is used for error handling, while a NavigationView is used for displaying data."
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "NavigationView (now `NavigationStack`) pushes screens in a hierarchy with a back button; TabView switches between top-level screens with a tab bar (`.tabItem { Label(...) }`)."
  },
  {
    "q": "Question 39. Which SwiftUI object provides a title bar at the top of the screen?",
    "options": [
      "List",
      "NavigationView",
      "TitleBar",
      "navigationTitle"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "NavigationView (NavigationStack today) provides the navigation bar at the top; `.navigationTitle(\"...\")` (option d) is the modifier that sets its text, not an object."
  },
  {
    "q": "Question 25. What is the difference between a 'Button' view and a 'NavigationLink' view in SwiftUI?",
    "options": [
      "Button is used for navigating to a new screen, while NavigationLink is used for triggering an action.",
      "There is no difference between them.",
      "Button is used for error handling, while NavigationLink is used for displaying data.",
      "NavigationLink is used for error handling, while Button is used for displaying data.",
      "NavigationLink is used for navigating to a new screen, while Button is used for triggering an action."
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "NavigationLink pushes a destination view when tapped; Button runs an action closure."
  },
  {
    "q": "Question 50. When using a NavigationLink, how can you send data to another view?",
    "options": [
      "Create static properties and modify them before creating the NavigationLink.",
      "Create a detail view with multiple properties",
      "Set parameters on the NavigationLink's destination object.",
      "You have to use binding properties."
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "Pass the data into the destination view's initializer: `NavigationLink(destination: DetailView(movie: movie)) { ... }`, or with `navigationDestination(for:)` and a value."
  },
  {
    "q": "Question 68. When is a sheet typically used in SwiftUI?",
    "options": [
      "To navigate to a different screen in the app",
      "To customize the appearance of a button",
      "To manage data models in the background",
      "To handle user interactions with text fields",
      "To display a temporary view on top of the current view"
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "`.sheet(isPresented:)` slides a temporary view up over the current one; the user swipes it down or code sets the Bool to false."
  },
  {
    "q": "Question 61. Which of the following can be included in a SwiftUI Alert?",
    "options": [
      "A title and multiple buttons",
      "A title and a message only",
      "A title, message, and a single button",
      "A title, message, and a text field",
      "A title, message, and a toggle switch"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "An alert has a title, an optional message and one or more buttons (`Button(\"Delete\", role: .destructive) { }`)."
  },
  {
    "q": "Question 74. What is the correct way to present an alert in SwiftUI?",
    "options": [
      "Using showAlert() modifier",
      "Using AlertViewController",
      "Using displayAlert() method",
      "Using UIAlertController directly in SwiftUI",
      "Using .alert(isPresented:content:) modifier"
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "`.alert(isPresented: $showAlert) { Alert(title: Text(\"Error\"), message: Text(msg)) }` (the to-do app's NewItemView). The newer form is `.alert(\"Title\", isPresented:) { buttons }`."
  }
]
```

## Xcode, storyboards and debugging

Question 51's posted key is doubtful; the explanation says why.

```quiz
[
  {
    "q": "Question 38. What is the name of the place that stores UI objects (or widgets) in XCode?",
    "options": [
      "the UI object list",
      "the Project Navigator",
      "the Library",
      "the Object Inspector"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "The **Library** (the + button at the top right, or Shift-Cmd-L) holds views, modifiers, images and colours to drag into code or the canvas."
  },
  {
    "q": "Question 44. Which is an advantage of using SwiftUI over Storyboards?",
    "options": [
      "SwiftUI automatically creates pins for you.",
      "SwiftUI performance in running apps is much better that storyboard performance.",
      "SwiftUI allows you to quickly preview your layouts in the XCode canvas.",
      "SwiftUI is supported on more legacy operating systems."
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "SwiftUI's live preview (the canvas and `#Preview`) shows layout changes as you type. It is not faster at runtime and needs iOS 13 or later."
  },
  {
    "q": "Question 58. Why might a developer choose to create an app using Storyboards instead of SwiftUI?",
    "options": [
      "Storyboards primarily use code to create user interfaces.",
      "Storyboards use a drag and drop interface built into Xcode.",
      "SwiftUI requires third party software.",
      "SwiftUI is very difficult to learn.",
      "SwiftUI is older than Storyboards"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "Storyboards (Interface Builder) let you design screens by drag and drop; SwiftUI is code first. SwiftUI is the newer of the two."
  },
  {
    "q": "Question 14. Which most accurately describes the term 'first responder' as it is used in iOS?",
    "options": [
      "the topmost text field in your app",
      "the object that was last tapped",
      "the object currently listening for user interaction events",
      "a non-visual object that handles events outside the user interface"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "The first responder is the object currently receiving user events, typically the text field being edited (which is why the keyboard is showing)."
  },
  {
    "q": "Question 51. What is the purpose of calling _printChanges() in SwiftUI?",
    "options": [
      "To print the changes made in a view",
      "To update the view with changes",
      "To visually represent the changes in a view",
      "To debug the changes made to a view",
      "Executes a block of code"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "**Flag: the posted key says c.** `Self._printChanges()` (written as `let _ = Self._printChanges()` inside `body`) prints to the console which property changed and caused the view's body to be re-evaluated. It is a debugging aid, so a (print the changes) or d (debug them) describe it better; c is graded right here because it is the key's answer."
  },
  {
    "q": "Question 70. When using 'dump()' in SwiftUI, what does it do?",
    "options": [
      "Prints a detailed description of a value",
      "Renders the value on the screen",
      "Executes a block of code",
      "Converts the value to a string",
      "Serializes an object"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "`dump(value)` prints a detailed description of the value to the console, including the nested properties of structs and classes; `print` shows only the top level."
  }
]
```
