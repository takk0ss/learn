---
title: "Annotation shows any view at a coordinate; MapPolyline and MapCircle draw, mapStyle and mapControls change the map, and UserAnnotation shows the user"
minutes: 14
---

The rest of week 10's MapKit script: custom annotations, lists of places, map styles, shapes, built-in controls, tapping a marker, the user's location and Look Around.

## Marker or Annotation

**`Marker`** draws Apple's standard balloon with a title and optional symbol. **`Annotation`** draws **any SwiftUI view** you give it at a coordinate:

```swift
Map(position: $position) {
    Annotation("Pick up", coordinate: .granvilleIsland, anchor: .bottom) {
        ZStack {
            Circle().foregroundStyle(.indigo.opacity(0.5)).frame(width: 80, height: 80)
            Image(systemName: "house.fill")
                .padding()
                .foregroundStyle(.white)
                .background(Color.indigo)
                .clipShape(Circle())
        }
    }
}
```

`anchor: .bottom` places the bottom of the view on the coordinate.

![An Annotation: a house symbol labelled Conference Center drawn at Granville Island (MapKit script)](courses/comp4977-adaptive-map/figures/map-annotation.png)

| | `Marker` | `Annotation` |
|---|---|---|
| Looks like | the system balloon | any view you build |
| Customise with | `systemImage:`, `.tint` | stacks, shapes, modifiers |
| Use for | standard points of interest | custom pins, badges, photos |

## Places come from a collection

```swift
struct Place: Identifiable {
    let id = UUID()
    let name: String
    let coordinate: CLLocationCoordinate2D
}

Map(position: $position) {
    ForEach(places) { place in
        Marker(place.name, coordinate: place.coordinate)
    }
}
```

`Place` adopts **Identifiable** so `ForEach` can tell the markers apart.

## mapStyle changes the map's look

```swift
Map { ... }
    .mapStyle(.imagery(elevation: .realistic))
```

`.standard` is the street map, `.imagery` satellite photos, and `.hybrid` photos with roads and labels on top; `elevation: .realistic` adds 3D terrain and buildings.

## MapPolyline and MapCircle draw on the map

```swift
MapPolyline(coordinates: [.granvilleIsland, .scienceWorld, .canadaPlace])
    .stroke(.blue, lineWidth: 4)

MapCircle(center: .granvilleIsland, radius: 500)       // metres
    .foregroundStyle(.orange.opacity(0.3))
    .stroke(.orange, lineWidth: 2)
```

A polyline connects points with a line (a route); a circle highlights a radius, such as a delivery zone. These are the SwiftUI forms of the deck's overlays.

![MapPolyline joining three markers and a MapCircle around Granville Island (MapKit script)](courses/comp4977-adaptive-map/figures/map-overlays.png)

## mapControls adds the standard buttons

```swift
.mapControls {
    MapCompass()
    MapPitchToggle()
    MapScaleView()
    MapUserLocationButton()
}
```

| Control | Does |
|---|---|
| `MapCompass()` | shows the heading; tap to turn back to north |
| `MapPitchToggle()` | switches between flat 2D and 3D |
| `MapScaleView()` | a distance scale bar while zooming |
| `MapUserLocationButton()` | re-centres on the user's location |

In the simulator, hold **Option** and drag to rotate or pinch the map.

![The compass and the 2D/3D pitch toggle in the corner of a 3D map (MapKit script)](courses/comp4977-adaptive-map/figures/map-controls.png)

## Tapping a marker selects it

```swift
@State private var selectedPlaceID: UUID? = nil
@State private var featuredPlace: Place? = nil

Map(selection: $selectedPlaceID) {
    ForEach(places) { place in
        Marker(place.name, coordinate: place.coordinate)
            .tag(place.id)                    // ties the marker to its id
    }
}
.onChange(of: selectedPlaceID) { _, newID in
    featuredPlace = places.first(where: { $0.id == newID })
}
.sheet(item: $featuredPlace) { place in Text(place.name) }
```

`Map(selection:)` binds to an optional id; **`.tag`** gives each marker the id to report. `.sheet(item:)` opens a sheet whenever the optional is non-nil.

![Tapping Science World selects its marker and opens a sheet (MapKit script)](courses/comp4977-adaptive-map/figures/map-selection.png)

## The user's location needs permission

Three steps, from the Mapping project's `CurrentLocationView`:

1. Add **Privacy - Location When In Use Usage Description** to the target's Info settings, with the text the permission prompt will show.
2. Ask for permission with Core Location's `CLLocationManager`, calling `requestWhenInUseAuthorization()` when the view appears.
3. Start the camera at the user and show the blue dot with `UserAnnotation()`.

```swift
@State private var position: MapCameraPosition = .userLocation(fallback: .automatic)
@State private var locationManager = LocationManager()   // wraps a CLLocationManager

Map(position: $position) {
    UserAnnotation()
}
.mapControls { MapUserLocationButton() }
.onAppear { locationManager.requestPermission() }       // calls requestWhenInUseAuthorization()
```

`.userLocation(fallback: .automatic)` falls back to the automatic position until a location arrives.

The simulator has no GPS: set a default location under the scheme's options (**Allow Location Simulation**, Default Location), as the script did with London.

## Look Around

**`LookAroundPreview(initialScene:)`** shows Apple's street-level imagery. The scene is fetched asynchronously with `MKLookAroundSceneRequest(coordinate:)` and `try await request.scene`; it is `nil` where no imagery exists.

```quiz
[
  {
    "q": "You want a custom view, such as a house icon in a circle, at a coordinate. Which map content do you use?",
    "options": ["Annotation", "Marker", "MapCircle", "MapScaleView"],
    "answer": 0,
    "explain": "Marker draws only the system balloon."
  },
  {
    "type": "match",
    "q": "Match each map item to its job.",
    "pairs": [
      ["MapPolyline", "draws a line through several coordinates"],
      ["MapCircle", "highlights a radius around a point"],
      ["MapCompass", "shows the heading and resets to north"],
      ["MapPitchToggle", "switches between 2D and 3D"],
      ["UserAnnotation", "the blue dot at the user's location"]
    ],
    "explain": "The MapKit script."
  },
  {
    "q": "Which modifier shows satellite imagery with realistic terrain?",
    "options": ["`.mapStyle(.imagery(elevation: .realistic))`", "`.mapControls(.satellite)`", "`.mapType(.hybrid3D)`", "`.tint(.realistic)`"],
    "answer": 0,
    "explain": "`.mapStyle(.hybrid)` adds roads and labels over the imagery."
  },
  {
    "q": "In `Map(selection: $selectedPlaceID)`, what tells the map which id belongs to which marker?",
    "options": ["`.tag(place.id)` on each Marker", "The marker's title", "`.id()` on the Map", "The order of the ForEach"],
    "answer": 0,
    "explain": "\"Crucial: couples the marker view with its data model id.\""
  },
  {
    "q": "What must be added to the project before the app can show the user's location?",
    "options": ["Privacy - Location When In Use Usage Description", "GoogleService-Info.plist", "A MapKit API key", "The Background Modes capability"],
    "answer": 0,
    "explain": "Then `requestWhenInUseAuthorization()` asks the user."
  },
  {
    "q": "Which call asks the user for location permission?",
    "options": ["`CLLocationManager().requestWhenInUseAuthorization()`", "`Map.requestLocation()`", "`UserAnnotation().authorize()`", "`MKMapView.showsUserLocation = true`"],
    "answer": 0,
    "explain": "The Mapping project's LocationManager."
  },
  {
    "q": "Why does Place adopt Identifiable?",
    "options": ["So ForEach can tell the markers apart", "So it can be saved to Firestore", "So the map can geocode it", "Marker requires a class"],
    "answer": 0,
    "explain": "`let id = UUID()` gives each place a stable identity."
  }
]
```
