---
title: "An adaptive UI uses flexible stacks, Spacer and maxWidth instead of fixed sizes, and lets GeometryReader, adaptive grids and ViewThatFits fit the space"
minutes: 14
---

The final gives Adaptive UI 9 of its 70 questions. Week 9's *Adaptive UI* deck (22 slides) and its script are the sources; the midterm touched the topic six times (size classes in questions 32 and 64, stacks and Spacer in 16, 35, 45 and 57).

## Adaptive means one layout for every screen

Slide 3: *An adaptive UI automatically changes its layout and appearance based on* **screen size, device orientation, available space, platform** (iOS, iPadOS, macOS, visionOS) **and accessibility settings**. The benefits: a better user experience, **less duplicate code**, **many devices from one codebase**, and designs that keep working on future devices.

The problem (slide 4) is range: an iPhone SE has a small screen, a Pro Max a large one, an iPad a wide display, a Mac resizable windows and Vision Pro a spatial interface. *A layout that looks good on one device may look terrible on another.* The deck's closing line: *Don't design for one screen. Design for all screens.*

## Stacks and Spacer adapt on their own

![SwiftUI's three building blocks for adaptive layout: VStack arranges vertically, HStack horizontally, and Spacer expands in either direction (adaptive_UI script)](courses/comp4977-adaptive-map/figures/stacks-spacer.png)

The script names **VStack, HStack and Spacer** as SwiftUI's built-in adaptive tools, with ZStack for layering, and advises doing *as much as we can with stack views*. **`Spacer()`** expands to fill free space, so `HStack { Text("Left"); Spacer(); Text("Right") }` keeps the two labels at the edges on any width (slide 7: pushes content apart, adjusts for screen size, avoids fixed positioning).

## Avoid fixed sizes

| | Code | Result |
|---|---|---|
| Bad | `.frame(width: 300, height: 100)` | may not fit small screens; wastes space on large ones |
| Better | `.frame(maxWidth: .infinity)` | uses the available width on every device |
| Bad | `.font(.system(size: 28))` | ignores the user's text size |
| Better | `.font(.title)` | scales with **Dynamic Type** |
| Images | `Image("gandhi").resizable().scaledToFit()` | keeps the aspect ratio, no clipping |

**Dynamic Type** (slide 15) is the accessibility setting that lets users enlarge text; text styles such as `.title` and `.body` follow it, fixed point sizes do not. An image is drawn at its own size until it is made **`.resizable()`**, and **`.scaledToFit()`** keeps its proportions while fitting the space.

## GeometryReader reports the space you have

```swift
GeometryReader { geometry in
    Rectangle()
        .fill(geometry.size.width > 500 ? .green : .red)
        .frame(width: geometry.size.width * 0.8, height: 100)
}
```

GeometryReader *provides information about the current view size* through `geometry.size.width` and `.height`, for responsive layouts, dynamic sizing and proportional positioning. The script's demo labels a width of 402 points "Small Screen" and 800 "Large Screen"; the rectangle always takes 80% of the width.

## LazyVGrid with adaptive columns

```swift
let columns = [GridItem(.adaptive(minimum: 120))]

LazyVGrid(columns: columns, spacing: 20) {
    ForEach(products) { product in ProductCard(product) }
}
```

`.adaptive(minimum: 120)` fits as many columns of at least 120 points as the width allows, so **the number of columns changes automatically**: two or three on an iPhone, more on an iPad or in landscape. Lab 6 used `LazyVGrid` (rows of columns, scrolling vertically) and `LazyHGrid` (columns of rows, scrolling horizontally) in two tabs. *Lazy* means cells are created only when they scroll into view.

## ViewThatFits picks the first layout that fits

```swift
ViewThatFits {
    HStack { Button("Add Course") { }; Button("Edit Course") { }; Button("Delete Course") { } }
    VStack { Button("Add Course") { }; Button("Edit Course") { }; Button("Delete Course") { } }
}
```

It tries its children in order and shows the first one that fits: *horizontal layout when possible*, vertical when space is limited.

## NavigationSplitView adapts navigation

```swift
NavigationSplitView {
    List(courses, id: \.self, selection: $selectedCourse) { course in Text(course) }
} detail: {
    if let selectedCourse { CourseDetailView(course: selectedCourse) }
    else { Text("Select a course") }
}
```

| Device | What NavigationSplitView shows |
|---|---|
| iPhone | sidebar hidden; behaves like push navigation |
| iPad | sidebar and detail side by side |
| Mac | desktop-style master-detail |

## Test on several devices

Slide 21: preview the layout on an iPhone SE, an iPhone Pro Max, an iPad Air and an iPad Pro, in both orientations, to *verify that your layout works everywhere*.

```quiz
[
  {
    "q": "According to slide 3, which is NOT something an adaptive UI responds to?",
    "options": ["The user's network speed", "Device orientation", "Available space", "Accessibility settings"],
    "answer": 0,
    "explain": "Screen size, orientation, available space, platform and accessibility settings."
  },
  {
    "q": "Which modifier lets a view use all the available width on any device?",
    "options": ["`.frame(maxWidth: .infinity)`", "`.frame(width: 300)`", "`.padding(.infinity)`", "`.scaledToFill()`"],
    "answer": 0,
    "explain": "Slide 8's better approach to fixed sizes."
  },
  {
    "q": "Which font choice supports Dynamic Type?",
    "options": ["`.font(.title)`", "`.font(.system(size: 28))`", "`.font(.custom(\"Arial\", fixedSize: 28))`", "`.frame(height: 28)`"],
    "answer": 0,
    "explain": "Text styles scale with the user's text-size setting; fixed sizes do not."
  },
  {
    "type": "match",
    "q": "Match each tool to what it does.",
    "pairs": [
      ["GeometryReader", "gives the current view's width and height"],
      ["`GridItem(.adaptive(minimum: 120))`", "fits as many columns as the width allows"],
      ["ViewThatFits", "shows the first child layout that fits"],
      ["NavigationSplitView", "sidebar and detail side by side on iPad"],
      ["`.resizable().scaledToFit()`", "scales an image and keeps its aspect ratio"]
    ],
    "explain": "Slides 12 to 18."
  },
  {
    "q": "How does NavigationSplitView behave on an iPhone?",
    "options": ["The sidebar is hidden and it behaves like push navigation", "It shows sidebar and detail side by side", "It crashes; it is iPad only", "It shows a tab bar"],
    "answer": 0,
    "explain": "Slide 17."
  },
  {
    "q": "Why does `HStack { Text(\"Left\"); Spacer(); Text(\"Right\") }` adapt to any width?",
    "options": ["Spacer expands to fill whatever space is left", "Spacer has a fixed width of 300", "HStack centres its children", "Text resizes its font"],
    "answer": 0,
    "explain": "Slide 7."
  },
  {
    "type": "tf",
    "q": "In a LazyVGrid with adaptive columns, the number of columns is set once and stays the same on every device.",
    "answer": false,
    "explain": "It changes with the width (slide 14)."
  }
]
```
