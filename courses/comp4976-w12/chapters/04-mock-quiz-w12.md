---
title: "Mock quiz, week 12: 5 TDD questions, 3 localization questions and an xUnit coding question"
minutes: 18
---

The final gives **TDD 5** and **Localization 3** of its 70 questions. No midterm practice question covers week 12.

## TDD: 5

```quiz
[
  { "q": "Which describes Green in red-green-refactor?", "options": ["Write enough code to pass the test", "Write a failing test", "Clean up the code without failing a test", "Deploy the build"], "answer": 0, "explain": "Slide 3." },
  { "q": "A test is `[Fact(Skip=\"flaky\")]`. What happens when the suite runs?", "options": ["It is reported as skipped", "It runs and fails", "It runs once per data row", "It runs with a 50 ms limit"], "answer": 0, "explain": "Slide 9." },
  { "q": "Which assertion passes?", "options": ["Assert.Empty(new List<string>())", "Assert.Equal(1, 2)", "Assert.False(true)", "Assert.NotInRange(67, 21, 100)"], "answer": 0, "explain": "Slide 8." },
  { "q": "A `[Theory]` has four `[InlineData]` rows. How many test cases does the runner report?", "options": ["4", "1", "0 until data is loaded", "8"], "answer": 0, "explain": "One per row." },
  { "q": "Which is a slide 12 refactoring rule?", "options": ["Functions should do one thing", "Prefer switch statements to derived types", "Three or more parameters are ideal", "Keep functions long so they are self-contained"], "answer": 0, "explain": "Small, do one thing, avoid switch, few parameters." }
]
```

## Localization: 3

```quiz
[
  { "q": "Localization is:", "options": ["Adapting a globalized app to a particular culture/locale", "Designing an app to support many cultures", "Storing data in local storage", "Running the app on localhost"], "answer": 0, "explain": "Slide 2." },
  { "q": "Which URL selects French through the query string provider?", "options": ["/?culture=fr-FR", "/fr-FR/", "/?lang=french", "/#fr"], "answer": 0, "explain": "Slide 9." },
  { "q": "Which two abstractions give access to localized resources?", "options": ["IStringLocalizer and IStringLocalizer<T>", "IResourceReader and IResourceWriter", "ICultureInfo and ICulture<T>", "ILogger and ILogger<T>"], "answer": 0, "explain": "Slide 4." }
]
```

## Coding question: xUnit tests for a method, written first

```quiz
[
  { "type": "free", "q": "`Grader` has `string Letter(int score)`. It returns \"A\" for 80-100, \"B\" for 65-79, \"F\" below 65, and throws ArgumentOutOfRangeException outside 0-100. Write an xUnit test class: one [Theory] covering 95, 70 and 40, and one [Fact] for 101 throwing. Then write the Letter method that makes them pass.", "model": "See the listing below.", "points": ["`[Theory]` with three `[InlineData(score, letter)]` rows", "test method takes `(int score, string expected)`", "`Assert.Equal(expected, new Grader().Letter(score))` with expected first", "`[Fact]` using `Assert.Throws<ArgumentOutOfRangeException>(() => ...Letter(101))`", "Letter guards `score < 0 || score > 100` first and throws", "then checks >= 80, >= 65, else F"], "rows": 12, "explain": "Red first, then green, as in the FizzBuzz lab." }
]
```

### Model answer

```csharp
using Xunit;

public class GraderTests {
    [Theory]
    [InlineData(95, "A")]
    [InlineData(70, "B")]
    [InlineData(40, "F")]
    public void Letter_ReturnsGrade(int score, string expected) {
        var grader = new Grader();                         // arrange
        var letter = grader.Letter(score);                 // act
        Assert.Equal(expected, letter);                    // assert
    }

    [Fact]
    public void Letter_Above100_Throws() {
        var grader = new Grader();
        Assert.Throws<ArgumentOutOfRangeException>(() => grader.Letter(101));
    }
}

public class Grader {
    public string Letter(int score) {
        if (score < 0 || score > 100)
            throw new ArgumentOutOfRangeException(nameof(score));
        if (score >= 80) return "A";
        if (score >= 65) return "B";
        return "F";
    }
}
```
