---
title: "UI tests launch the app with XCUIApplication, find controls by accessibilityIdentifier, tap and type, then assert what is on screen"
minutes: 12
---

The Testing deck's slides 15 to 17 and the UI-Testing script, which tests a small task list in the Weather project.

## A UI test checks the app from the user's side

"Unlike unit tests, which test individual functions and classes, UI tests launch the application, interact with controls, and verify what appears on the screen." The framework is **XCUITest** (still `import XCTest`). Its goals in the deck are navigation, form entry, button taps and screen flow. A typical test: the user enters an email address, taps Login, and the dashboard appears. That checks the whole workflow rather than one function.

![The project's three folders: Weather, WeatherTests and WeatherUITests, the home for UI tests (UI-Testing script)](courses/comp4977-newer-apis/figures/ui-test-targets.png)

## The app labels its controls with accessibilityIdentifier

A test cannot see variable names, so the view gives each control a stable identifier:

```swift
TextField("Task", text: $task)
    .textFieldStyle(.roundedBorder)
    .padding()
    .accessibilityIdentifier("taskField")

Button("Add Task") {
    guard !task.isEmpty else {
        return
    }
    tasks.append(task)
    task = ""
}
.accessibilityIdentifier("addButton")

List(tasks, id: \.self) { item in
    Text(item)
}
.accessibilityIdentifier("taskList")
```

The whole view sits in a `NavigationStack` with `.navigationTitle("Tasks")`. The identifier is invisible to the user and does not change when the button's label is translated, which is why tests use it instead of the visible text.

![The Tasks app under test: a Task field and an Add Task button (UI-Testing script)](courses/comp4977-newer-apis/figures/tasks-app.png)

## The first test only checks that the app launched

```swift
import XCTest

final class TasksUITests: XCTestCase {
    func testAppLaunches() {
        let app = XCUIApplication()
        app.launch()
        XCTAssertTrue(app.navigationBars["Tasks"].exists)
    }
}
```

`XCUIApplication()` is a proxy for the app; `launch()` starts it in the simulator. `app.navigationBars["Tasks"]` looks up the navigation bar titled Tasks, and `.exists` is true if it is on screen. Tests run with Cmd + U or Product → Test, and Xcode launches the simulator for them.

## Five steps: find, tap, type, tap, verify

```swift
func testAddTask() {
    let app = XCUIApplication()
    app.launch()
    let field = app.textFields["taskField"]
    field.tap()
    field.typeText("Buy Milk")
    app.buttons["addButton"].tap()
    XCTAssertTrue(app.staticTexts["Buy Milk"].exists)
}
```

| Step | Code |
|---|---|
| 1. Find the textbox | `app.textFields["taskField"]` |
| 2. Place the cursor in it | `field.tap()` |
| 3. Type text | `field.typeText("Buy Milk")` |
| 4. Tap the button | `app.buttons["addButton"].tap()` |
| 5. Verify the result | `XCTAssertTrue(app.staticTexts["Buy Milk"].exists)` |

The query matches the control type: `textFields` for a TextField, `buttons` for a Button, `staticTexts` for a Text, `navigationBars` for the bar. A `Text` in a list row is a static text, so the new task is found by its label. Typing needs the `tap()` first, since text only goes to the field with focus.

`testMultipleTasks` repeats steps 2 to 4 with "Task 1" and "Task 2", then asserts both static texts exist. Each test calls `launch()` again, so every test starts from a fresh app and its own empty list.

## What the generated UI test file adds

Xcode's template `WeatherUITests.swift` (the script deletes it and writes `TasksUITests.swift`) shows three more things:

- `continueAfterFailure = false` in `setUpWithError()`: in UI tests it is usually best to stop at the first failure, because the later steps depend on the earlier screens.
- `@MainActor` on the test methods, since they drive the UI.
- `testLaunchPerformance` measures launch time with `measure(metrics: [XCTApplicationLaunchMetric()]) { XCUIApplication().launch() }`.

The script's overview also lists the **UI Test Recorder**: put the cursor inside a test method, press the record button, use the app, and Xcode writes the matching `tap()` and `typeText()` lines.

## Code coverage shows which lines the tests ran

One of the deck's outcomes is measuring code coverage. Turn it on in the scheme (Edit Scheme → Test → Options → Code Coverage), run the tests, and the Report navigator shows the percentage of each file the tests executed. Low coverage points to untested code; high coverage does not prove the assertions are good.

```quiz
[
  {
    "q": "Which framework do the deck's UI tests use?",
    "options": ["XCUITest", "SwiftUITest", "TestFlight", "Instruments"],
    "answer": 0,
    "explain": "UI tests are written with XCUITest, imported through `import XCTest`."
  },
  {
    "q": "Which modifier lets a UI test find a control reliably?",
    "options": ["`.accessibilityIdentifier(\"addButton\")`", "`.tag(\"addButton\")`", "`.id(\"addButton\")`", "`.testID(\"addButton\")`"],
    "answer": 0,
    "explain": "The test then looks it up with `app.buttons[\"addButton\"]`."
  },
  {
    "q": "Which line checks that a Text showing Buy Milk is on screen?",
    "options": ["`XCTAssertTrue(app.staticTexts[\"Buy Milk\"].exists)`", "`XCTAssertTrue(app.textFields[\"Buy Milk\"].exists)`", "`XCTAssertEqual(app.text, \"Buy Milk\")`", "`XCTAssertTrue(app.labels[\"Buy Milk\"].visible)`"],
    "answer": 0,
    "explain": "A SwiftUI Text is a static text element."
  },
  {
    "q": "Why does the test call `field.tap()` before `field.typeText(...)`?",
    "options": ["Typing goes to the focused field, and the tap gives it focus", "tap() clears the field", "typeText fails unless the app was launched twice", "tap() saves the text"],
    "answer": 0,
    "explain": "Step 2 in the script: place the cursor in the textbox."
  },
  {
    "type": "reorder",
    "q": "Put the lines of testAddTask in order.",
    "lines": ["let app = XCUIApplication()", "app.launch()", "let field = app.textFields[\"taskField\"]", "field.tap()", "field.typeText(\"Buy Milk\")", "app.buttons[\"addButton\"].tap()", "XCTAssertTrue(app.staticTexts[\"Buy Milk\"].exists)"],
    "explain": "Launch, find, focus, type, tap, verify."
  }
]
```
