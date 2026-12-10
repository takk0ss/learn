---
title: "Swift Charts draws a pie with SectorMark and a donut with innerRadius; localization adds a language and a String Catalog whose keys Text looks up"
minutes: 13
---

The pie and donut section of week 11's "SwiftUI Widgets" script, and the localization script (week 7). Charts has 3 questions on the final and Localization 2.

## A Chart holds marks, one per data point

Swift Charts is a framework: the script starts with `import Charts`. The data is any `Identifiable` collection:

```swift
struct ColoredRevenueStream: Identifiable {
    var id = UUID()
    var name: String
    var value: Double
    var color: Color

    static var MockData: [ColoredRevenueStream] = [
        .init(name: "Courses", value: 17855, color: .teal),
        .init(name: "Sponsors", value: 4000, color: .pink),
        .init(name: "Consulting", value: 2500, color: .indigo),
        .init(name: "Adsense", value: 806, color: .purple),
    ]
}
```

(The script leaves out `id`; `Identifiable` needs one, so it is added here.)

Inside `Chart { }` a `ForEach` makes one **mark** per item. A pie slice is a `SectorMark`, and its size comes from `angle`:

```swift
Chart {
    ForEach(ColoredRevenueStream.MockData) { stream in
        SectorMark(angle: .value("Stream", stream.value), angularInset: 2)
            .foregroundStyle(by: .value("Name", stream.name))
    }
}
// .chartLegend(.hidden)
```

- `.value("Stream", stream.value)` pairs a label with the number. Each slice's angle is its share of the total: Courses is 17855 of 26161, about 68% of the circle.
- `angularInset: 2` leaves a 2-point gap between slices.
- `.foregroundStyle(by: .value("Name", stream.name))` colours each slice by its name and **builds a legend** from those names. `.chartLegend(.hidden)` removes it.

Other chart types use other marks in the same pattern: `BarMark(x:y:)`, `LineMark`, `PointMark`, `AreaMark`.

## outerRadius, cornerRadius and annotation style a pie

```swift
SectorMark(angle: .value("Stream", stream.value),
           outerRadius: stream.name == "Sponsors" ? 180 : 120,
           angularInset: 1.0)
    .foregroundStyle(stream.color)
    .cornerRadius(6)
    .annotation(position: .overlay) {
        Text("$\(Int(stream.value))")
            .bold()
            .foregroundStyle(.white)
    }
```

A bigger `outerRadius` pulls the Sponsors slice out past the others. `.foregroundStyle(stream.color)` uses each item's own colour (no automatic legend), `.cornerRadius(6)` rounds the slice corners, and `.annotation(position: .overlay)` writes the dollar amount on top of each slice. The chart sits in `.frame(width: 300, height: 300)`.

![A pie chart: Courses 17,855 in teal and the Sponsors slice pulled out, with dollar labels on the slices (Widgets script)](courses/comp4977-newer-apis/figures/pie-chart.png)

## innerRadius turns the pie into a donut

Add `innerRadius: .ratio(0.618)` to `SectorMark`. The hole's radius is 61.8% of the outer radius, so a 120-point slice keeps a ring 120 − 74 = 46 points thick.

![The donut version with a legend of Courses, Sponsors, Consulting and Adsense (Widgets script)](courses/comp4977-newer-apis/figures/donut-chart.png)

## Localization: add the language, then a String Catalog

The script localizes HelloWorld into French in four steps.

**Step 1: add the language.** Select the project, Info tab, Localizations, click +, choose French (fr). English is already the development language.

**Step 2: add a String Catalog.** New File, type "str" in the filter, choose **String Catalog**, keep the default name `Localizable.xcstrings`. "Strings File (Legacy)" and "Stringsdict File (Legacy)" are the older formats.

![The file template picker with String Catalog selected beside the two legacy formats (localization script)](courses/comp4977-newer-apis/figures/string-catalog-template.png)

**Step 3: localize it.** In the inspector, click Localize, then tick English and French. The navigator shows Localizable (English) and Localizable (French).

**Step 4: add a key with a value for each language.**

![The String Catalog: key hello, English Hello World, French Bonjour le monde (localization script)](courses/comp4977-newer-apis/figures/string-catalog.png)

In the legacy `.strings` format the same entries are `"hello" = "Hello World";` and `"hello" = "Bonjour le monde";`.

## Text uses its string as a key

Change `Text("Hello, world!")` to `Text("hello")`. A string literal passed to `Text` is a `LocalizedStringKey`, so SwiftUI looks up "hello" in the catalog for the device's language. The canvas shows Hello World. To test French, run the app, open Settings → General → Language & Region, add Français and make it the primary language: the app now shows Bonjour le monde.

![The app in French: Bonjour le monde (localization script)](courses/comp4977-newer-apis/figures/bonjour.png)

A key with no entry for the current language falls back to the development language, and a key with no entry at all is shown as typed. A `String` variable passed to `Text` is not looked up; `String(localized: "hello")` localizes a string in code.

```quiz
[
  {
    "q": "Which mark draws one slice of a pie chart?",
    "options": ["`SectorMark`", "`BarMark`", "`PieMark`", "`ArcMark`"],
    "answer": 0,
    "explain": "Its angle comes from `.value(\"Stream\", stream.value)`."
  },
  {
    "q": "Which parameter turns a pie into a donut?",
    "options": ["`innerRadius: .ratio(0.618)`", "`outerRadius: 120`", "`angularInset: 2`", "`.cornerRadius(6)`"],
    "answer": 0,
    "explain": "It cuts a hole 61.8% of the outer radius."
  },
  {
    "q": "Which modifier both colours the slices and creates a legend?",
    "options": ["`.foregroundStyle(by: .value(\"Name\", stream.name))`", "`.foregroundStyle(stream.color)`", "`.chartLegend(.visible)`", "`.tint(.teal)`"],
    "answer": 0,
    "explain": "`foregroundStyle(by:)` groups by a value; `.chartLegend(.hidden)` turns the legend off."
  },
  {
    "q": "What file does the localization script create for the translations?",
    "options": ["`Localizable.xcstrings`, a String Catalog", "`Info.plist`", "`GoogleService-Info.plist`", "`Localizable.swift`"],
    "answer": 0,
    "explain": "The .strings and .stringsdict files are listed as Legacy."
  },
  {
    "q": "After adding the key hello to the catalog, what does the view change to?",
    "options": ["`Text(\"hello\")`", "`Text(localized: hello)`", "`Text(Localizable.hello)`", "`Text(key: \"hello\")`"],
    "answer": 0,
    "explain": "A string literal in Text is a LocalizedStringKey."
  },
  {
    "type": "tf",
    "q": "To see the French text in the simulator you change the language in Settings → General → Language & Region.",
    "answer": true,
    "explain": "Add Français and make it the primary language."
  }
]
```
