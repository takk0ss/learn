---
title: "Mock adaptive UI and MapKit questions in the final's format: 10 multiple choice and 5 matching rows"
minutes: 12
---

Adaptive UI has 9 questions on the final and Map has 6. These 15 are new, in the instructor's style, and none repeats a midterm or lesson question. Aim for about 50 seconds each.

## Multiple choice

```quiz
[
  {
    "q": "Which is a benefit of an adaptive UI listed in the deck?",
    "options": ["Supports multiple devices with one codebase", "Removes the need for previews", "Makes apps run faster", "Lets apps skip accessibility"],
    "answer": 0,
    "explain": "Slide 3: better experience, less duplicate code, one codebase, future-proof."
  },
  {
    "q": "Which line is the deck's example of bad practice?",
    "options": ["`.frame(width: 300, height: 100)`", "`.frame(maxWidth: .infinity)`", "`Spacer()`", "`.font(.title)`"],
    "answer": 0,
    "explain": "Fixed sizes may not fit small screens and waste space on large ones."
  },
  {
    "q": "What is the vertical size class of an iPhone in portrait?",
    "options": ["Regular", "Compact", "Expanded", "It has none"],
    "answer": 0,
    "explain": "Portrait iPhone: width compact, height regular."
  },
  {
    "q": "An iPhone Pro Max is turned to landscape. Which size class becomes regular?",
    "options": ["Horizontal (width)", "Vertical (height)", "Both", "Neither"],
    "answer": 0,
    "explain": "Large iPhones in landscape: width regular, height compact."
  },
  {
    "q": "A view needs 80% of whatever width it is given. Which tool provides the width?",
    "options": ["GeometryReader", "ViewThatFits", "NavigationSplitView", "Dynamic Type"],
    "answer": 0,
    "explain": "`.frame(width: geo.size.width * 0.8)`"
  },
  {
    "q": "Which image code keeps the picture's proportions while fitting the space?",
    "options": ["`Image(\"photo\").resizable().scaledToFit()`", "`Image(\"photo\").frame(width: 300)`", "`Image(\"photo\").fixedSize()`", "`Image(systemName: \"photo\")`"],
    "answer": 0,
    "explain": "Slide 16."
  },
  {
    "q": "Where does a plain `Map()` center when it first appears?",
    "options": ["North America", "The user's location", "Apple Park", "Vancouver"],
    "answer": 0,
    "explain": "The default region."
  },
  {
    "q": "Which declaration lets the camera position change after the map appears?",
    "options": ["`@State private var position: MapCameraPosition = .automatic`", "`let position = MapCameraPosition.automatic`", "`@Binding var position: CLLocationCoordinate2D`", "`@Published var position: MKMapView`"],
    "answer": 0,
    "explain": "Passed as `Map(position: $position)`."
  },
  {
    "q": "Which code makes a camera move glide instead of jump?",
    "options": ["`withAnimation { position = .item(item) }`", "`position.animate()`", "`.mapStyle(.animated)`", "`Map(animated: true)`"],
    "answer": 0,
    "explain": "The MapAnimationView buttons."
  },
  {
    "q": "Which control shows a distance bar while the user zooms?",
    "options": ["MapScaleView", "MapCompass", "MapPitchToggle", "MapUserLocationButton"],
    "answer": 0,
    "explain": "All four go inside `.mapControls { }`."
  }
]
```

## Matching

```quiz
[
  {
    "type": "match",
    "q": "Match each term to its definition.",
    "pairs": [
      ["Size class", "compact or regular, for width and height"],
      ["Dynamic Type", "user-chosen text size that text styles follow"],
      ["ViewThatFits", "picks the first child layout that fits the space"],
      ["Marker", "the standard balloon at a coordinate"],
      ["MKCoordinateRegion", "a centre and span that set the visible area"]
    ],
    "explain": "Weeks 9 and 10."
  }
]
```
