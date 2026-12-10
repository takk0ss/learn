---
title: "Structs are copied, classes are shared: value types, reference types, inheritance and protocols"
minutes: 15
---

Week 2's decks on enumerations, structs, classes and protocols, and the week 3 slides that explain why SwiftUI prefers structs. The midterm asked eight questions here (15, 17, 29, 42, 48, 53, 78, and 23 on `Identifiable`).

## Enums: a fixed set of cases

```swift
enum MediaType { case book, video, audio, game }
var itemType: MediaType = .book       // the type is known, so .book is enough
```

A switch over an enum is exhaustive when every case is listed. An enum can have **raw values** (`enum DayOfWeek: String { case mon = "Monday" }`, read with `day.rawValue`) or **associated values** stored with each case (`case celcius(Int)`, written `.celcius(0)`).

## Structs and classes differ in five ways

Week 2's comparison slide:

| | struct | class |
|---|---|---|
| Initializer | free **memberwise initializer** | none: you write `init` |
| Inheritance | no | single inheritance |
| Kind of type | **value** type: copied on assignment and when passed to a function | **reference** type: the reference is shared |
| Declared with `let` | it and every property inside are constant | the reference is constant; its `var` properties can still change |
| Apple's preference | encouraged | used less |

`String`, `Int`, `Double` and `Bool` are all structs (week 2, slide 7).

```swift
class Message { var text = "This is some text" }
var msg1 = Message()
var msg2 = msg1              // same object
msg2.text += " with more stuff"
print(msg1.text)             // "This is some text with more stuff"
print(msg1 === msg2)         // true: === asks "the same instance?"
```

Change `class` to `struct` and `msg1.text` stays unchanged, because `msg2` got a copy. **`===`** is the identity operator, for classes only; `==` compares values.

![Class reference types: firstTask and secondTask both point at the one "Check all windows" object (Building single view apps, Part 2, slide 11)](courses/comp4977-swiftui/figures/class-reference.png)

![Struct value types: secondTask = firstTask makes a second, separate copy. Structs are less complex than classes (Part 2, slide 12)](courses/comp4977-swiftui/figures/struct-value.png)

Week 3's slides give the reason SwiftUI is built on structs: values are **immutable**, meaning *alterations cannot be made directly to existing values in-place*. You change a value by replacing it with a new one, like replacing one photo with another, and **view modifiers are functions** that take a view and return a new one.

## Classes: init, inheritance, override, final

```swift
class Person {
    var fn: String
    var ln: String
    init() { fn = ""; ln = "" }
    convenience init(gender: Character) { self.init(); self.gender = gender }
    var gender: Character?
    func getDetails() -> String { "\(fn) \(ln)" }
}
class Employee: Person {               // Employee inherits from Person
    var dept: String
    override init() { dept = "Human Resources"; super.init() }
}
```

The constructor keyword is **`init`**. A subclass replaces an inherited method or initializer with `override` and reaches the parent's with `super`. **`final`** on a method stops subclasses overriding it; on a class it stops the class being inherited. A Swift class *does not automatically inherit from anything*.

## Computed properties and extensions

A **stored** property holds a value; a **computed** property works it out each time it is read, and must be a `var`:

```swift
struct Rectangle {
    var length: Int
    var width: Int
    var area: Int { length * width }
}
```

An **extension** adds methods or computed properties to an existing type, even one you did not write, without inheritance: `extension String { func removeSpaces() -> String { ... } }`.

## Protocols: a blueprint a type adopts

Swift is called a *protocol-oriented* language. Slide 4: a protocol *defines a blueprint of methods, properties, and other requirements*; classes, structs and enums **adopt** it and **conform** by implementing the requirements. Protocols are like interfaces in other languages.

```swift
protocol Animal { func say() -> String }
struct Dog: Animal {                 // adopting
    func say() -> String { "woof" }  // conforming
}
class MyClass: SomeSuperClass, SomeProtocol { }
```

The last line reads *MyClass inherits from SomeSuperClass and adopts SomeProtocol*: one superclass, listed first, then any number of protocols. Midterm question 29 used the same pattern with `Monkey: Animal, Speak`.

The protocols the course uses:

| Protocol | Gives a type |
|---|---|
| `CustomStringConvertible` | a `description`, used by `print` (Java's `toString()`) |
| `Error` | the right to be thrown; no requirements |
| `Identifiable` | a stable identity through an `id` property, so `List` can tell rows apart |
| `Codable` | conversion to and from JSON (Encodable + Decodable) |
| `Hashable` | a hash, so it can be a dictionary key, a set member, or `id: \.self` |
| `View` | a `body` that describes some UI |
| `ObservableObject` | change notifications SwiftUI can watch (classes only) |

```quiz
[
  {
    "q": "What happens when you assign a struct instance to another variable?",
    "options": ["The value is copied", "Both variables share one instance", "It does not compile", "The original is set to nil"],
    "answer": 0,
    "explain": "Structs are value types; classes are reference types."
  },
  {
    "q": "What prints?",
    "code": "class Counter { var n = 0 }\nlet a = Counter()\nlet b = a\nb.n = 5\nprint(a.n)",
    "options": ["5", "0", "nil", "It does not compile, because a and b are let"],
    "answer": 0,
    "explain": "`a` and `b` are references to the same object, and `let` only fixes the reference, so `b.n = 5` is allowed and `a.n` is 5."
  },
  {
    "q": "Which operator checks whether two variables refer to the same class instance?",
    "options": ["`===`", "`==`", "`=`", "`~=`"],
    "answer": 0,
    "explain": "The identity operator (midterm question 53)."
  },
  {
    "type": "match",
    "q": "Match each keyword to its use.",
    "pairs": [
      ["init", "a class's initializer"],
      ["override", "replaces an inherited method"],
      ["super", "refers to the parent class"],
      ["final", "prevents overriding or inheriting"],
      ["extension", "adds methods to an existing type"]
    ],
    "explain": "Week 2's classes and inheritance."
  },
  {
    "q": "How do you read `struct Dog: Animal, Identifiable`?",
    "options": ["Dog adopts the Animal and Identifiable protocols", "Dog inherits from Animal and Identifiable", "Dog is a subclass of Animal", "Dog extends Identifiable"],
    "answer": 0,
    "explain": "Structs cannot inherit, so everything after the colon is a protocol."
  },
  {
    "q": "What do you get for free with a struct but not with a class?",
    "options": ["A memberwise initializer", "Inheritance", "Reference semantics", "The === operator"],
    "answer": 0,
    "explain": "Midterm question 48 named it."
  },
  {
    "q": "Which protocol gives a type the `description` that `print` uses?",
    "options": ["CustomStringConvertible", "Codable", "Identifiable", "Hashable"],
    "answer": 0,
    "explain": "Week 2 protocols deck, slides 9 and 10."
  },
  {
    "q": "Which enum case declaration has an associated value?",
    "options": ["`case celcius(Int)`", "`case mon = \"Monday\"`", "`case book, video`", "`case default`"],
    "answer": 0,
    "explain": "`= \"Monday\"` is a raw value; `(Int)` stores a value with each instance of the case."
  }
]
```
