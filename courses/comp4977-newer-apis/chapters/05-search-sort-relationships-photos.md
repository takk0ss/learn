---
title: "A Query takes a #Predicate filter and SortDescriptor sort; two @Model classes that point at each other form a relationship; PhotosPicker loads a photo as Data"
minutes: 14
---

Week 12's script "SwiftData Search, Sort, Relationships & Photos", which polishes MovieFacts (the PolishMovieFacts project). Photos has 2 questions on the final and its code is all here.

## Searching rebuilds the query

`.searchable(text: $searchText)` adds a search bar bound to a `@State` string in ContentView. A `@Query` written as a property cannot change its filter, so the script moves the query into a sub-view, `MovieView`, and builds it in `init`. Each time the search text changes, SwiftUI recreates MovieView with a new query.

```swift
struct MovieView: View {
    @Query var movies: [Movie]
    @Environment(\.modelContext) var modelContext

    init(searchString: String = "", sortOrder: [SortDescriptor<Movie>] = []) {
        _movies = Query(filter: #Predicate { movie in
            if searchString.isEmpty {
                true
            } else {
                movie.title.localizedStandardContains(searchString)
            }
        }, sort: sortOrder)
    }
}
```

The parts:

- `_movies` is the property wrapper itself (the underscore name), so `init` can give it a new `Query`.
- A **predicate** is a test run on each object: return true to keep the movie, false to drop it. An empty search keeps every movie.
- `localizedStandardContains()` is `contains()` made case-insensitive, so "t" finds "Tarzan".

ContentView calls it as `MovieView(searchString: searchText, sortOrder: sortOrder)`.

![Typing T in the search bar leaves only Tarzan (Polish script)](courses/comp4977-newer-apis/figures/swiftdata-search.png)

## Sorting is an array of SortDescriptor

```swift
@State private var sortOrder = [SortDescriptor(\Movie.title)]

Menu("Sort", systemImage: "arrow.up.arrow.down") {
    Picker("Sort", selection: $sortOrder) {
        Text("Title (A-Z)")
            .tag([SortDescriptor(\Movie.title, order: .forward)])
        Text("Title (Z-A)")
            .tag([SortDescriptor(\Movie.title, order: .reverse)])
    }
}
```

Each picker option is tagged with the `SortDescriptor` array it stands for, and choosing it assigns that array to `sortOrder`. `\Movie.title` is a key path to the property to sort on. A query can also sort directly: `@Query(sort: [SortDescriptor(\Place.name), SortDescriptor(\Place.city)]) var places: [Place]` sorts by name, then city.

![The Sort menu with Title (A-Z) ticked above Rambo and Tarzan (Polish script)](courses/comp4977-newer-apis/figures/swiftdata-sort.png)

## Two models that reference each other form a relationship

A Movie remembers where it was seen, and a Place lists the movies seen there:

```swift
@Model
class Place {
    var name: String = ""
    var city: String = ""
    var movies: [Movie]? = [Movie]()
}

@Model
class Movie {
    var title: String = ""
    var year: Int
    var seenAt: Place?
}
```

SwiftData does three things on its own:

1. It sees the two classes reference each other and links them: setting a movie's `seenAt` adds it to that place's `movies` array (and removes it from the old one).
2. It creates storage for Place without any change to `.modelContainer(for: Movie.self)`, because Place is reachable from Movie.
3. It upgrades the existing Movie storage, giving old movies an empty `seenAt`.

The edit form picks a place with `Picker("Watched at", selection: $movie.seenAt)`. Because `seenAt` is optional, the tags are optional too: `.tag(Optional<Place>.none)` for "Unknown place" and `.tag(Optional(place))` for each place.

## Photos: store Data, pick with PhotosPicker

The model gets one property. `.externalStorage` tells SwiftData to keep the large blob in a separate file beside the database instead of inside it:

```swift
@Attribute(.externalStorage) var photo: Data?
```

The edit view does the rest (`import PhotosUI`):

```swift
@State private var selectedItem: PhotosPickerItem?

PhotosPicker(selection: $selectedItem, matching: .images) {
    Label("Select a photo", systemImage: "person")
}

func loadPhoto() {
    Task { @MainActor in
        movie.photo = try await selectedItem?.loadTransferable(type: Data.self)
    }
}
```

The Form has `.onChange(of: selectedItem, loadPhoto)`, so choosing a photo triggers the load. `loadTransferable(type: Data.self)` is async because the image may have to come from the library or iCloud. To show it:

```swift
if let imageData = movie.photo, let uiImage = UIImage(data: imageData) {
    Image(uiImage: uiImage)
        .resizable()
        .scaledToFit()
}
```

The picker runs out of process: the app sees only the photos the user selects, so it needs no photo-library permission prompt.

![The edit form with Select a photo, the title and year, and the Watched at picker (Polish script)](courses/comp4977-newer-apis/figures/edit-movie.png)

![After picking, the photo shows above Select a photo (Polish script)](courses/comp4977-newer-apis/figures/movie-photo.png)

```quiz
[
  {
    "q": "Which view lets the user choose an image from the photo library?",
    "options": ["`PhotosPicker`", "`ImagePicker`", "`PhotoLibraryView`", "`UIImage`"],
    "answer": 0,
    "explain": "`PhotosPicker(selection: $selectedItem, matching: .images)` from PhotosUI."
  },
  {
    "q": "What type does `PhotosPicker` put in its selection binding?",
    "options": ["`PhotosPickerItem?`", "`UIImage?`", "`Data?`", "`Image?`"],
    "answer": 0,
    "explain": "The item is then loaded with `loadTransferable(type: Data.self)`."
  },
  {
    "q": "What does `@Attribute(.externalStorage)` on `var photo: Data?` do?",
    "options": ["Stores the data in a separate file next to the database", "Uploads the photo to iCloud", "Keeps the photo only in memory", "Encrypts the photo"],
    "answer": 0,
    "explain": "Large blobs stay out of the SQLite file."
  },
  {
    "q": "What does `localizedStandardContains` add over `contains`?",
    "options": ["It ignores case", "It sorts the results", "It searches every property", "It runs on a background thread"],
    "answer": 0,
    "explain": "The script: same as contains(), except case-insensitive."
  },
  {
    "q": "Movie has `var seenAt: Place?` and Place has `var movies: [Movie]?`. What must change in `.modelContainer(for: Movie.self)`?",
    "options": ["Nothing: SwiftData finds Place through the relationship", "Add `Place.self`", "Add a ModelConfiguration", "Replace it with two containers"],
    "answer": 0,
    "explain": "One of the three things SwiftData does for you."
  },
  {
    "q": "Which value sorts movies by title from Z to A?",
    "options": ["`[SortDescriptor(\\Movie.title, order: .reverse)]`", "`[SortDescriptor(\\Movie.title, order: .forward)]`", "`#Predicate { $0.title > \"Z\" }`", "`.sorted(by: .title)`"],
    "answer": 0,
    "explain": "The Z-A option's tag in the Sort menu."
  }
]
```
