---
title: "SwiftData saves @Model classes: modelContainer(for:) sets up storage, @Query reads, and modelContext inserts and deletes"
minutes: 14
---

Week 5's "SwiftData or CoreData" deck (13 slides) and the SwiftData script that builds MovieFacts. The final gives SwiftData 3 questions. The midterm asked two of them (questions 71 and 79, in the [Final module](#/comp4977-final/midterm-firebase-adaptive-swiftdata)), and both were about what SwiftData is for.

## Persistence keeps data after the app closes

Without persistence, app data is lost when the app closes, user settings disappear and saved records cannot be recovered. To-do lists, notes, expense trackers and student systems all need it. SwiftData and CoreData both let data survive app restarts.

| | SwiftData | CoreData |
|---|---|---|
| Age | newer, built on top of CoreData | older, more mature |
| API | modern and Swift-friendly | more complex, Objective-C oriented |
| Efficiency | more efficient | less efficient |
| SwiftUI | integrates seamlessly | not as seamless |
| Features | fewer | more |

What they share: both are **object-relational mapping (ORM)** frameworks, both store and manage data in iOS apps, and both use **SQLite** underneath. The deck's advice: for most new SwiftUI projects, start with SwiftData. (The deck says SwiftData arrived with Xcode 14; Apple shipped it with Xcode 15 and iOS 17.)

The midterm's answers follow from this: SwiftData's purpose is "to simplify data management operations in iOS applications", and a developer picks it for an app "that takes advantage of the latest Swift language features".

![SwiftData architecture: SwiftUI View, SwiftData Model, ModelContext, SQLite Database (SwiftData or CoreData deck, slide 8)](courses/comp4977-newer-apis/figures/swiftdata-architecture.png)

![CoreData architecture: SwiftUI / UIKit, NSManagedObject, Managed Object Context, Persistent Container, SQLite Database (slide 11)](courses/comp4977-newer-apis/figures/coredata-architecture.png)

CoreData also needs a data model file (`.xcdatamodeld`), entity definitions, `NSManagedObject` classes and a persistent container set up by hand. SwiftData replaces all of that with plain Swift.

| Database term | Swift equivalent |
|---|---|
| Table | model class |
| Row | object instance |
| Column | property |
| Database | persistent store |

## Three steps make a class persistent

**Step 1: Mark the class `@Model`** (after `import SwiftData`). It must be a class.

```swift
import SwiftData

@Model
class Movie {
    var title: String
    var year: Int = 0

    init(title: String, year: Int) {
        self.title = title
        self.year = year
    }
}
```

**Step 2: Create a model container** in the App struct. The container is SwiftData's way of loading and saving data.

```swift
WindowGroup {
    ContentView()
}
.modelContainer(for: Movie.self)
```

**Step 3: Read with `@Query`** in a view. The array loads every Movie and is kept up to date whenever the data changes.

```swift
@Query var movies: [Movie] = []
```

![MovieFacts listing The Sound of Music, Barbie and Rambo from a @Query (SwiftData script)](courses/comp4977-newer-apis/figures/swiftdata-list.png)

## The model context creates, updates and deletes

```swift
@Environment(\.modelContext) var modelContext

func add() {
    let movie = Movie(title: "", year: 0)
    modelContext.insert(movie)
    path.append(movie)
}

func delete(at offsets: IndexSet) {
    for offset in offsets {
        let item = movies[offset]
        modelContext.delete(item)
    }
}
```

| CRUD | SwiftData |
|---|---|
| Create | `context.insert(student)` |
| Read | `@Query var students: [Student]` |
| Update | `student.name = "John"` (just assign) |
| Delete | `context.delete(student)` |

There is no save call in the script: SwiftData saves on its own. `delete` is attached with `.onDelete(perform: delete)` on the `ForEach`, which hands it an `IndexSet` of swiped rows.

![Swiping a row shows Delete; onDelete passes its index to modelContext.delete (SwiftData script)](courses/comp4977-newer-apis/figures/swiftdata-delete.png)

## @Bindable edits a model object in a form

`AddEditMovieView` receives the movie with `@Bindable var movie: Movie`, which allows `$movie.title` bindings to a model object. Typing in `TextField("Title", text: $movie.title)` writes straight into the stored movie, and the list updates when you go back.

A preview has no app container, so it builds one that lives in memory only:

```swift
#Preview {
    let config = ModelConfiguration(isStoredInMemoryOnly: true)
    let container = try! ModelContainer(for: Movie.self, configurations: config)
    let sampleMovie = Movie(title: "Inception", year: 2010)
    return AddEditMovieView(movie: sampleMovie)
        .modelContainer(container)
}
```

```quiz
[
  {
    "q": "Which macro makes a class something SwiftData can save?",
    "options": ["`@Model`", "`@Query`", "`@Bindable`", "`@Observable`"],
    "answer": 0,
    "explain": "`@Query` reads models; `@Bindable` binds to one."
  },
  {
    "q": "Where does `.modelContainer(for: Movie.self)` go?",
    "options": ["On the WindowGroup in the App struct", "On each model class", "Inside the #Predicate", "On every @Query"],
    "answer": 0,
    "explain": "One container for the app; every view below reads it from the environment."
  },
  {
    "q": "How does a view get the object that inserts and deletes models?",
    "options": ["`@Environment(\\.modelContext) var modelContext`", "`@State var context = ModelContext()`", "`@Query var context`", "`ModelContainer.shared`"],
    "answer": 0,
    "explain": "Then `modelContext.insert(movie)` and `modelContext.delete(movie)`."
  },
  {
    "q": "What do SwiftData and CoreData have in common?",
    "options": ["Both use SQLite as the underlying database", "Both need a .xcdatamodeld file", "Both are Objective-C oriented", "Both were introduced with SwiftUI"],
    "answer": 0,
    "explain": "Slide 4: both ORM frameworks, both store app data, both on SQLite."
  },
  {
    "q": "In the deck's table, which Swift thing matches a database column?",
    "options": ["A property", "A model class", "An object instance", "The persistent store"],
    "answer": 0,
    "explain": "Table = class, row = instance, column = property, database = persistent store."
  },
  {
    "type": "tf",
    "q": "To update a SwiftData object you assign to its property, for example `student.name = \"John\"`.",
    "answer": true,
    "explain": "Slide 10's Update row. SwiftData tracks the change and saves it."
  }
]
```
