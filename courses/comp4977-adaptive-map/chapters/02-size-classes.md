---
title: "Size classes sort width and height into compact or regular; an iPhone in portrait is compact wide and regular tall"
minutes: 14
---

Size classes are the part of adaptive UI with exact answers to memorise, and the midterm asked for two of them: question 32, the environment value for the vertical size class, and question 64, an iPhone's width class in portrait. Sources: the deck's slides 9 to 11 and 19, and the script's size-class tables.

## A size class is a size category, not an object class

The script stresses that *class* here does not mean the object-oriented kind: it means a *size category* or *size grouping*, like weight classes in boxing. Instead of exact points, iOS describes each direction of the available space with one of two values:

| Direction | Environment value | Possible values |
|---|---|---|
| width (horizontal) | `\.horizontalSizeClass` | `.compact` or `.regular` |
| height (vertical) | `\.verticalSizeClass` | `.compact` or `.regular` |

![Width size class runs horizontally, height size class vertically; each is regular or compact (adaptive_UI script)](courses/comp4977-adaptive-map/figures/size-class-axes.png)

## The iPhone table

![Size classes for iPhones in portrait: every model is width compact, height regular (adaptive_UI script)](courses/comp4977-adaptive-map/figures/iphone-portrait.png)

![Size classes for iPhones in landscape: most models are width compact, height compact; the large Plus and Max models are width regular, height compact (adaptive_UI script)](courses/comp4977-adaptive-map/figures/iphone-landscape.png)

| Device and orientation | Width | Height |
|---|---|---|
| Any iPhone, portrait | **compact** | **regular** |
| Smaller iPhones, landscape (SE, 8, X, 12, 12 mini, 11 Pro, 12 Pro) | compact | **compact** |
| Large iPhones, landscape (Plus, XR, XS Max, 11, Pro Max) | **regular** | compact |
| iPad, either orientation (full screen) | regular | regular |

Two rules cover most questions: **portrait iPhone = compact width**, and **landscape iPhone = compact height**. The script's reasoning: in portrait *the device is perfectly usable vertically*, but *horizontal interaction is never good*; in landscape the height is what runs short.

![The same detail screen in portrait (width compact, height regular) and landscape (width compact, height compact): screen size might not change going from portrait to landscape, but usability does (adaptive_UI script)](courses/comp4977-adaptive-map/figures/usability-rotation.png)

## Reading the size class

```swift
@Environment(\.horizontalSizeClass) var horizontalSizeClass

var body: some View {
    if horizontalSizeClass == .compact {
        VStack { menu; content }       // iPhone: stacked
    } else {
        HStack { menu; content }       // iPad: side by side
    }
}
```

This is `@Environment`, the wrapper for SwiftUI's built-in values, not `@EnvironmentObject`. The view is redrawn whenever the value changes, for instance on rotation.

## The script's demo hides text in landscape

The week 6 Gandhi app reads a long text file. On a landscape iPhone the height is compact, so the script shows the text only when the vertical size class is regular:

```swift
@Environment(\.verticalSizeClass) var verticalSizeClass

VStack {
    HStack { Image(systemName: "map"); Text("Mahatma Gandhi") }
    if verticalSizeClass == .regular {
        Divider()
        Text(fileSupervisor.readData())
    }
}
```

*When the device is rotated to landscape orientation, the verbose text disappears.*

## An adaptive form

Slide 19 uses the width class to put two fields on one row when there is room:

```swift
Form {
    Section("Student Information") {
        if horizontalSizeClass == .regular {
            HStack {
                TextField("First Name", text: $firstName)
                TextField("Last Name", text: $lastName)
            }
        } else {
            TextField("First Name", text: $firstName)
            TextField("Last Name", text: $lastName)
        }
        TextField("Email", text: $email)
    }
}
```

On an iPad that means fewer rows and less scrolling; on an iPhone each field keeps its own row.

## Three kinds of difference

![The environment carries three kinds of difference: device characteristics, operating system states and user settings (adaptive_UI script)](courses/comp4977-adaptive-map/figures/environment-differences.png)

The script groups what an adaptive UI must react to as **device characteristics** (screen size, orientation, size class), **operating system states**, and **user settings** (Dynamic Type, dark mode, language). Some languages, such as Arabic and Hebrew, read right to left, and SwiftUI's stacks flip for them; week 6 showed this with `.environment(\.layoutDirection, .rightToLeft)`.

```quiz
[
  {
    "q": "What is the horizontal size class of an iPhone in portrait orientation?",
    "options": ["Compact", "Regular", "Expanded", "Wide"],
    "answer": 0,
    "explain": "Every iPhone in portrait is width compact, height regular (midterm question 64)."
  },
  {
    "q": "Which environment value gives the current vertical size class?",
    "options": ["`@Environment(\\.verticalSizeClass)`", "`@Environment(\\.verticalSizeCategory)`", "`@Environment(\\.verticalScreenSize)`", "`@EnvironmentObject var verticalSizeClass`"],
    "answer": 0,
    "explain": "Midterm question 32."
  },
  {
    "q": "An iPhone 12 mini is rotated to landscape. What are its size classes?",
    "options": ["Width compact, height compact", "Width regular, height compact", "Width compact, height regular", "Width regular, height regular"],
    "answer": 0,
    "explain": "Only the large Plus and Max models become width regular in landscape."
  },
  {
    "type": "match",
    "q": "Match each device and orientation to its size classes.",
    "pairs": [
      ["iPhone, portrait", "width compact, height regular"],
      ["iPhone 12 Pro, landscape", "width compact, height compact"],
      ["iPhone 12 Pro Max, landscape", "width regular, height compact"],
      ["iPad, full screen", "width regular, height regular"]
    ],
    "explain": "The script's size-class tables."
  },
  {
    "q": "The Gandhi demo hides its long text when the phone is turned to landscape. Which test does it use?",
    "options": ["`if verticalSizeClass == .regular { ... }`", "`if horizontalSizeClass == .compact { ... }`", "`if UIDevice.isLandscape { ... }`", "`if geometry.size.height > 500 { ... }`"],
    "answer": 0,
    "explain": "Landscape iPhones have a compact height, so the text shows only when height is regular."
  },
  {
    "q": "What does \"class\" mean in \"size class\"?",
    "options": ["A size category, like a weight class in boxing", "A Swift class that stores the screen size", "A CSS class", "The device's model number"],
    "answer": 0,
    "explain": "The script's boxing analogy."
  },
  {
    "type": "tf",
    "q": "Size classes are read with @EnvironmentObject.",
    "answer": false,
    "explain": "They are built-in environment values, read with `@Environment(\\.horizontalSizeClass)` and `@Environment(\\.verticalSizeClass)`."
  }
]
```
