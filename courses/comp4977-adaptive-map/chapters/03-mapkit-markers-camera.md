---
title: "MapKit in SwiftUI: import MapKit, show Map(), add a Marker at a CLLocationCoordinate2D, and set where it looks with MapCameraPosition"
minutes: 14
---

Week 10's MapKit deck (7 slides), the MapKit script and the Mapping project. The final gives maps 6 questions and no past exam covers them, so the script's API names are the material.

## MapKit is Apple's map framework

Slide 2: MapKit is *a framework by Apple for embedding maps into iOS apps*. It *provides map rendering, annotations, overlays, and user location tracking*, for navigation apps, location-based services and custom map visualisations.

The deck's slides 3 to 6 name the older UIKit classes, which can still appear as answer options:

| UIKit name | What it is |
|---|---|
| `MKMapView` | the main view that displays a map, with zoom and pan |
| `MKAnnotation` | marks a point, with a title and subtitle |
| `MKOverlay` | a shape drawn over the map (polygon, polyline, circle) |
| `MKPinAnnotationView` / `MKAnnotationView` | the standard pin / a custom annotation view |
| `MKOverlayRenderer` | customises how an overlay is drawn |
| `MKDirections` | routing and navigation |
| `CLLocationManager` | requests location permission and delivers location updates |
| map types | `.standard`, `.satellite`, `.hybrid` |

The SwiftUI versions below are what the script and the lab use.

## A map is one line

```swift
import MapKit

struct BasicMapView: View {
    var body: some View {
        Map()
    }
}
```

Nothing works until you **`import MapKit`**. A plain `Map()` shows the default region, North America.

![A plain Map() shows North America (MapKit script)](courses/comp4977-adaptive-map/figures/map-default.png)

## A Marker is a balloon at a coordinate

A coordinate is a **`CLLocationCoordinate2D`** with a latitude and longitude. Markers go in the map's content closure:

```swift
let granvilleIsland = CLLocationCoordinate2D(latitude: 49.270839, longitude: -123.1389251)

Map {
    Marker("Granville Island", coordinate: granvilleIsland)
}
```

With several markers the map zooms out to show them all. The script then moves the coordinates into an **extension**, so every view can write `.scienceWorld`:

```swift
extension CLLocationCoordinate2D {
    static let scienceWorld = CLLocationCoordinate2D(latitude: 49.273376, longitude: -123.103834)
    static let granvilleIsland = CLLocationCoordinate2D(latitude: 49.270839, longitude: -123.1389251)
    static let canadaPlace = CLLocationCoordinate2D(latitude: 49.2888248, longitude: -123.1111209)
}

Marker("Science World", systemImage: "tram.circle.fill", coordinate: .scienceWorld)
    .tint(.green)
```

`systemImage:` puts an SF Symbol in the balloon and `.tint` colours it.

![Three markers on Vancouver: the map zooms to fit them all (MapKit script)](courses/comp4977-adaptive-map/figures/map-markers.png)

## MapCameraPosition sets where the map looks

| Case | Shows |
|---|---|
| `.automatic` | whatever fits the content |
| `.region(MKCoordinateRegion)` | a centre and a span |
| `.item(MKMapItem)` | a specific map item |
| `.rect(MKMapRect)` | specific map boundaries |
| `.camera(MapCamera)` | an exact camera position |
| `.userLocation(fallback:)` | the user's location |

A region is a centre plus a span (in degrees) or a distance (in metres):

```swift
Map(initialPosition: .region(MKCoordinateRegion(
    center: .scienceWorld,
    span: MKCoordinateSpan(latitudeDelta: 0.05, longitudeDelta: 0.05))))

MKCoordinateRegion(center: .granvilleIsland, latitudinalMeters: 1000, longitudinalMeters: 1000)
```

**The smaller the span, the closer the zoom.** The lab asks for "a reasonable zoom level" on a theatre's latitude and longitude; that is a region with a small span.

## A binding makes the position change, and withAnimation animates it

`Map(initialPosition:)` sets the start only. To move the map from code, bind it to state:

```swift
@State private var position: MapCameraPosition = .automatic

Map(position: $position)

Button("Granville Island") {
    withAnimation {
        position = .camera(MapCamera(centerCoordinate: .granvilleIsland,
                                     distance: 800, heading: 90, pitch: 50))
    }
}
```

`MapCamera` takes a **distance** in metres, a **heading** (compass direction, 0 = north) and a **pitch** (tilt; above 0 gives the 3D perspective). Wrapping the change in **`withAnimation`** makes the map fly to the new spot.

```quiz
[
  {
    "q": "What must a Swift file contain before it can use `Map`?",
    "options": ["`import MapKit`", "`import CoreMaps`", "`import GoogleMaps`", "Nothing; Map is in SwiftUI"],
    "answer": 0,
    "explain": "The script's first step."
  },
  {
    "q": "Which type holds a latitude and longitude?",
    "options": ["`CLLocationCoordinate2D`", "`MKMapItem`", "`MapCamera`", "`CGPoint`"],
    "answer": 0,
    "explain": "From Core Location; Marker and Annotation take one as `coordinate:`."
  },
  {
    "q": "What does `Map()` show with no arguments?",
    "options": ["North America", "The user's location", "Cupertino", "A blank grey view"],
    "answer": 0,
    "explain": "The script's first screenshot."
  },
  {
    "q": "In `MKCoordinateSpan(latitudeDelta: 0.05, longitudeDelta: 0.05)`, what happens if the deltas are made smaller?",
    "options": ["The map zooms in", "The map zooms out", "The map tilts", "Nothing"],
    "answer": 0,
    "explain": "\"The smaller the value, the higher is the zoom level.\""
  },
  {
    "type": "match",
    "q": "Match each MapCameraPosition to what it shows.",
    "pairs": [
      [".automatic", "whatever fits the map's content"],
      [".region(...)", "a centre and a span"],
      [".item(...)", "a specific map item"],
      [".camera(...)", "an exact distance, heading and pitch"],
      [".userLocation(fallback:)", "where the user is"]
    ],
    "explain": "The script's list of MapCameraPosition options."
  },
  {
    "q": "Which code lets buttons move the map after it appears?",
    "options": ["`Map(position: $position)` with `@State var position: MapCameraPosition`", "`Map(initialPosition: .automatic)`", "`Map().region(.scienceWorld)`", "`MKMapView.move(to:)`"],
    "answer": 0,
    "explain": "initialPosition sets only the start; a binding lets code change it."
  },
  {
    "q": "In `MapCamera(centerCoordinate:distance:heading:pitch:)`, what does pitch control?",
    "options": ["The tilt of the camera, for a 3D view", "The compass direction", "The zoom in degrees", "The marker colour"],
    "answer": 0,
    "explain": "Heading is the direction; distance is in metres."
  },
  {
    "q": "In the UIKit-era deck, which class is the main view that displays a map?",
    "options": ["MKMapView", "MKAnnotation", "MKOverlay", "CLLocationManager"],
    "answer": 0,
    "explain": "Slide 3."
  }
]
```
