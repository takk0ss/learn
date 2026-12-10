---
title: "@State makes a view's own data changeable and redraws on change; @Binding lets a child view change its parent's @State"
minutes: 14
---

Week 3's Adding Behavior deck and the *Exploring state with structs* and *Binding* scripts. State and binding are the single most-asked SwiftUI idea: the midterm had ten questions on property wrappers.

## A view's job is to show the data

Slide 2: *A view has one critical job: accurately represent the data of our application in what it displays on the screen.* Interacting changes data, so the UI must stay in sync with the data. And SwiftUI views are immutable structs: *The only way for SwiftUI to update an "immutable" view... is to compute a new value for it.* You never set a label's colour directly; you change the data and SwiftUI rebuilds the view from it.

![The Data Manager: SwiftUI watches theTask, and tapping Mark Complete changes isComplete, which redraws the screen (Adding behavior and working with data, slide 8)](courses/comp4977-swiftui/figures/data-manager.png)

The deck calls the thing that watches the data a **Data Manager**, *also referred to as a Property Wrapper*. `@State` is the first one.

## Two errors lead to @State

The script shows a task with a button:

```swift
struct ContentView: View {
    let theTask = Task(name: "Check all windows", isComplete: false, lastCompleted: nil)
    var body: some View {
        Button("Mark Complete") { theTask.isComplete = true }   // error
    }
}
```

1. *Cannot assign to property: 'theTask' is a 'let' constant.* Change `let` to `var`.
2. *Cannot assign to property: 'self' is immutable.* The view is a struct, and its body cannot change the struct's own properties.

The fix is **`@State var theTask = ...`**. The wrapper keeps the value outside the struct, so it can change, and **when a state value changes, SwiftUI recreates the view**. Xcode's description: *This property is a "source of truth" for this View and its descendants.* Midterm question 20: SwiftUI uses `@State` to modify values inside a struct.

`@State` is for simple value-type data (Bools, numbers, strings, structs) that the view owns, so it is usually `private`. The image follows the data with a conditional: `Image(systemName: theTask.isComplete ? "checkmark.square" : "square")`.

## Passing the value to a child breaks it

The buttons move into a subview, `ControlPanel`, which declares its own `@State var theTask: Task` and is created as `ControlPanel(theTask: self.theTask)`. It compiles, but tapping does nothing on screen. A struct is copied when passed, so the child changes its own copy and the parent's `theTask` never changes. *The @State annotation is not designed for this 2-way interaction.*

## @Binding is a two-way connection

*Creating a @Binding establishes a two-way, read/write dependency on data inside a sub-view.* The child declares a binding instead of state, and the parent passes its state with a **`$`** prefix:

```swift
struct ControlPanel: View {
    @Binding var theTask: Task
    var body: some View {
        Button("Mark Complete") { theTask.isComplete = true }
    }
}

// in ContentView
ControlPanel(theTask: $theTask)
```

`theTask` reads the value; `$theTask` is the binding to it, of type `Binding<Task>`. Without the `$`, Xcode says it *cannot convert value 'theTask' of type 'Task' to expected type 'Binding<Task>'* and offers to insert `$`.

| | `@State` | `@Binding` |
|---|---|---|
| Owns the data | yes: the source of truth | no: refers to someone else's |
| Given a value | at declaration | passed in by the parent with `$` |
| Typical place | parent view | child view |

Midterm question 34 put it the same way: the `@State` variable is the original, `@Binding` refers to it. Question 46 asked when to use neither: for a value the view only reads, such as `var color: Color` in `ColorSliderView`, a plain property is enough.

## Controls bind with $ too

A control that edits a value takes a binding to it:

```swift
@State var name = ""
TextField("Name", text: $name)       // typing updates name
Text("Hello, \(name)")               // and this redraws as you type

@State var red = 0.5
Slider(value: $red)
```

Toggles, pickers, alerts (`isPresented: $showingAlert`) and sheets work the same way.

## Previews need their own state

A preview of a view with a binding has to supply one. The current form is:

```swift
#Preview {
    @Previewable @State var value = 1.0
    ColorSliderView(value: $value, color: .green)
}
```

Older Xcode used a `static` `@State` inside a `PreviewProvider` struct; you may see either.

```quiz
[
  {
    "q": "A Button's action sets `theTask.isComplete = true` and Xcode says \"Cannot assign to property: 'self' is immutable\". What fixes it?",
    "options": ["Mark theTask with `@State`", "Change `struct ContentView` to `class ContentView`", "Mark the button `mutating`", "Use `let` instead of `var`"],
    "answer": 0,
    "explain": "@State stores the value outside the immutable view struct and redraws the view when it changes."
  },
  {
    "q": "What does SwiftUI do when a `@State` value changes?",
    "options": ["Recomputes the view's body and redraws it", "Nothing until the app restarts", "Saves the value to disk", "Sends it to the parent view"],
    "answer": 0,
    "explain": "\"When the state value is changed, SwiftUI recreates the view.\""
  },
  {
    "q": "How does ContentView pass its `@State var theTask` to a child's `@Binding var theTask`?",
    "options": ["`ControlPanel(theTask: $theTask)`", "`ControlPanel(theTask: theTask)`", "`ControlPanel(theTask: &theTask)`", "`ControlPanel(theTask: @theTask)`"],
    "answer": 0,
    "explain": "The `$` prefix gives the Binding<Task>, not the Task."
  },
  {
    "q": "The child declared `@State var theTask: Task` and received `self.theTask`. Why did tapping its button not update the parent?",
    "options": ["The child changed its own copy of the struct", "The button had no action", "State variables cannot be Bool", "The parent was not a View"],
    "answer": 0,
    "explain": "Structs are copied when passed; @Binding connects the child to the parent's value instead."
  },
  {
    "type": "match",
    "q": "Match each declaration to the right situation.",
    "pairs": [
      ["`@State private var isOn = false`", "a value this view owns and changes"],
      ["`@Binding var isOn: Bool`", "a value a parent owns that this view changes"],
      ["`var color: Color`", "a value this view only reads"],
      ["`TextField(\"Name\", text: $name)`", "a control editing state through a binding"]
    ],
    "explain": "Midterm questions 34 and 46."
  },
  {
    "q": "What is a property wrapper such as `@State` also called in the week 3 deck?",
    "options": ["A Data Manager", "A view modifier", "A protocol", "A closure"],
    "answer": 0,
    "explain": "Slide 13: \"Data Manager is also referred to as Property Wrapper.\""
  },
  {
    "type": "tf",
    "q": "In SwiftUI you update the screen by changing the view's properties directly, for example setting a label's colour.",
    "answer": false,
    "explain": "Slide 9: \"We never manipulate the View hierarchy directly.\" You change the data and SwiftUI computes a new view."
  }
]
```
