---
title: "A SwiftUI view is a struct whose body returns some View; stacks lay out children and modifiers return new views"
minutes: 14
---

Week 3's two decks on single-view apps, with the NightWatch scripts. The midterm asked what SwiftUI views are (structs), how to show a system icon, where the Library is, and how ZStack, HStack, Spacer and Divider differ.

## Every UI thing is a View

Slide 5: *A SwiftUI View is a description of anything that is capable of being drawn in a rectangular region on an iOS screen.* Text, images, buttons, stacks and whole screens are all views, and **SwiftUI views are structs**.

![The View protocol: ContentView adopts it by having a computed property named body that returns some View (Building single view apps, Part 1, slide 7)](courses/comp4977-swiftui/figures/view-protocol.png)

```swift
struct ContentView: View {
    var body: some View {
        Text("Hello, world!")
            .padding()
    }
}
```

Three things make this work:

- `ContentView: View` adopts the **View protocol**, *the central piece of SwiftUI that holds everything else together.*
- `body` is a **computed property**; since Swift 5 a single expression needs no `return`.
- **`some View`**: body must return *an instance of one specific kind of View*, and `some` lets the compiler work out which.

## The app starts at @main

The project's `App` struct is the entry point (slide 6). Its `WindowGroup` holds the **root view**:

```swift
@main
struct NightWatchApp: App {
    var body: some Scene {
        WindowGroup { ContentView() }
    }
}
```

## Stacks put several views together

`body` returns one view, so several views go in a **layout container** (slide 10):

| Container | Arranges children |
|---|---|
| `VStack` | top to bottom |
| `HStack` | side by side |
| `ZStack` | on top of each other, back to front |
| `Group` | no layout of its own; groups views so modifiers apply to all |

`VStack(alignment: .leading)` lines the children up on the left. **`Spacer()`** takes up all free space along the stack's direction, pushing the views apart; **`Divider()`** draws a thin line between views.

![View hierarchy: body is the parent of a VStack, whose children are a Circle, a Rectangle and an HStack, which is itself a parent. "Child view" means the same as "subview" (Part 2, slide 2)](courses/comp4977-swiftui/figures/view-hierarchy.png)

![The SwiftUI layout process: the parent offers space, the child chooses its own size, and the parent places the child in the centre of its space (Part 2, slide 3)](courses/comp4977-swiftui/figures/layout-process.png)

Slide 3's three steps are why a `Text` in an empty screen sits in the middle: the child takes only the size it needs and the parent centres it. Views are laid out inside the screen's **safe area**, clear of the notch and home indicator.

## Modifiers are functions that return new views

`.font(.title3)`, `.padding()`, `.foregroundColor(.yellow)` and `.background(.green)` are **view modifiers**. Each is a function that takes the view and returns a new, modified view (slide 16: *functions transform*), so order matters: `.padding().background(.green)` colours the padded area, `.background(.green).padding()` does not. Midterm question 56's answer was this: you change a view's attributes with **dot syntax**.

A modifier on a container applies to all its children: the NightWatch app sets `.foregroundColor(.gray)` once on the outer `VStack`.

## Symbols, groups and comments

- **SF Symbols**: Apple's icon set, browsed in the SF Symbols app (*Copy Name*). Show one with `Image(systemName: "moon.stars")`; `Text(Image(systemName: "moon.stars"))` puts it inline in text.
- Your own images go in the **Assets** catalogue and load with `Image("gandhi")`.
- **The Library** (View > Show Library, **Shift-Command-L**) holds every control, ready to drag onto the canvas or into code.
- **Command-click** a view for *Embed in HStack*, *Extract Subview* and *Embed in List*.
- `// MARK: Nightly Tasks` puts a heading in Xcode's jump bar and minimap. `// TODO:` and `// FIXME:` are the other two marked comments.
- `#Preview { ContentView() }` draws the view in the canvas without running the simulator; this live preview is the advantage over Storyboards that midterm question 44 asked about.

## A custom view is reusable

*Extract Subview* turns a block into its own struct. Week 3 made `ColorSliderView` once and used it for red, green and blue:

```swift
ColorSliderView(value: $red, color: .red)
ColorSliderView(value: $green, color: .green)
ColorSliderView(value: $blue, color: .blue)
```

Its parameters (a binding and a `Color`) are the next lesson's subject.

```quiz
[
  {
    "q": "What are SwiftUI views?",
    "options": ["Structs that adopt the View protocol", "Classes that inherit from UIView", "Enums with a body case", "Storyboard scenes"],
    "answer": 0,
    "explain": "Midterm question 30's answer, and week 3 Part 2's \"SwiftUI Views are structs\"."
  },
  {
    "q": "In `var body: some View`, what does `some` mean?",
    "options": ["body returns one specific kind of view, which the compiler works out", "body may return any number of views", "body may return nil", "body is optional to implement"],
    "answer": 0,
    "explain": "Slide 9."
  },
  {
    "type": "match",
    "q": "Match each view to what it does.",
    "pairs": [
      ["VStack", "arranges children top to bottom"],
      ["HStack", "arranges children side by side"],
      ["ZStack", "layers children on top of each other"],
      ["Spacer", "fills the free space between views"],
      ["Divider", "draws a thin separating line"]
    ],
    "explain": "Midterm questions 16, 35 and 57."
  },
  {
    "type": "reorder",
    "q": "Put the SwiftUI layout process in order.",
    "lines": ["The parent offers the child some space", "The child chooses its own size within that space", "The child reports its size back", "The parent positions the child in the centre of its space"],
    "explain": "Part 2, slide 3."
  },
  {
    "q": "How do you show the SF Symbol named \"moon.stars\"?",
    "options": ["`Image(systemName: \"moon.stars\")`", "`Image(\"moon.stars\")`", "`Symbol(\"moon.stars\")`", "`Icon(name: \"moon.stars\")`"],
    "answer": 0,
    "explain": "`Image(\"name\")` loads from the Assets catalogue instead."
  },
  {
    "q": "Which shortcut opens Xcode's Library of controls?",
    "options": ["Shift-Command-L", "Command-B", "Command-U", "Shift-Command-O"],
    "answer": 0,
    "explain": "View > Show Library. Command-B builds and Command-U runs tests."
  },
  {
    "q": "Which comment adds a heading to Xcode's jump bar?",
    "options": ["`// MARK: Weekly Tasks`", "`// TODO: Weekly Tasks`", "`/// Weekly Tasks`", "`#pragma Weekly Tasks`"],
    "answer": 0,
    "explain": "TODO and FIXME are also recognised, but MARK is the section heading."
  },
  {
    "q": "What is the root view of a new SwiftUI app?",
    "options": ["The view inside WindowGroup in the @main App struct", "The first view in the Assets catalogue", "The view named Main", "Whichever view was created first"],
    "answer": 0,
    "explain": "Part 1, slide 6."
  }
]
```
