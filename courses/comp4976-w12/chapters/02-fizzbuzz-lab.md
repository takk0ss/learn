---
title: "The TDD lab: FizzBuzz in a class library, tested with xUnit, failing first and then passing"
minutes: 12
---

The lab (TDD_xunit_SCRIPT) builds a `FizzBuzz` class test-first. The rules are from slide 10:

- a number **divisible by 3** gives **Fizz**;
- divisible by **5** gives **Buzz**;
- divisible by **both** gives **FizzBuzz**;
- any other number gives itself.

| Input | Expected |
|---|---|
| 2 | `"2"` |
| 3 | `"Fizz"` |
| 4 | `"4"` |
| 5 | `"Buzz"` |
| 15 | `"FizzBuzz"` |
| -19 | exception: number cannot be negative |
| 1001 | exception: number cannot exceed 1000 |

## Two projects in one solution: a class library and an xUnit project

```bash
dotnet new sln
dotnet new classlib -n FizzBuzzLibrary
dotnet sln add ./FizzBuzzLibrary/FizzBuzzLibrary.csproj
dotnet new xunit -n FizzBuzzTests
dotnet sln add ./FizzBuzzTests/FizzBuzzTests.csproj
dotnet add ./FizzBuzzTests/FizzBuzzTests.csproj reference ./FizzBuzzLibrary/FizzBuzzLibrary.csproj
```

- `dotnet new xunit` makes the test project.
- `dotnet add ... reference ...` lets the tests see the `FizzBuzz` class.
- Rename `Class1.cs` to `FizzBuzz.cs` and `UnitTest1.cs` to `FizzBuzzTests.cs`.

## Red: a method built to fail, and the tests

The script starts `GetResult` as a stub that always returns `""`. In its words, the method *is destined to fail*.

```csharp
public string GetResult(int nmbr) {
    string result = "";
    return result;
}
```

The tests, each a `[Fact]` with one assert, named `Given<input>Result<output>`:

```csharp
[Fact]
public void Given2Result2() {
   FizzBuzz fb = new FizzBuzz();
   Assert.Equal("2", fb.GetResult(2));
}
[Fact]
public void Given3Result() {
   FizzBuzz fb = new FizzBuzz();
   Assert.Equal("Fizz", fb.GetResult(3));
}
[Fact]
public void Given15ResultFizzBuzz() {
   FizzBuzz fb = new FizzBuzz();
   Assert.Equal("FizzBuzz", fb.GetResult(15));
}
```

There are also tests for 4 and 5. Then:

```bash
dotnet test
```

Every test fails, each with an `Assert.Equal() Failure` line showing `Expected` and `Actual`.

## Green: fill in GetResult

```csharp
public string GetResult(int nmbr) {
    string result = "";
    for (int ndx = 1; ndx < nmbr + 1; ndx++) {
        if (ndx % 3 == 0 && ndx % 5 == 0) result = "FizzBuzz";
        else if (ndx % 5 == 0)            result = "Buzz";
        else if (ndx % 3 == 0)            result = "Fizz";
        else                               result = ndx.ToString();
    }
    return result;
}
```

The loop overwrites `result` every pass, so only the last number counts. The answer is right, but the loop is wasted work: it is the obvious target for the **refactor** step. Check **both** (`% 3` and `% 5`) first; otherwise 15 would stop at "Fizz".

`dotnet test` now reports the tests passing.

The script also shows a version using **C# pattern matching**:

```csharp
switch (o) {
   case int n when n % 5 == 0 && n % 3 == 0: return "FizzBuzz";
   case int n when n % 5 == 0:               return "Buzz";
   case int n when n % 3 == 0:               return "Fizz";
   case int n:                               return n.ToString();
   default: throw new ArgumentException("Invalid input type");
}
```

## A new red: limits that should throw

```csharp
[Fact]
public void GivenMoreThan1000ThrowException() {
   FizzBuzz fb = new FizzBuzz();
   Action act = () => fb.GetResult(1001);
   Assert.Throws<Exception>(act);
}
```

It fails until the top of `GetResult` gets:

```csharp
if (nmbr > 1000)
    throw new Exception("Number must be less than or equal to 1000");
```

The table's -19 row needs the same pair:

- a test, `Assert.Throws<Exception>(() => fb.GetResult(-19))`;
- a guard, `if (nmbr < 0) throw new Exception(...)`.

## The library is reused by a web app, and tests run in CI

The script calls the same class from an MVC action:

- `ViewBag.Result = fb.GetResult(id);`
- the view shows it with `<h1>@ViewBag.Result</h1>`.

The GitHub workflow (`Github Workflow`) puts a test step between build and publish:

```yaml
- name: Build with dotnet
  run: dotnet build --configuration Release
- name: Test
  run: dotnet test --no-restore --verbosity normal
- name: dotnet publish
  run: dotnet publish -c Release -o ${{env.DOTNET_ROOT}}/myapp
```

A failing test stops the job, so broken code is never deployed. The script's last part asks Copilot, `@workspace /tests create unit tests using MSTest`, to write tests for a Web API. **MSTest** uses `[TestMethod]` and `Assert.AreEqual(expected, actual)`; xUnit uses `[Fact]` and `Assert.Equal`.

```quiz
[
  { "q": "Which command creates the test project in the lab?", "options": ["dotnet new xunit -n FizzBuzzTests", "dotnet new classlib -n FizzBuzzTests", "dotnet test new FizzBuzzTests", "dotnet add xunit FizzBuzzTests"], "answer": 0, "explain": "Then `dotnet sln add` and `dotnet add ... reference ...`." },
  { "q": "Why does the test project need `dotnet add ... reference ./FizzBuzzLibrary/...`?", "options": ["So the tests can use the FizzBuzz class", "So the library can run the tests", "To install xUnit", "To publish to Azure"], "answer": 0, "explain": "A project reference exposes the library's types." },
  { "q": "Before the fix, `GetResult` returns `\"\"`. What does `dotnet test` report for `Given3Result`?", "options": ["Fail: Expected Fizz, Actual empty", "Pass", "Skipped", "A compile error"], "answer": 0, "explain": "This is the red step." },
  { "q": "Why must GetResult check `% 3 == 0 && % 5 == 0` before the single checks?", "options": ["Otherwise 15 would return Fizz", "Otherwise 3 would return Buzz", "The compiler requires it", "To avoid an exception"], "answer": 0, "explain": "The first matching branch wins." },
  { "q": "`GetResult(1001)` should throw. Which test checks that?", "options": ["Assert.Throws<Exception>(() => fb.GetResult(1001))", "Assert.Equal(\"1001\", fb.GetResult(1001))", "Assert.Null(fb.GetResult(1001))", "Assert.True(fb.GetResult(1001))"], "answer": 0, "explain": "Pass a lambda so xUnit can catch the throw." },
  { "q": "In the workflow, where does `dotnet test` run?", "options": ["After build and before publish", "After deploy", "Before checkout", "Only on pull requests"], "answer": 0, "explain": "A failing test stops the job before publishing." },
  { "type": "match", "q": "Match each framework item to its counterpart.", "pairs": [["xUnit test method", "[Fact]"], ["MSTest test method", "[TestMethod]"], ["xUnit equality", "Assert.Equal"], ["MSTest equality", "Assert.AreEqual"]], "explain": "The lab's last part uses MSTest through Copilot." },
  { "q": "Which line from the table is still untested after the lab's steps?", "options": ["-19 throws an exception", "3 gives Fizz", "15 gives FizzBuzz", "1001 throws an exception"], "answer": 0, "explain": "Add a test and a `nmbr < 0` guard." }
]
```
