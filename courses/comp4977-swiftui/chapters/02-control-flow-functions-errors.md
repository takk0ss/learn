---
title: "Control flow and functions: switch must be exhaustive, ranges are ... and ..<, labels are required, guard exits early"
minutes: 14
---

Week 1's Controlling Flow deck and week 2's protocols deck (whose second half is error handling, guard and defer). The midterm asked about `default`, `guard`, `defer`, string interpolation and a loop's output; these are the rules behind them.

## if needs braces, not parentheses

Slide 2: `if experience > 10 { ... } else { ... }`. Parentheses around the condition are allowed but not needed (*if you do not need them, then do not have them*). The braces are **required**, even for one statement (slide 3). Midterm question 37 turned on this.

## switch is exhaustive and never falls through

Slide 4's four rules:

1. A switch **must be exhaustive**: every possible value is covered, usually by a `default` case.
2. Each case must contain executable code; write `break` to do nothing.
3. There is **no automatic fall-through** to the next case.
4. No `break` is needed at the end of a case.

```swift
let someCharacter: Character = "z"
switch someCharacter {
case "a", "A": print("The first letter of the alphabet")
case "z", "Z": print("The last letter of the alphabet")
default:       print("Some other character")
}
```

A case can match a range: `case 13...19: print("teen")`, `case 20...: print("adult")`. A switch over an enum needs no `default` when every case is listed.

## Two range operators and stride

| Operator | Name | Values |
|---|---|---|
| `1...5` | closed range | 1, 2, 3, 4, 5 |
| `1..<5` | half-open range | 1, 2, 3, 4 |

Swift has no C-style `for (i = 0; i < 100; i++)`. It has `for day in daysOfWeek`, `for n in 0...10`, `while`, and `repeat { } while` (the body runs at least once). For a step other than 1, use `stride`: `through:` includes the end, `to:` stops before it.

```swift
for n in stride(from: 0, through: 256, by: 16) { }   // 0, 16, ..., 256
for n in stride(from: 100, to: 0, by: -10) { }       // 100, 90, ..., 10
```

## Functions: labels are part of the call

Slide 11: the syntax for methods and functions is the same, parameters are **constants** by default, and the call **must use the labels**:

```swift
func showMessage(firstName: String, lastName: String) -> String {
    return "\(firstName) \(lastName)"
}
showMessage(firstName: "James", lastName: "Bond")
```

`\( )` inside a string is **string interpolation**. The other label rules:

| Declaration | Call |
|---|---|
| `func f(_ name: String)` | `f("James")`: `_` removes the label |
| `func f(first firstName: String)` | `f(first: "James")`: `first` is the external name, `firstName` the internal one |
| `func f(profession: String? = nil)` | `f()` or `f(profession: "Artist")`: a default makes it optional to pass |
| `func f() -> Void` or no arrow | returns nothing |

`_ = showMessage(...)` discards a return value without a warning.

## guard exits early

Slide 21: `guard` is like `if` with the opposite trigger. *The if statement runs when a certain condition is met; the guard statement runs when a certain condition is not met.* Its `else` is **required** and must leave the scope (`return`, `continue`, `break` or `throw`). A `guard let` constant stays available after the guard, unlike an `if let` one:

```swift
func greet(_ name: String?) {
    guard let unwrapped = name else {
        print("You didn't provide a name!")
        return
    }
    print("Hello, \(unwrapped)!")
}
```

## defer runs on the way out

Slide 28: a `defer` block runs *just before transferring program control outside of the scope*, whichever way the scope ends. It is used for clean-up such as closing files.

```swift
func updateSomething() {
    defer { print("Did update image") }
    print("Will update image")
}   // prints "Will update image", then "Did update image"
```

## Errors: define, throw, handle

Swift has no built-in error class; it has an **Error protocol** with no requirements (slide 15). An enum adopts it, a function marked `throws` throws a case, and the caller handles it:

```swift
enum ServerError: Error { case noConnection, serverNotFound }

func checkStatus(errorCode: Int) throws -> String {
    if errorCode == 1 { throw ServerError.noConnection }
    return "OK"
}

do {
    let result = try checkStatus(errorCode: 1)
} catch ServerError.noConnection {
    print("No connection. Please try later")
} catch {
    print("The problem is: \(error)")   // error is implicit here
}

if let result = try? checkStatus(errorCode: 2) { print(result) }  // nil on error
```

Every call to a throwing function is marked `try`. `try?` turns a thrown error into `nil`.

```quiz
[
  {
    "q": "A switch on an Int covers 1...12 and 13...19. What must be added for it to compile?",
    "options": ["A `default` case", "A `break` at the end of each case", "A `fallthrough` keyword", "Nothing"],
    "answer": 0,
    "explain": "A switch must be exhaustive; Int has values outside both ranges."
  },
  {
    "q": "What does this loop print?",
    "code": "for n in stride(from: 0, to: 10, by: 3) {\n    print(n, terminator: \" \")\n}",
    "options": ["0 3 6 9", "0 3 6 9 10", "3 6 9", "0 3 6"],
    "answer": 0,
    "explain": "`to:` excludes 10, but 9 is below it, so it prints."
  },
  {
    "q": "How many times does `print` run?",
    "code": "for i in 1..<5 {\n    print(i)\n}",
    "options": ["4", "5", "6", "3"],
    "answer": 0,
    "explain": "The half-open range `1..<5` is 1, 2, 3, 4."
  },
  {
    "q": "Given `func area(of shape: String)`, how is it called?",
    "options": ["`area(of: \"square\")`", "`area(shape: \"square\")`", "`area(\"square\")`", "`area(of shape: \"square\")`"],
    "answer": 0,
    "explain": "`of` is the external label used by callers; `shape` is the name inside the function."
  },
  {
    "type": "match",
    "q": "Match each statement to what it does.",
    "pairs": [
      ["guard", "leaves the scope when its condition is false"],
      ["defer", "runs code just before the scope exits"],
      ["try?", "turns a thrown error into nil"],
      ["throws", "marks a function that can throw an error"],
      ["repeat { } while", "runs the body at least once"]
    ],
    "explain": "Weeks 1 and 2."
  },
  {
    "q": "What prints?",
    "code": "func test() {\n    defer { print(\"A\") }\n    print(\"B\")\n}\ntest()",
    "options": ["B then A", "A then B", "Only B", "Only A"],
    "answer": 0,
    "explain": "The deferred block runs when `test` returns."
  },
  {
    "q": "Which statement about `guard` is true?",
    "options": ["Its `else` is required and must exit the scope", "It runs its body when the condition is true", "Its unwrapped constant is gone after the statement", "It can only be used in loops"],
    "answer": 0,
    "explain": "Midterm questions 27 and 40 asked the same thing two ways."
  },
  {
    "type": "tf",
    "q": "In Swift, the braces around a one-line `if` body may be left out.",
    "answer": false,
    "explain": "Slide 3: `{ }` are required. Only the parentheses around the condition are optional."
  }
]
```
