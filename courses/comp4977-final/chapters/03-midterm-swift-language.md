---
title: "The Fall 2025 midterm: the 27 Swift language questions"
minutes: 13
---

These are the Fall 2025 midterm's questions, word for word, with the options in the paper's order and the posted answer key. Question numbers are the paper's. The instructor's style carries over to the final: short recall of an API name, a property wrapper or a line of output. Answer each one before opening its explanation. These cover the Swift language from weeks 1 and 2, part of the final's 22 Swift and SwiftUI questions.

## Constants, collections and tuples

```quiz
[
  {
    "q": "Question 31. To create constants in Swift, we use keyword:",
    "options": [
      "state",
      "const",
      "var",
      "let"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "`let` declares a constant; `var` a variable. Swift has no `const`."
  },
  {
    "q": "Question 59. To create mutable object _____ is used.",
    "options": [
      "let",
      "state",
      "const",
      "var"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "`var` declares a value that can change; `let` declares a constant."
  },
  {
    "q": "Question 5. Which of the following correctly declares an array of integers in Swift?",
    "options": [
      "let numbers = (1,2,3)",
      "let numbers = [1,2,3]",
      "let numbers = {1,2,3}",
      "let numbers = <1,2,3>",
      "let numbers = \"1,2,3\""
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "Array literals use square brackets: `let numbers = [1, 2, 3]` is inferred as `[Int]`. Parentheses make a tuple, and braces are not a literal in Swift."
  },
  {
    "q": "Question 8. How do you access a value in a Swift dictionary?",
    "options": [
      "dictionary.value(for: key)",
      "dictionary.get(key)",
      "dictionary->key",
      "dictionary.key",
      "dictionary[key]"
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "Subscript with the key: `dictionary[key]`. The result is optional (`nil` if the key is missing), so it is often unwrapped with `if let`."
  },
  {
    "q": "Question 13. What is a key characteristic of a Swift Set?",
    "options": [
      "It preserves insertion order",
      "It allows duplicate values",
      "It stores key-value pairs",
      "It contains unique values",
      "It is always sorted"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "A `Set` stores **unique** values with no defined order. Use it for membership tests; an array keeps order and allows duplicates."
  },
  {
    "q": "Question 1. Which of the following is a valid Swift tuple declaration?",
    "options": [
      "let user = [name: \"Alex\", age: 30]",
      "let user (\"Alex\", 30)",
      "let user = {name: \"Alex\", age: 30}",
      "let user <\"Alex\", 30>",
      "let user = name: \"Alex\", age: 30"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "Tuples use parentheses: `let user = (\"Alex\", 30)` or with labels `let user = (name: \"Alex\", age: 30)`. Option b is the only one in parentheses, which is why the key picks it, but as printed it is missing the `=` and would not compile. a is a dictionary literal with unquoted keys, c is JavaScript object syntax."
  },
  {
    "q": "Question 77. How is a tuple typically used in Swift?",
    "options": [
      "To group multiple values into a single compound value",
      "To define a reusable data model",
      "To create a class hierarchy",
      "To define a protocol",
      "To store user preferences"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "A tuple groups several values into one compound value, often to return two things from a function: `return (min, max)`."
  },
  {
    "q": "Question 52. Which character combination is used for string interpolation in Swift, assuming variable n?",
    "options": [
      "\"\\(n)\"",
      "\"/(n)\"",
      "\"${n}\"",
      "$\"{n}\"",
      "@\"{n}\""
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "String interpolation is a backslash and parentheses inside the string: `\"Count: \\(n)\"`."
  }
]
```

## Optionals hold a value or nil

```quiz
[
  {
    "q": "Question 24. What does an optional in Swift represent?",
    "options": [
      "A variable that must be initialized",
      "A value that can only be an integer",
      "A value that might be nil",
      "A constant that never changes",
      "A type of dictionary"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "An optional holds either a value or `nil`: `Int?`. You unwrap it with `if let`, `guard let`, `??` or `!`."
  },
  {
    "q": "Question 60. What is the purpose of 'optional' in Swift?",
    "options": [
      "To allow a variable to have multiple values.",
      "To allow a variable to have a default value.",
      "To allow a variable to be immutable.",
      "To allow a variable to be mutable.",
      "To allow a variable to have no value."
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "An optional allows a variable to have **no value** (`nil`), which the type system forces you to handle."
  },
  {
    "q": "Question 19. Which of the following Swift keyword is used to initialize a variable with no value?",
    "options": [
      "null",
      "NIL",
      "nil",
      "NULL",
      "void"
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "`nil` means no value, and only an optional can hold it: `var name: String? = nil`. Swift has no `null`, `NULL` or `NIL`."
  },
  {
    "q": "Question 12. What does `if var` allow you to do with an optional?",
    "options": [
      "Create a new optional",
      "Unwrap and mutate the value",
      "Convert it to a dictionary",
      "Bind it to a protocol",
      "Cast it to a string"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "`if var x = optional { ... }` unwraps like `if let` but gives a **mutable** copy, so the body can change `x`. The original optional is not changed."
  }
]
```

## Control flow: switch, guard, defer

Question 28 is the paper's only what-prints question.

```quiz
[
  {
    "q": "Question 10. A Swift switch statement must be exhaustive - all possibilities must be covered. The else condition is denoted with the _____ keyword.",
    "options": [
      "other",
      "otherwise",
      "else",
      "default"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "`default:` is the catch-all case, required when the listed cases do not cover every value (for example a `switch` on an `Int` or `String`)."
  },
  {
    "q": "Question 27. What is the difference between a 'guard' statement and an 'if' statement in Swift?",
    "options": [
      "if statements must have an else clause, while guard statements do not.",
      "guard statements must have an else clause, while if statements do not.",
      "guard statements are used for error handling, while if statements are not.",
      "if statements are used for error handling, while guard statements are not.",
      "There is no difference between them."
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "A `guard` must have an `else` that leaves the scope (`return`, `break`, `continue` or `throw`); an `if` needs no `else`."
  },
  {
    "q": "Question 40. What is the purpose of a 'guard' statement in Swift?",
    "options": [
      "To execute a block of code repeatedly until a condition is met.",
      "To iterate over a sequence.",
      "To define a blueprint of methods, properties, and other requirements.",
      "There is no purpose of a guard statement in Swift.",
      "To exit a function early if a condition is not met."
    ],
    "answer": 4,
    "shuffle": false,
    "explain": "`guard condition else { return }` exits early when the condition fails, so the rest of the function can rely on it (and on any values `guard let` unwrapped)."
  },
  {
    "q": "Question 28. What is the output from the following Swift code?",
    "options": [
      "246810",
      "468",
      "13579",
      "12345678910"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "Odd values fail the guard, which adds 1 and `continue`s; even values print and add 1. So 2, 4, 6, 8, 10 print (each `print` on its own line); option a writes them run together.",
    "code": "var i = 2\nwhile (i <= 10) {\n    guard i % 2 == 0 else {\n        i = i + 1\n        continue\n    }\n    print(i)\n    i = i + 1\n}"
  },
  {
    "q": "Question 43. What is the purpose of a 'defer' statement in Swift?",
    "options": [
      "To execute a block of code when a function returns, regardless of whether the function completed successfully or threw an error.",
      "To execute a block of code repeatedly until a condition is met.",
      "To iterate over a sequence.",
      "To define a blueprint of methods.",
      "There is no purpose of a 'defer' statement in Swift."
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "A `defer` block runs when the current scope exits, however it exits (return or thrown error); it is used for cleanup."
  },
  {
    "q": "Question 37. Which of the following is not optional in Swift code?",
    "options": [
      "In an if statement, each block of code can be surrounded by { and }",
      "Every statement can be terminated with ;",
      "In an if statement, the condition can be surrounded by '(' and ')'.",
      "You can have as many empty lines between statements as necessary."
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "The braces around an `if` block are **required** in Swift, so a is the statement that is not optional. Semicolons, parentheses around the condition and blank lines are all optional."
  }
]
```

## Structs are copied, classes are shared

```quiz
[
  {
    "q": "Question 15. Instances of structs are passed by _____:",
    "options": [
      "value",
      "reference",
      "inheritance",
      "extension"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "Structs (and enums) are value types: assigning or passing one copies it. Classes are reference types."
  },
  {
    "q": "Question 17. What happens when you assign a Swift struct to another variable?",
    "options": [
      "It shares the same memory reference",
      "It creates a copy",
      "It triggers a deep clone",
      "It creates a weak reference",
      "It becomes immutable"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "Assigning a struct copies it: changing the copy leaves the original alone. Two variables holding the same class instance share one object."
  },
  {
    "q": "Question 48. In Swift, the default initializer for structs is called",
    "options": [
      "memberwise initializer",
      "constructor",
      "struct producer",
      "member creator"
    ],
    "answer": 0,
    "shuffle": false,
    "explain": "Structs get a free **memberwise initializer** with one parameter per stored property (`Movie(title:year:)`); classes must write their own `init`."
  },
  {
    "q": "Question 42. The constructor of a Swift class uses the _____ keyword:",
    "options": [
      "construct",
      "constructor",
      "initializer",
      "init"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "A class's initializer is `init(...)`; Swift has no `constructor` keyword."
  },
  {
    "q": "Question 53. The Swift _____ operator returns a Boolean value indicating whether two references point to the same object instance.",
    "options": [
      ":::",
      "===",
      "::",
      "=="
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "`===` tests identity: two references to the same class instance. `==` tests equality (needs `Equatable`)."
  },
  {
    "q": "Question 29. How would you read this in Swift? `class Monkey: Animal, Speak`",
    "options": [
      "Monkey implements Animal and adopts Speak.",
      "Monkey inherits from Animal and implements Speak.",
      "Monkey inherits from Animal and adopts Speak.",
      "Monkey inherits from Animal and Speak."
    ],
    "answer": 2,
    "shuffle": false,
    "explain": "In `class Monkey: Animal, Speak` a class can have only one superclass and it must come first, so Monkey **inherits from** Animal and **adopts** the protocol Speak."
  },
  {
    "q": "Question 23. Use the _____ Swift protocol to provide a stable notion of identity to a class or value type.",
    "options": [
      "Reflection",
      "Association",
      "Repeatable",
      "Identifiable",
      "Recognizable"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "`Identifiable` requires an `id` property; `List` and `ForEach` use it to tell rows apart (`struct Place: Identifiable { let id = UUID() ... }`)."
  },
  {
    "q": "Question 78. What is the primary purpose of a protocol in Swift?",
    "options": [
      "To define a concrete implementation",
      "To store UI state",
      "To manage memory manually",
      "To define a blueprint of methods and properties",
      "To create a singleton object"
    ],
    "answer": 3,
    "shuffle": false,
    "explain": "A protocol is a blueprint of required methods and properties; types adopt it and supply the implementation."
  },
  {
    "q": "Question 80. What is a closure in Swift?",
    "options": [
      "A type of class used for animations",
      "A function without a name that can capture values",
      "A protocol for asynchronous tasks",
      "A struct used for layout",
      "A method that returns void"
    ],
    "answer": 1,
    "shuffle": false,
    "explain": "A closure is an unnamed function that can capture values from the scope around it: `{ (a: Int) -> Int in a * 2 }`."
  }
]
```
