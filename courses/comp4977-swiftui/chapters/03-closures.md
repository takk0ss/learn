---
title: "A closure is a block of code you pass; sorting by year shrinks from a named function to one line with shorthand arguments"
minutes: 12
---

Week 2's Closures deck and its tutorial. Midterm question 80 asked what a closure is; SwiftUI uses them everywhere: a `Button`'s action, `List` rows, the completion handlers of a network call and of Firebase.

## A function you call, a closure you pass

Slide 2: *Closures let us take lines of code and group it together to use elsewhere in our program.* A function has a name and is called; a closure is usually unnamed and is handed to something else that runs it later.

![Function vs closure: a function is a block of code you intend to call; a closure is a block of code you intend to pass (Week 2 Closures deck, slide 5)](courses/comp4977-swiftui/figures/function-vs-closure.png)

Slide 7 lists their names in other languages: **blocks, lambdas, function literals, anonymous functions**. Slide 3's use cases: sorting and filtering collections, animation, fetching data, callbacks and completion handlers, and working with UI controls.

## A closure has a function type

Slide 8 writes the type as `(parameter types) -> return type`:

| Type | Read as |
|---|---|
| `(String) -> Bool` | takes a String and returns a Bool |
| `(Int) -> String` | takes an Int and returns a String |
| `(Double, Double) -> [String]` | takes two Doubles and returns an array of Strings |

`String.forEach` takes a closure of type `(Character) throws -> Void` (slide 9). An array's `sorted(by:)` takes `(Element, Element) -> Bool`: given two elements, are they already in the right order?

## Seven steps from a named function to `$0`

The tutorial sorts five `Movie` structs by year. It starts with a named function and passes it **without parentheses**, because it passes the function rather than calling it:

```swift
func compareTwoMovies(firstMovie: Movie, secondMovie: Movie) -> Bool {
    if firstMovie.year <= secondMovie.year { return true } else { return false }
}
let yearSortedMovies = movies.sorted(by: compareTwoMovies)
```

Then it cuts the code down one step at a time:

1. Remove `func compareTwoMovies`; the closure needs no name.
2. Move the parameters and return type inside the braces.
3. Put the keyword **`in`** between that signature and the body.
4. Write the closure inline as the `by:` argument.
5. Delete the signature and use the shorthand arguments **`$0`** and **`$1`** for the first and second parameters.
6. Move the closure after the call's closing parenthesis (a **trailing closure**), then drop the now-empty `(by: )`.
7. Replace the if/else with one expression and drop `return`.

The full closure after step 4, and the result after step 7:

```swift
let yearSortedMovies = movies.sorted(by: {
    (firstMovie: Movie, secondMovie: Movie) -> Bool
    in
    return firstMovie.year <= secondMovie.year
})

let yearSortedMovies = movies.sorted { $0.year <= $1.year }
```

A one-expression closure returns that expression without `return`. The same form sorts by title with `movies.sorted { $0.title.uppercased() <= $1.title.uppercased() }`; converting the case first sorts "jaws" and "Jaws" together.

## filter keeps the elements the closure accepts

```swift
let moviesBefore2000 = movies.filter { $0.year < 2000 }
```

`filter` takes `(Element) -> Bool` and returns a new array; `forEach` runs a closure on each element; `map` turns each element into a new value (week 2's String extension uses `self.map { $0 == oldChar ? newChar : $0 }`). `sort()` sorts in place, `sorted()` returns a new array.

## Where closures appear later in the course

- `Button("Mark Complete") { theTask.isComplete = true }`: the action is a trailing closure.
- `List(toons, id: \.id) { toon in Text(toon.firstName) }`: `toon in` names the closure's parameter.
- `dataTask(with: url) { data, response, error in ... }`: a completion handler, run when the download ends.
- `func decodeAPI(completion: @escaping ([Toon]) -> ())`: `@escaping` marks a closure that is kept and run after the function returns.
- `Auth.auth().createUser(...) { [weak self] result, error in ... }`: `[weak self]` stops the closure from keeping its view model alive.

```quiz
[
  {
    "q": "What is a closure in Swift?",
    "options": ["A self-contained block of code that can be passed around and run later", "A class that cannot be subclassed", "The last line of a function", "A struct with no properties"],
    "answer": 0,
    "explain": "Slide 2; also called blocks, lambdas, function literals or anonymous functions."
  },
  {
    "q": "Which keyword separates a closure's parameters and return type from its body?",
    "options": ["`in`", "`->`", "`return`", "`do`"],
    "answer": 0,
    "explain": "`{ (a: Movie, b: Movie) -> Bool in ... }`"
  },
  {
    "q": "In `movies.sorted { $0.year <= $1.year }`, what is `$1`?",
    "options": ["The closure's second parameter", "The second movie in the array", "The year 1", "The return value"],
    "answer": 0,
    "explain": "`$0` and `$1` are shorthand names for the first and second arguments the sort passes in."
  },
  {
    "q": "Why is `compareTwoMovies` written without `()` in `movies.sorted(by: compareTwoMovies)`?",
    "options": ["The function itself is passed, not called", "It has no parameters", "Swift forbids parentheses in arguments", "It is a trailing closure"],
    "answer": 0,
    "explain": "With `()` it would be called once, right there, which is not what `sorted` wants."
  },
  {
    "type": "match",
    "q": "Match each function type to its meaning.",
    "pairs": [
      ["`(String) -> Bool`", "takes a String, returns a Bool"],
      ["`(Int) -> String`", "takes an Int, returns a String"],
      ["`(Double, Double) -> [String]`", "takes two Doubles, returns a String array"],
      ["`() -> Void`", "takes nothing, returns nothing"]
    ],
    "explain": "Slide 8."
  },
  {
    "type": "reorder",
    "q": "Order the tutorial's reductions from the named function to the shortest form.",
    "lines": ["Remove the function's name", "Move the parameters and return type inside the braces and add in", "Pass the closure inline as the by: argument", "Replace the parameters with $0 and $1", "Make it a trailing closure and drop (by: )", "Replace the if/else with one expression and drop return"],
    "explain": "The result is `movies.sorted { $0.year <= $1.year }`."
  },
  {
    "q": "What does `movies.filter { $0.year < 2000 }` return?",
    "options": ["A new array of the movies made before 2000", "The first movie made before 2000", "A Bool", "The array sorted by year"],
    "answer": 0,
    "explain": "filter keeps every element for which the closure returns true."
  }
]
```
