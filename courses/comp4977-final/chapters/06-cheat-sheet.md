---
title: "The cheat sheet: every API name and list the final can ask, in exam-weight order"
minutes: 15
---

The final allows **one handwritten letter-size sheet, both sides**, so this page is a draft to copy, not to print and bring. [Print page](/courses/comp4977-final/sheet/index.html) lays the same content out on two letter sides, side 1 for Firebase, Swift and SwiftUI and adaptive UI, side 2 for the newer topics. Copy it in this order (heaviest topics first), shorten as you go, and add in pen whatever the drills show you still miss. Bold items are the exact names a distractor is most likely to misspell.

## Firebase is configured once, then everything goes through Auth.auth() and Firestore.firestore()

*Sheet heading: Firebase (13)*

- **BaaS** by Google: Authentication, **Firestore** (NoSQL, **document-oriented**: collection → document → fields; subcollections `users/{uid}/todos`), Storage (images, PDFs, video), Cloud Functions, Analytics, Crashlytics, Messaging (push).
- **Setup:** console: create project → add iOS app with the **bundle ID** → download **`GoogleService-Info.plist`** into the project root, all targets → SPM `github.com/firebase/firebase-ios-sdk`: **FirebaseAuth, FirebaseCore, FirebaseFirestore** (+ FirebaseStorage) → Build » Authentication » enable Email/Password or Anonymous.
- **Init:** `import FirebaseCore`; **`FirebaseApp.configure()`** in the App struct's `init()` (or AppDelegate `didFinishLaunching`).
- **Auth:** `Auth.auth().createUser(withEmail:password:)` · `.signIn(withEmail:password:)` · `.signInAnonymously()` · **`try Auth.auth().signOut()`** (throws) · `Auth.auth().currentUser?.uid` (nil = signed out) · `addStateDidChangeListener { _, user in }`. Providers: email/password, anonymous, Apple, Google, phone.
- **Anonymous auth:** temporary account, no credentials; SDK gets a **unique ID** for the user on this device; use the uid to tell users' data apart; can later **link** real credentials and keep the data.
- **Firestore:** `let db = Firestore.firestore()` · `db.collection("books").addDocument(data: [...])` (auto ID) · `.document(id).setData(dict)` (you name the ID; overwrites) · `.setData(from: codable)` / `addDocument(from:)` · `.getDocuments()` / `.getDocument { snap, err in }` read once · **`.addSnapshotListener { snapshot, error in }`** real-time · `.whereField("userId", isEqualTo: uid)` · `.order(by: "createdTime")` · `.delete()` · `doc.data(as: Task.self)`.
- **Model:** `struct Task: Codable, Identifiable { @DocumentID var id: String? ... }`.
- **Storage:** `Storage.storage().reference().child("images/photo.jpg")`; upload file → save its URL in Firestore.
- **MVVM:** view model `ObservableObject` with `@Published var books`; no Firebase calls in views; **security rules** (e.g. read/write only for authenticated users), never trust the app alone.

## Structs use @State and @Binding; classes use ObservableObject, @Published, @StateObject and @ObservedObject

*Sheet heading: State and binding*

- **Struct model:** owner `@State private var x` → child `@Binding var x`, passed as `$x`. @State lets a view change values in its (immutable) struct.
- **Class model:** `class Task: ObservableObject { @Published var isComplete }`. Owner/creator **`@StateObject`** (created once, survives refreshes); receiver **`@ObservedObject`** (observes, doesn't own). Or bind one property: `ControlPanel(isComplete: $theTask.isComplete)`. Without @Published the UI doesn't refresh.
- **`@EnvironmentObject`**: shared with all descendants after `.environmentObject(obj)`. **`@Environment(\.key)`**: system values: `colorScheme`, `locale`, `horizontalSizeClass`, `dismiss`, `modelContext`.
- iOS 17: `@Observable` class (AIService), **`@Bindable`** to edit a SwiftData model in a form.

## Swift basics the midterm drilled

*Sheet heading: Swift*

- `let` constant, `var` variable · `[1,2,3]` array · `["k": v]` dict, `dict[key]` → optional · **Set**: unique, unordered · tuple `("Alex", 30)` · `"\(n)"` interpolation.
- Optional `String?` = value or **nil** · `if let` / **`if var`** (mutable copy) / `guard let ... else { return }` (exit early) / `??`.
- `switch` must be exhaustive → `default` · **`defer`** runs when the scope exits · braces on `if` are required.
- **Struct** = value, copied, free **memberwise init** · **class** = reference, `init`, `===` same instance · `class Monkey: Animal, Speak` = inherits Animal, adopts Speak · protocol = blueprint · `Identifiable` needs `id` · closure = unnamed function that captures values.

## SwiftUI views, navigation, data and files

*Sheet heading: SwiftUI views*

- Views are **structs** conforming to `View`; modifiers by dot syntax · VStack / HStack / **ZStack** (layers) · **Spacer** expands, **Divider** draws a line · **List** = data rows, **ScrollView** = content bigger than screen.
- `NavigationStack` + `NavigationLink` push (pass data in the destination's init) · `TabView` + `.tabItem { Label(...) }` · `.sheet(isPresented:)` temporary view on top · `.alert(isPresented: $show) { Alert(title:message:) }` (title, message, buttons).
- `Image(systemName:)` SF Symbol vs `Image("x")` from **Assets** · Library = Shift-Cmd-L · canvas preview = SwiftUI's edge over storyboards (drag and drop).
- **`URLSession`** networking · `try JSONDecoder().decode(T.self, from: data)` into `Codable` structs (make the struct first) · **`FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)`** → array of URLs · `dump()` detailed print · `Self._printChanges()` why the body re-ran.

## Adaptive UI uses stacks, size classes and flexible frames instead of fixed sizes

*Sheet heading: Adaptive UI (9)*

- Adapts layout to **screen size, orientation, available space, platform** (iOS, iPadOS, macOS, visionOS) and **accessibility settings**. Benefits: better UX, less duplicate code, one codebase, future-proof. "Don't design for one screen."
- **Size classes** `.compact` / `.regular`, horizontal and vertical: **iPhone portrait: width compact, height regular** · iPhone landscape: height compact (Plus/Pro Max: width regular) · **iPad: regular, regular**.
- `@Environment(\.horizontalSizeClass) var hSize` → `if hSize == .compact { VStack } else { HStack }` (also `\.verticalSizeClass`).
- Avoid `.frame(width: 300)`; use **`.frame(maxWidth: .infinity)`** · `GeometryReader { geo in ... geo.size.width * 0.8 }` · `LazyVGrid(columns: [GridItem(.adaptive(minimum: 120))])` column count adapts.
- **Dynamic Type:** `.font(.title)`, not `.font(.system(size: 28))` · `Image("x").resizable().scaledToFit()` keeps aspect ratio.
- **`NavigationSplitView { sidebar } detail: { }`**: iPhone = push navigation, iPad = side by side, Mac = master-detail · **`ViewThatFits { HStack {} VStack {} }`** uses the first that fits · test with previews: iPhone SE, Pro Max, iPad.

## MapKit for SwiftUI draws a Map with markers, annotations, a camera position and controls

*Sheet heading: Map (6)*

- `import MapKit` · `Map()` alone shows North America · **`Marker("Name", coordinate: c)`** (balloon; `systemImage:`, `.tint(.orange)`) vs **`Annotation("Title", coordinate: c, anchor: .bottom) { any view }`**.
- `CLLocationCoordinate2D(latitude:longitude:)`; shared spots as `static let` in an `extension CLLocationCoordinate2D` · `ForEach(places)` with `struct Place: Identifiable`.
- **`MapCameraPosition`**: `.automatic`, `.region(MKCoordinateRegion(center:span: MKCoordinateSpan(latitudeDelta: 0.05, longitudeDelta: 0.05)))` (**smaller span = closer zoom**; or `latitudinalMeters:`), `.item(MKMapItem)`, `.rect(MKMapRect)`, `.camera(MapCamera(centerCoordinate:distance:heading:pitch:))` (pitch = 3D), `.userLocation(fallback: .automatic)`.
- `Map(initialPosition: ...)` once · **`Map(position: $position)`** + `withAnimation { position = ... }` animates.
- `.mapStyle(.standard / .hybrid / .imagery(elevation: .realistic))` · `MapPolyline(coordinates:).stroke(.blue, lineWidth: 4)` · `MapCircle(center:radius:)` · **`.mapControls { MapCompass(); MapPitchToggle(); MapScaleView(); MapUserLocationButton() }`**.
- Tap selection: `Map(selection: $selectedID) { Marker(...).tag(place.id) }` + `.onChange(of: selectedID)` · `UserAnnotation()` = blue dot; Info.plist **Privacy - Location When In Use Usage Description**; `CLLocationManager` asks permission · `LookAroundPreview(initialScene:)` from `try await MKLookAroundSceneRequest(coordinate:).scene`.
- Deck (UIKit names): `MKMapView`, `MKAnnotation` (pins), `MKOverlay` + `MKOverlayRenderer` (shapes), `MKPinAnnotationView`, `showsUserLocation = true`, `CLLocationManagerDelegate`, map types .standard/.satellite/.hybrid, **`MKDirections`** routing.

## Unit tests check logic with XCTest, UI tests drive the app with XCUITest

*Sheet heading: Testing (6)*

- **Unit**: fast, isolated, most numerous · **integration**: components together · **UI**: simulates the user, slowest but most realistic.
- File → New → Target → **Unit Testing Bundle** · run **⌘U** (Product » Test) · `import XCTest` + **`@testable import Weather`** · `final class ClimateTests: XCTestCase` · methods start with **`test`** · `XCTAssertEqual(result, 32)`, `XCTAssertTrue`, `XCTAssertFalse`.
- The **view model** is the easiest and most important part to unit test (MVVM).
- **Never test against a real API** (slow, unreliable, needs internet): `protocol WeatherService`, real `APIWeatherService`, **`MockWeatherService`** with a settable value, injected by `init(service: WeatherService)`; `@MainActor func testLoad() async throws { try await vm.loadData() }`.
- **XCUITest:** `.accessibilityIdentifier("taskField")` · `let app = XCUIApplication(); app.launch()` · `app.textFields["taskField"].tap()` · `.typeText("Buy Milk")` · `app.buttons["addButton"].tap()` · `XCTAssertTrue(app.staticTexts["Buy Milk"].exists)` · `app.navigationBars["Tasks"].exists` · UI test recorder · code coverage.

## Foundation Models gives Swift on-device access to Apple Intelligence's model

*Sheet heading: Foundation Models (5)*

- Native Swift API to the on-device LLM behind **Apple Intelligence**: text generation, **structured output**, tool calling, image understanding; data stays private. Needs **Xcode 26, iOS 26**, a supported device with Apple Intelligence on; built into the SDK, **no packages**.
- `import FoundationModels` · **`let session = LanguageModelSession()`** (keeps conversation context) · `let r = try await session.respond(to: prompt)` → **`r.content`** · call inside `Task { }`.
- **`@Generable`** `struct QuizQuestion { let question: String; let answer: String }` → `session.respond(to: p, generating: QuizQuestion.self)` → `Response<QuizQuestion>` · check **`SystemLanguageModel.default.isAvailable`**.

## Swift Charts draws a pie with SectorMark and a donut with innerRadius

*Sheet heading: Chart (3)*

- `import Charts` · `Chart { ForEach(data) { s in SectorMark(angle: .value("Stream", s.value), angularInset: 2).foregroundStyle(by: .value("Name", s.name)) } }` · **pie = `SectorMark`**, **donut = `innerRadius: .ratio(0.618)`**, bigger `outerRadius` pulls a slice out · `.chartLegend(.hidden)` · `.annotation(position: .overlay) { Text(...) }` · `.cornerRadius(6)`. Other marks: `BarMark`, `LineMark`, `PointMark`.

## SwiftData saves @Model classes through a model container and context

*Sheet heading: SwiftData (3)*

- `import SwiftData` · **`@Model`** `class Movie` · `.modelContainer(for: Movie.self)` on `WindowGroup` · **`@Query var movies: [Movie]`** (auto-updates) · `@Environment(\.modelContext) var modelContext` · `modelContext.insert(m)` / `.delete(m)` (from `.onDelete(perform:)`'s IndexSet) · `@Bindable var movie` in the edit form · preview: `ModelConfiguration(isStoredInMemoryOnly: true)`.
- **Search/sort:** `.searchable(text: $searchText)` · `Query(filter: #Predicate { $0.title.localizedStandardContains(s) }, sort: sortOrder)` (case-insensitive) · `SortDescriptor(\Movie.title, order: .reverse)`.
- **Relationship:** `Place` has `var movies: [Movie]?`, `Movie` has `var seenAt: Place?` → SwiftData links them, adds storage and upgrades the schema itself. Newer than Core Data (iOS 17, macros, less code).

## PhotosPicker loads a picked image as Data

*Sheet heading: Photos (2)*

- `import PhotosUI` · `@State var selectedItem: PhotosPickerItem?` · **`PhotosPicker(selection: $selectedItem, matching: .images) { Label(...) }`** · `.onChange(of: selectedItem, loadPhoto)` · `movie.photo = try await selectedItem?.loadTransferable(type: Data.self)` · store as **`@Attribute(.externalStorage) var photo: Data?`** · show `Image(uiImage: UIImage(data: d)!)` · the user picks, so the app gets private access to just that photo.

## Localization maps keys to per-language strings in a String Catalog

*Sheet heading: Localization (2)*

- Project » Info » **Localizations** » + **French (fr)** · New File » **String Catalog** = **`Localizable.xcstrings`** · key `hello`: en "Hello World", fr "Bonjour le monde" · **`Text("hello")`** looks the key up · test: Settings » General » **Language & Region** » French. Legacy `Localizable.strings`: `"hello" = "Hello World";`.
