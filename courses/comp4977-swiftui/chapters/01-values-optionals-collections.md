---
title: "Swift values: let is a constant, var a variable, ? marks a value that may be nil, and arrays, dictionaries and sets hold the rest"
minutes: 14
---

The final gives Swift and SwiftUI 22 of its 70 questions, and the Fall 2025 midterm spent 27 questions on the language alone. This lesson is week 1's Swift Fundamentals deck: declarations, types, optionals and the three collections.

## let for constants, var for variables

Slide 13: `var` declares a variable that will change (**mutable**); `let` declares one that will not (**immutable**). Both are type safe. Slide 20's advice is to avoid `var` when you can: Xcode warns when a `var` is never changed, because *the Swift compiler does optimizations for constants that it does not do for variables.* A `let` is initialized once; assigning to it again is a compile error.

```swift
let pi = 3.14159       // constant
var score = 0          // variable
score += 10            // fine
pi = 3.0               // error: cannot assign to value: 'pi' is a 'let' constant
```

Statements need no `;`, a program needs no `main()`, and names use lower camel case (`firstName`, `dateOfBirth`).

## Swift infers the type, and never converts it for you

Slide 14: the type comes from the initial value.

```swift
var playerName = "Alice"   // String
var average = 21           // Int
var temperature = 72.6     // Double
var activeMember = true    // Bool
```

With no initial value you write a **type annotation**, read as "of type": `var companyName: String`. Swift does not give unset variables a default value (slide 31); reading one before assigning it is an error.

There is **no implicit conversion** (slide 26). `let c = 9 / 2` is an `Int` (4) because both operands are `Int`; to get 4.5 write `9.0 / 2.0`. Converting is a call on the target type: `Double(a)`, `Int(myFloat)`, `String(myDouble)`. Some conversions lose information (`Int(3.5)` is 3), some make no sense (`Double(true)` does not compile), and some can fail: `Int("I am 10 years old")` returns `nil`, so its type is `Int?`.

`type(of: c)` reports a value's type. Swift has no `++` or `--` (slide 23); write `i += 1`.

## Optionals: a value that might be nil

Slide 32: an optional is a type-safe way to say *there might be no value at all*, such as a middle name or a second street line. Add `?` to the type. `nil` means *devoid of a value* and can only be stored in an optional.

```swift
var middleName: String?     // starts as nil
var lastName: String        // cannot hold nil
```

An optional must be **unwrapped** before use; `optionalInt += 10` does not compile. Three ways:

| Way | Code | If nil |
|---|---|---|
| Force unwrap | `optionalInt!` | runtime crash |
| Optional binding | `if let n = optionalInt { ... } else { ... }` | runs the else branch |
| Default value | `optionalInt ?? 0` | uses 0 |

`if var` is optional binding that gives a mutable copy: `if var n = optionalInt { n += 10 }`. Midterm question 12 asked exactly that ("unwrap and mutate the value").

## Arrays are ordered, dictionaries are keyed, sets are unique

| Collection | Literal | Type | Order | Duplicates |
|---|---|---|---|---|
| Array | `["Mon", "Tue"]` | `[String]` | kept | allowed |
| Dictionary | `["CHN": "China"]` | `[String: String]` | none | keys unique |
| Set | `["bob", "sam"]` with `Set<String>` | `Set<String>` | none | none |

Arrays are type safe: `[33, 55, "bad"]` does not compile. A trailing comma is allowed. An empty array needs its type: `var names: [String] = []`. The methods from slide 42: `append`, `+= [...]`, `insert(_:at:)`, `remove(at:)`, `reverse()`, `sort()`, `contains`, `count`, `isEmpty`. A 2-D array is `[[String]]`, read with `skillTree[0][2]`.

A dictionary lookup returns an optional, because the key may be missing:

```swift
if let result = countryCodes["CHN"] { print(result) } else { print("No match found") }
countryCodes["GRC"] = "Greece"   // add or change
countryCodes["EGY"] = nil        // remove
for (code, country) in countryCodes { print(code, country) }
```

The `(code, country)` pair in the loop is a **tuple**. `updateValue(_:forKey:)` and `removeValue(forKey:)` return the old value.

A set ignores a second `insert` of the same value. Slide 50's operations on `managers` and `employees`: `intersection` (in both), `union` (in either), `symmetricDifference` (in one but not both), `subtracting` (in the first only).

## Tuples group values without a type

Week 2: a tuple is *a comma-separated list of types, enclosed in parentheses*. Read elements by position or by name, or split them into constants:

```swift
func myCountry() -> (country: String, capital: String, govSystem: String) {
    return ("Canada", "Ottawa", "Parliamentary")
}
let result = myCountry()
print(result.0, result.govSystem)        // Canada Parliamentary
let (cntry, cap, gov) = myCountry()
```

Returning several values from one function is the main use.

The midterm's 27 language questions, with their key, are in [the Final module's Swift language lesson](#/comp4977-final/midterm-swift-language).

```quiz
[
  {
    "q": "Which line declares a constant?",
    "options": ["`let maxSpeed = 120`", "`var maxSpeed = 120`", "`const maxSpeed = 120`", "`final maxSpeed = 120`"],
    "answer": 0,
    "explain": "`let` is immutable, `var` mutable. Swift has no `const` keyword."
  },
  {
    "q": "What is the type of `c`?",
    "code": "let a = 9\nlet b = 2\nlet c = a / b",
    "options": ["Int, with value 4", "Double, with value 4.5", "Float, with value 4.5", "It does not compile"],
    "answer": 0,
    "explain": "Both operands are `Int`, so the division is integer division. Slide 25's fix: `9.0` and `2.0`."
  },
  {
    "q": "What does `Int(\"I am 10 years old\")` return?",
    "options": ["`nil`", "10", "0", "It crashes the app"],
    "answer": 0,
    "explain": "String-to-Int conversion can fail, so the result is `Int?`, here `nil`."
  },
  {
    "q": "Which way of unwrapping crashes at run time if the optional is nil?",
    "options": ["`value!`", "`if let v = value { }`", "`value ?? 0`", "`guard let v = value else { return }`"],
    "answer": 0,
    "explain": "Forced unwrapping with `!` on nil is a runtime error; the other three handle nil."
  },
  {
    "type": "match",
    "q": "Match each set operation to what it returns for `managers` and `employees`.",
    "pairs": [
      ["intersection", "names in both sets"],
      ["union", "names in either set"],
      ["symmetricDifference", "names in exactly one set"],
      ["subtracting", "managers who are not employees"]
    ],
    "explain": "Slide 50."
  },
  {
    "q": "What is the type of `countryCodes[\"CHN\"]` when `countryCodes` is `[String: String]`?",
    "options": ["`String?`", "`String`", "`[String]`", "`(String, String)`"],
    "answer": 0,
    "explain": "The key might not exist, so a dictionary lookup returns an optional."
  },
  {
    "q": "How do you remove the key \"EGY\" from a dictionary?",
    "options": ["`countryCodes[\"EGY\"] = nil`", "`countryCodes.delete(\"EGY\")`", "`countryCodes[\"EGY\"] = \"\"`", "`countryCodes -= \"EGY\"`"],
    "answer": 0,
    "explain": "Assigning nil removes the entry; `removeValue(forKey:)` does the same and returns the old value."
  },
  {
    "q": "What prints?",
    "code": "func myCountry() -> (country: String, capital: String) {\n    return (\"Canada\", \"Ottawa\")\n}\nlet r = myCountry()\nprint(r.1)",
    "options": ["Ottawa", "Canada", "(Canada, Ottawa)", "capital"],
    "answer": 0,
    "explain": "Tuple elements are numbered from 0, so `.1` is the second, the capital."
  },
  {
    "type": "tf",
    "q": "Swift gives an unassigned `var count: Int` a default value of 0.",
    "answer": false,
    "explain": "Slide 31: variables and constants are not automatically initialized; using one before assigning it is a compile error."
  }
]
```
