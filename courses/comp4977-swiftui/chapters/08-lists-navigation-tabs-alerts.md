---
title: "List shows rows, NavigationView drills down, TabView switches sections, and sheets and alerts appear when a Bool turns true"
minutes: 15
---

Week 4's decks on data-driven lists and multiple screens, with their scripts, and week 6's alert script. The midterm asked about List vs ScrollView, NavigationView vs TabView, Button vs NavigationLink, sheets, alerts and the title bar.

## A List is a view, not storage

Slides 6 and 7: the List view *helps us show a structured list of items*; lists *are NOT storage containers*; they are views that display data and let the user interact with it. **A list is always one column with multiple rows.** (A ScrollView only scrolls whatever you put in it; it has no rows or separators.) Settings, Music and the App Store are all lists.

Any data source must conform to **RandomAccessCollection** (an array does), and each row must be **uniquely identifiable**:

```swift
let foodItems = ["Apples", "Oranges", "Grapes"]

List(foodItems, id: \.self) { item in
    Text(item)
}
```

`id: \.self` uses each string itself as its identity, which works because the items are unique and Hashable. A type that adopts **Identifiable** (it has an `id`) needs no `id:` argument: `List(data.students) { item in ... }`.

## ForEach and Section give one list several sources

A List initializer takes only one data source, so several arrays go in through `ForEach`, and `Section` gives each a header:

```swift
List {
    Section(header: Text("Fruit")) {
        ForEach(fruit, id: \.self) { item in Text(item) }
    }
    Section(header: Text("Veg")) {
        ForEach(veg, id: \.self) { item in Text(item) }
    }
}
.listStyle(GroupedListStyle())
```

## Two ways to have multiple screens

![Why multiple screens: a drill-through hierarchy (Home, Details, Specifics, Distinctives) versus separate sections (Library, Favorites, For You, Browse, Search) (Building iOS apps with multiple screens, slide 3)](courses/comp4977-swiftui/figures/drill-vs-sections.png)

![TabView puts a tab bar at the bottom of the screen; NavigationView gives a navigation bar at the top and a stack of screens (Multiple screens deck, slide 4)](courses/comp4977-swiftui/figures/tab-vs-navigation.png)

| | `NavigationView` | `TabView` |
|---|---|---|
| Pattern | drill-through hierarchy | separate sections |
| Bar | navigation bar at the top, with a title and Back button | tab bar at the bottom |
| Moves with | `NavigationLink` | tapping a tab |

**NavigationView** is a container for a stack of views with a spot for a title. **NavigationLink** pushes its destination and gives a Back button automatically. Data goes to the next screen as **parameters of the destination view** (midterm question 50):

```swift
NavigationView {
    List {
        ForEach(DataModel.data, id: \.self) { item in
            NavigationLink(item.day, destination: DetailsView(data: item))
        }
    }
    .navigationTitle("Vancouver")
}
```

`.navigationTitle` goes on the content *inside* the NavigationView, not on the NavigationView itself. A `Button` runs an action; a `NavigationLink` navigates (midterm question 25). Newer code uses `NavigationStack`, the replacement for NavigationView since iOS 16; the course's scripts use NavigationView.

**TabView** shows one full-screen child per tab. Each child gets a `.tabItem` (an icon and a label; iOS always puts the symbol above the text and ignores any extra views) and a `.tag`:

```swift
TabView {
    HomeView().tabItem { Image(systemName: "house"); Text("Home") }.tag(1)
    SettingsView().tabItem { Image(systemName: "gear"); Text("Settings") }.tag(2)
}
```

## A sheet slides a temporary view over the current one

```swift
@State var isPresenting = false

Button("More Info") { isPresenting = true }
    .sheet(isPresented: $isPresenting) {
        Text("H \(data.high)° C")
    }
```

When the `@State` Bool becomes true the sheet slides up; the user dismisses it by sliding down, and SwiftUI sets the Bool back to false. The Firebase to-do app opens its new-item form this way.

## An alert is a title, a message and buttons

Week 6's script (iOS 15 and later) attaches `.alert` to a view and shows it when a bound Bool turns true:

```swift
@State private var showingAlert = false

Button("Show Alert") { showingAlert = true }
    .alert("Delete", isPresented: $showingAlert, actions: {
        Button("OK", role: .destructive, action: {})
    }, message: {
        Text("Are you sure?")
    })
```

With one button of role `.none` the alert shows only OK. A `.destructive` button is drawn in red, and the system adds a Cancel button beside it. Several `Button`s in `actions` give several choices ("Now", "Later", "Never"). An alert can hold **a title and multiple buttons** (midterm question 61). The older form, `.alert(isPresented: $showAlert) { Alert(title: Text("Error")) }`, still appears in the Firebase to-do app.

```quiz
[
  {
    "q": "Why does `List(foodItems, id: \\.self)` need the `id:` argument?",
    "options": ["Each row must be uniquely identifiable, and a String is not Identifiable", "To sort the rows", "To make the list editable", "To give the list a title"],
    "answer": 0,
    "explain": "`\\.self` uses each unique string as its own id. An Identifiable type needs no `id:`."
  },
  {
    "q": "A list needs three arrays (fruit, veg, bakery) with a header for each. What goes inside the List?",
    "options": ["A Section per array, each with a ForEach", "Three List views", "One ForEach over all three", "A TabView"],
    "answer": 0,
    "explain": "A List initializer takes one data source, so ForEach supplies each array and Section adds the header."
  },
  {
    "type": "match",
    "q": "Match each view or modifier to its job.",
    "pairs": [
      ["NavigationLink", "pushes a destination view onto the stack"],
      [".navigationTitle", "sets the title in the navigation bar"],
      [".tabItem", "gives a tab its icon and label"],
      [".sheet(isPresented:)", "slides a temporary view over the screen"],
      [".alert(_:isPresented:)", "shows a title, message and buttons"]
    ],
    "explain": "Weeks 4 and 6."
  },
  {
    "q": "Which container suits an app with separate, equal sections such as Library, Browse and Search?",
    "options": ["TabView", "NavigationView", "List", "Group"],
    "answer": 0,
    "explain": "Separate sections take a tab bar; a drill-through hierarchy takes NavigationView."
  },
  {
    "q": "How does a NavigationLink send an item to the next screen?",
    "options": ["As a parameter of the destination view: `DetailsView(data: item)`", "Through UserDefaults", "With a @Binding to the List", "By setting the navigation title"],
    "answer": 0,
    "explain": "Midterm question 50."
  },
  {
    "q": "Which property controls whether an alert is visible?",
    "options": ["A `@State` Bool passed as `isPresented: $showingAlert`", "A `@Published` String", "The alert's title", "A `let` constant"],
    "answer": 0,
    "explain": "Setting it to true shows the alert; SwiftUI sets it back to false on dismissal."
  },
  {
    "q": "In a TabView, where does iOS put a tab's SF Symbol relative to its Text?",
    "options": ["Always above the text", "Wherever it is written in the code", "Always below the text", "It ignores the symbol"],
    "answer": 0,
    "explain": "The tabbed-app script: the symbol goes above even if you swap them, and extra views are ignored."
  }
]
```
