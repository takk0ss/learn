---
title: "Unit tests are fast and isolated: an XCTestCase method calls the code and checks it with XCTAssertEqual, and a mock service stands in for the real API"
minutes: 14
---

Week 11's Testing deck (17 slides) and the Weather project. The final gives testing 6 questions; this lesson covers unit tests and mocks, the next one UI tests.

## Tests catch the bugs before users do

The deck's weather-app example lists what goes wrong without tests: the API returns invalid data, the temperature conversion is wrong, a favourite city is not saved. More generally: crashes, incorrect calculations, API failures, **regression bugs** (something that worked breaks after a change) and broken navigation flows.

![The test pyramid: many Unit tests at the base, fewer Integration tests in the middle, few End to end tests at the top (Testing deck, slide 4)](courses/comp4977-newer-apis/figures/test-pyramid.png)

| Level | What it tests | Speed and number |
|---|---|---|
| Unit | one function or class alone | fast, isolated, most numerous |
| Integration | components working together | in between |
| UI (end to end) | the app driven like a user | slowest but most realistic |

## XCTest is the framework; a test target holds the tests

A new project gets test targets when **Testing System** is set to "XCTest for Unit and UI Tests". An existing project adds one with File → New → Target → Unit Testing Bundle.

![The new-project dialog with Testing System set to XCTest for Unit and UI Tests (Testing deck, slide 5)](courses/comp4977-newer-apis/figures/testing-system.png)

The Weather project then has three folders: `Weather` (the app), `WeatherTests` (unit tests) and `WeatherUITests` (UI tests).

## A test is a method whose name starts with test

```swift
class TemperatureConverter {
    func celsiusToFahrenheit(_ celsius: Double) -> Double {
        (celsius * 9/5) + 32
    }
}
```

```swift
import XCTest
@testable import Weather

final class ClimateTests: XCTestCase {
    func testCelsiusToFahrenheit() {
        let converter = TemperatureConverter()
        let result = converter.celsiusToFahrenheit(0)
        XCTAssertEqual(result, 32)
    }
}
```

The parts the exam asks about:

- `import XCTest` brings in the framework; `@testable import Weather` lets the test see the app's `internal` types.
- The class subclasses **`XCTestCase`**.
- Each method whose name begins with `test` is one test. It follows arrange, act, assert: make the converter, call it with 0, check the answer is 32.
- **Cmd + U** (Product → Test) runs every test. A green diamond beside a test means it passed.

The assertions used in the deck:

| Assertion | Passes when |
|---|---|
| `XCTAssertEqual(a, b)` | `a == b` |
| `XCTAssertTrue(x)` | `x` is true |
| `XCTAssertFalse(x)` | `x` is false |

The generated test file also has `setUpWithError()` (runs before **each** test) and `tearDownWithError()` (runs after each test), and a performance test that wraps code in `self.measure { }`.

## The ViewModel is the easiest and most important thing to unit test

In MVVM the business logic lives in the ViewModel, away from the view, so a test can call it directly:

```swift
func testIncrement() {
    let vm = CounterVM()
    vm.increment()
    XCTAssertEqual(vm.count, 1)
}
```

Validation rules get one test for each outcome. With `LoginVM.isValidEmail` returning `email.contains("@")`, `XCTAssertTrue(vm.isValidEmail("user@test.com"))` and `XCTAssertFalse(vm.isValidEmail("invalid"))` both pass.

## Never test against a real API

A test that calls `URLSession.shared.dataTask(...)` becomes slow, unreliable and dependent on internet connectivity. The fix is a protocol with a real and a mock implementation:

```swift
protocol WeatherService {
    func getTemperature() async throws -> Int
}

class MockWeatherService: WeatherService {
    var value = 20
    func getTemperature() async throws -> Int {
        value
    }
}
```

The ViewModel stores a `WeatherService`, **the protocol, not a concrete class**, and receives it in `init(service:)`. That is dependency injection: the app passes `APIWeatherService()`, the test passes the mock.

```swift
@MainActor
func testLoadTemperature() async throws {
    let mock = MockWeatherService()
    mock.value = 25
    let vm = WeatherVM(service: mock)
    try await vm.loadData()
    XCTAssertEqual(vm.temperature, 25)
}
```

The test is `async throws` because `loadData()` is, and `@MainActor` because `WeatherVM` is marked `@MainActor`. It sets the mock to 25 and checks that 25 arrived, with no network at all.

```quiz
[
  {
    "q": "Which kind of test is fastest, most isolated and most numerous?",
    "options": ["Unit tests", "Integration tests", "UI tests", "End-to-end tests"],
    "answer": 0,
    "explain": "The base of the pyramid. UI tests are slowest but most realistic."
  },
  {
    "q": "What class does a unit test class subclass?",
    "options": ["`XCTestCase`", "`XCUIApplication`", "`TestSuite`", "`XCTest.Runner`"],
    "answer": 0,
    "explain": "`final class ClimateTests: XCTestCase`."
  },
  {
    "q": "What does `@testable import Weather` do?",
    "options": ["Lets the tests use the app module's internal types", "Runs the Weather app in the simulator", "Marks Weather as a test target", "Imports the XCTest framework"],
    "answer": 0,
    "explain": "Without it the test could only see `public` declarations."
  },
  {
    "q": "Which shortcut runs the tests?",
    "options": ["Cmd + U", "Cmd + R", "Cmd + B", "Shift + Cmd + L"],
    "answer": 0,
    "explain": "Cmd + R runs the app, Cmd + B builds, Shift + Cmd + L opens the Library."
  },
  {
    "q": "Why does WeatherVM store a `WeatherService` protocol instead of `APIWeatherService`?",
    "options": ["So a test can inject MockWeatherService", "Protocols run faster than classes", "Classes cannot be async", "SwiftUI requires protocols in ViewModels"],
    "answer": 0,
    "explain": "Tests against the real API are slow, unreliable and need the internet."
  },
  {
    "type": "tf",
    "q": "`setUpWithError()` runs once before all the tests in the class.",
    "answer": false,
    "explain": "It runs before each test method; `tearDownWithError()` runs after each one."
  }
]
```
