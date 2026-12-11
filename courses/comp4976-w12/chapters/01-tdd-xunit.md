---
title: "TDD writes a failing unit test first, then just enough code to pass it, then cleans up: red, green, refactor"
minutes: 15
---

TDD has **5 of the final's 70 questions**. The deck is short (13 slides), so expect its lists word for word: the cycle, Uncle Bob's three laws, the assert table and the attributes.

## A unit test checks one method in isolation; TDD writes it first

Slide 2:

- **Unit testing**: *test a single unit – a class or (better) a method*; *test in isolation*.
- **TDD (Test Driven Development)**: *uses unit testing to drive the design*; **test first**.

The reading ("You Still Don't Know How to Do Unit Testing") says what does **not** count. A test that writes to a database or reads a file is not a unit test, because it depends on the machine's setup. Neither is a load test that sends thousands of requests, or one that pipes input into a console app and checks the output. Those are useful tests, just not unit tests.

## The cycle is red, green, refactor, repeat

![Red → Green → Refactor → back to Red (W12 TDD_xunit, slide 4)](courses/comp4976-w12/figures/tdd-red-green-refactor.png)

Slide 3:

- **Red**: *create a failed test*.
- **Green**: *write enough code to pass the test*.
- **Refactor**: *clean up the code in a way that does not cause the test to fail*.
- **Repeat**.

Example: you are writing a FizzBuzz method.

- **Red.** Write `Assert.Equal("Fizz", fb.GetResult(3))` and run it. It fails because `GetResult` returns `""`.
- **Green.** Add `if (n % 3 == 0) return "Fizz";` and the test passes.
- **Refactor.** Rename variables, run the tests again and see them stay green.

## Robert C. Martin's three laws

Slide 5 (repeated on the summary, slide 13):

1. **No production code** until you've written a **failing test**.
2. Write **no more in your unit test than enough to make it fail**.
3. Write **no more production code than enough to make it pass**.

Slide 6 gives the reason for each step of a first test:

- Test **one feature only**.
- Run the test and **see it fail**: *only when you see it fail can you have confidence when you see it pass*.
- Fix **only enough to make it pass**: *any extra code becomes untested code*.
- Run it and see it succeed, then **refactor and retest**.

## One logical assert per test

Slide 7: *assert what you expect to be true*; *only a single "logical" assert per test*. The reading explains why. If one test checks 20 things, the runner shows one failure and you cannot see which of the 20 broke. It also lays out a test in three parts:

- **Arrange**: create the objects the test needs (`var calc = new Calculator();`).
- **Act**: call the method and keep the result (`var r = calc.Add(4, 3);`).
- **Assert**: check the hypothesis (`Assert.Equal(7, r);`).

Each test does its own setup. The runner may run tests in any order, so no test may rely on another having run.

## The xUnit Assert methods (slide 8)

| Group | Slide 8's examples, with its verdicts |
|---|---|
| Simple equality | `Equal(1,2)` fail; `NotEqual(1,2)` pass |
| Ranges (`int v = 67`) | `InRange(v, 21, 100)` pass; `NotInRange(v, 21, 100)` fail |
| Reference equality | `Same(objA, objB)` fail; `NotSame(objA, objB)` pass |
| IEnumerable emptiness | `Empty(new List<string>())` pass; `NotEmpty(names)` pass |
| Boolean | `True(true)` pass; `False(true)` fail |
| Nulls | `Null(null)` pass; `NotNull("hello")` marked fail |
| Contains item | `Contains("May", months)` pass; `DoesNotContain("pen", months)` marked fail |
| Specific type | `IsType<string>("hello")` pass; `IsNotType<int>("hello")` pass |
| Exception | `Assert.Throws<FormatException>(() => int.Parse("a string"))` |

Two of the slide's verdicts are backwards for real xUnit: `NotNull("hello")` **passes** ("hello" is not null), and `DoesNotContain("pen", months)` passes unless the month list contains "pen". On the exam, read each assert literally.

`Equal` takes **expected first, actual second**. `Throws<T>` passes only if the code throws **exactly** `T`; `ThrowsAny<T>` also accepts subclasses.

## The xUnit attributes (slide 9)

| Attribute | Meaning |
|---|---|
| `[Fact]` | a test method with no parameters |
| `[Fact(Skip="This test sucks")]` | skip this test |
| `[Fact(Timeout=50)]` | maximum run time in ms |
| `[Theory]` + `[InlineData(9, true)]` | inline data-driven: run once per `InlineData` row |
| `[Theory]` + `[PropertyData(...)]` | property data-driven |
| `[ExcelData(...)]`, `[SqlServer(...)]` | Excel and SQL data-driven |

```csharp
[Theory]
[InlineData(3, "Fizz")]
[InlineData(5, "Buzz")]
[InlineData(15, "FizzBuzz")]
public void GetResult_ReturnsWord(int n, string expected)
    => Assert.Equal(expected, new FizzBuzz().GetResult(n));
```

One `[Theory]` with three rows counts as **three** test cases in the runner.

## Refactoring rules (slides 11 and 12)

**Names matter:**

- Renaming is cheap; use meaningful, pronounceable names and don't be afraid of long ones.
- **Classes = nouns**, **methods = verbs**, **collections are plural**.
- Avoid encoding: **no Hungarian notation**, and *interfaces do not need to begin with I*.

**Functions:**

- Small, *smaller than that*; **do one thing** and do it well.
- **Avoid switch statements**; use derived types where possible.
- Parameters: **zero is ideal**, **one or two are workable**, **three or more are too much cognitive load**.

```quiz
[
  { "q": "What does the Red step of TDD produce?", "options": ["A failing test", "Code that passes the test", "Cleaner code that still passes", "A deployed build"], "answer": 0, "explain": "Slide 3: Red, create a failed test." },
  { "type": "reorder", "q": "Put one TDD cycle in order.", "lines": ["Write a test that fails", "Write just enough code to pass it", "Clean up the code without breaking the test", "Repeat with the next test"], "explain": "Slides 3 and 4." },
  { "q": "Which is one of Robert C. Martin's three laws?", "options": ["No production code until you've written a failing test", "Write all tests after the code is finished", "Every test must call the database", "Each test must contain at least three asserts"], "answer": 0, "explain": "Slide 5." },
  { "q": "Why must you see a new test fail before making it pass?", "options": ["Only then can you trust it when it passes", "xUnit refuses to run passing tests", "It makes the build faster", "Failing tests are skipped next time"], "answer": 0, "explain": "Slide 6." },
  { "q": "Slide 6 says fix only enough to make the test pass. Why?", "options": ["Any extra code becomes untested code", "Extra code will not compile", "xUnit times out", "Refactoring is forbidden"], "answer": 0, "explain": "Slide 6." },
  { "q": "How many logical asserts should a unit test have?", "options": ["One", "At least two", "One per method in the class", "None; the runner checks for exceptions"], "answer": 0, "explain": "Slide 7." },
  { "type": "tf", "q": "A test that inserts a row into SQL Server and reads it back is a unit test.", "answer": false, "explain": "It depends on an external system; the reading calls that something other than a unit test." },
  { "type": "match", "q": "Match each xUnit attribute to its use.", "pairs": [["[Fact]", "a test method without parameters"], ["[Fact(Skip=\"...\")]", "skip the test"], ["[Fact(Timeout=50)]", "maximum run time in ms"], ["[Theory] with [InlineData]", "run once per data row"]], "explain": "Slide 9." },
  { "q": "`int v = 67;` Which assertion passes?", "options": ["Assert.InRange(v, 21, 100)", "Assert.NotInRange(v, 21, 100)", "Assert.Equal(1, 2)", "Assert.False(true)"], "answer": 0, "explain": "Slide 8." },
  { "q": "Which assertion checks that `int.Parse(\"a string\")` throws?", "options": ["Assert.Throws<FormatException>(() => int.Parse(input))", "Assert.Null(int.Parse(input))", "Assert.IsType<FormatException>(input)", "Assert.Equal(FormatException, int.Parse(input))"], "answer": 0, "explain": "Slide 8: pass a lambda so xUnit can catch the exception." },
  { "q": "By slide 12, how many parameters is too much cognitive load?", "options": ["Three or more", "One", "Two", "Zero"], "answer": 0, "explain": "Zero is ideal, one or two workable." },
  { "q": "Which naming rule is on slide 11?", "options": ["Classes are nouns and methods are verbs", "Interfaces must begin with I", "Use Hungarian notation for types", "Keep names under eight characters"], "answer": 0, "explain": "Also: collections plural, no Hungarian notation, interfaces need no I." }
]
```
