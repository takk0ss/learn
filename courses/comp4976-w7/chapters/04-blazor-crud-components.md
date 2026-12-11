---
title: "Blazor CRUD pages: @page and @inject HttpClient, OnInitializedAsync loads, EditForm with @bind-Value submits, NavigationManager redirects"
minutes: 16
---

Most Blazor questions show a line from these pages and ask what it does. The pages are the lab's `Students.razor` (list), `AddUser.razor` (create) and `UpdateDelete.razor` (edit and delete).

## The list page: route, injected HttpClient, load on initialize

```razor
@page "/students"
@inject HttpClient httpClient

<h1>Students</h1>
@if (students == null) {
  <p><em>Loading...</em></p>
} else {
  <table class='table table-hover'>
    @foreach (var item in students) {
      <tr><td>@item.StudentId</td><td>@item.FirstName</td>
          <td>@item.LastName</td><td>@item.School</td></tr>
    }
  </table>
}

@code {
  Student[] students;
  protected override async Task OnInitializedAsync() {
    await load();
  }
  protected async Task load() {
    students = await httpClient.GetFromJsonAsync<Student[]>($"{Constants.BASE_URL}api/students");
  }
}
```

| Piece | Meaning |
|---|---|
| `@page "/students"` | the route; this directive makes the component a page |
| `@inject HttpClient httpClient` | dependency injection of the class that makes HTTP requests |
| `OnInitializedAsync()` | overridden lifecycle method, *called when the page gets loaded*: Blazor's page-load method |
| `GetFromJsonAsync<Student[]>(url)` | GET, then deserialize the JSON into a `Student[]` |
| `@if (students == null)` | shows *Loading...* until the data arrives |

`@using SchoolLibrary` goes in **`_Imports.razor`** so every component sees `Student`. The API's URL lives in one place, `Constants.BASE_URL` (for example `"http://localhost:5079/"`), because several pages use it.

## A NavLink in NavMenu.razor adds the menu item

```razor
<li class="nav-item px-3">
  <NavLink class="nav-link" href="students">
    <span class="oi oi-list-rich" aria-hidden="true"></span> Students
  </NavLink>
</li>
```

The left menu is **`Shared/NavMenu.razor`**. `<NavLink>` renders a clickable anchor and highlights itself when its `href` is the current page.

## Create: EditForm, validation, InputText with @bind-Value

```razor
@page "/add"
@inject HttpClient httpClient
@inject NavigationManager NavManager

<EditForm Model="@student" OnValidSubmit="@HandleAdd">
  <DataAnnotationsValidator />
  <ValidationSummary />
  <InputText placeholder="First Name" @bind-Value="@student.FirstName" />
  <InputText placeholder="Last Name"  @bind-Value="@student.LastName" />
  <InputText placeholder="School"     @bind-Value="@student.School" />
  <button type="submit">Submit</button>
</EditForm>

@code {
  private Student student = new Student();
  private async void HandleAdd() {
    await httpClient.PostAsJsonAsync($"{Constants.BASE_URL}api/students", student);
    NavManager.NavigateTo("/students");     // back to the list
  }
}
```

- `<InputText>` must sit inside **`<EditForm>`**, whose `Model` is the object being edited.
- **`@bind-Value`** is two-way binding: typing *Ann* in the box sets `student.FirstName` to `"Ann"`, and changing the property updates the box.
- `<DataAnnotationsValidator />` applies the model's `[Required]` attributes. `<ValidationSummary />` lists the errors. `OnValidSubmit` runs only when every rule passes, so submitting with *School* empty shows "The School field is required." and nothing is posted.
- `PostAsJsonAsync` serializes `student` to JSON and POSTs it. `NavigationManager.NavigateTo` redirects.

## Update and delete: route parameters, PUT and DELETE

Each table row links to the shared edit/delete page, passing the id and a mode in the URL:

```razor
<td><a class="btn btn-success btn-sm" href="/updel/@item.StudentId/edit">edit</a></td>
<td><a class="btn btn-danger btn-sm"  href="/updel/@item.StudentId/del">del</a></td>
```

```razor
@page "/updel/{id}/{mode}"
@inject HttpClient httpClient
@inject NavigationManager NavManager
@* an EditForm with HandleUpdate when Mode == "edit", HandleDelete when Mode == "del" *@
@code {
  [Parameter] public string? Id { get; set; }
  [Parameter] public string? Mode { get; set; }
  Student? student;

  protected override async Task OnInitializedAsync() {
    student = await httpClient.GetFromJsonAsync<Student>($"{Constants.BASE_URL}api/students/{Id}");
  }
  private async void HandleUpdate() {
    await httpClient.PutAsJsonAsync($"{Constants.BASE_URL}api/students/{student!.StudentId}", student);
    NavManager.NavigateTo("/students");
  }
  protected async void HandleDelete() {
    await httpClient.DeleteAsync($"{Constants.BASE_URL}api/students/{student!.StudentId}");
    NavManager.NavigateTo("/students");
  }
}
```

`{id}` and `{mode}` in the route fill the **`[Parameter]`** properties `Id` and `Mode` (matched without regard to case). So `/updel/42/del` loads student 42 and shows the delete form. The route-parameters demo does the same with an age: `@page "/page2/{age}"`, `[Parameter] public string Age`, and `int.Parse(Age) + 5` shows "In 5 years, you will be 25" for 20.

| CRUD | HttpClient call | HTTP |
|---|---|---|
| read all / one | `GetFromJsonAsync<T>(url)` | GET |
| create | `PostAsJsonAsync(url, obj)` | POST |
| update | `PutAsJsonAsync(url, obj)` | PUT |
| delete | `DeleteAsync(url)` | DELETE |

## QuickGrid replaces the table with sortable columns

The "Using QuickGrid in our Blazor WASM app" notes:

1. Add the package **`Microsoft.AspNetCore.Components.QuickGrid`** and `@using Microsoft.AspNetCore.Components.QuickGrid` in `_Imports.razor`.
2. QuickGrid takes an **`IQueryable`**, so declare `IQueryable<Student>? students;` and convert the array in `load()`: `students = studentArray?.AsQueryable();`.
3. Replace the whole table:

```razor
<QuickGrid Items="@(students)">
  <PropertyColumn Property="@(p => p.StudentId)" Sortable="true" />
  <PropertyColumn Property="@(p => p.FirstName)" Sortable="true" />
  <PropertyColumn Property="@(p => p.LastName)" Sortable="true" />
</QuickGrid>
```

`Sortable="true"` makes a header click sort that column. The QuickGrid documentation (linked from the notes) adds more. Paging uses `Pagination="@pages"` on the grid, `<Paginator State="@pages" />` and `PaginationState pages = new PaginationState { ItemsPerPage = 10 };`: 57 students become 6 pages. `ResizableColumns="true"` lets users drag column widths. Week 10's Blazor Server lesson uses paging and template columns.

```quiz
[
  { "q": "Which directive sets the URL of a Blazor page?", "options": ["`@page`", "`@route`", "`@code`", "`@endpoint`"], "answer": 0, "explain": "`@page \"/students\"`." },
  { "q": "Which method is Blazor's equivalent of a page-load method?", "options": ["`OnInitializedAsync()`", "`OnLoadAsync()`", "`OnInitAsync()`", "`InitAsync()`"], "answer": 0, "explain": "Overridden in `@code`; it calls `load()`." },
  { "q": "Which class is injected to call the Web API?", "options": ["`HttpClient`", "`Http`", "`Fetch`", "`NavigationManager`"], "answer": 0, "explain": "`@inject HttpClient httpClient`." },
  { "q": "`<InputText>` must be placed inside which tag?", "options": ["`<EditForm>`", "`<Form>`", "`<InputForm>`", "`<BlazorForm>`"], "answer": 0, "explain": "EditForm supplies the model and validation context." },
  { "q": "Which attribute binds an `<InputText>` to a model property both ways?", "options": ["`@bind-Value`", "`@value`", "`@onbind`", "`@binding`"], "answer": 0, "explain": "`@bind-Value=\"@student.FirstName\"`." },
  { "q": "Which tag renders a clickable menu link that highlights the current page?", "options": ["`<NavLink>`", "`<Link>`", "`<Anchor>`", "`<Nav>`"], "answer": 0, "explain": "Used in NavMenu.razor." },
  { "q": "Which file holds a Blazor app's left navigation menu by default?", "options": ["`NavMenu.razor`", "`Menu.razor`", "`Navigation.razor`", "`Nav.razor`"], "answer": 0, "explain": "In the Shared (or Layout) folder." },
  { "q": "After `PostAsJsonAsync`, which line sends the user back to the list?", "options": ["`NavManager.NavigateTo(\"/students\");`", "`Response.Redirect(\"/students\");`", "`return RedirectToPage(\"/students\");`", "`window.location = \"/students\";`"], "answer": 0, "explain": "NavigationManager is injected with `@inject NavigationManager NavManager`." },
  { "q": "Which component applies the model's `[Required]` attributes inside an EditForm?", "options": ["`<DataAnnotationsValidator />`", "`<ValidationSummary />`", "`<RequiredValidator />`", "`<InputText required />`"], "answer": 0, "explain": "ValidationSummary only lists the messages." },
  { "q": "With `@page \"/updel/{id}/{mode}\"`, how does the component receive `id`?", "options": ["A `[Parameter] public string? Id { get; set; }` property", "From `Request.Query[\"id\"]`", "As an argument to OnInitializedAsync", "From `@inject Route`"], "answer": 0, "explain": "Route values fill `[Parameter]` properties." },
  { "q": "Which HttpClient call does the delete form use?", "options": ["`DeleteAsync(url)`", "`PutAsJsonAsync(url, student)`", "`PostAsJsonAsync(url, null)`", "`GetFromJsonAsync<Student>(url)`"], "answer": 0, "explain": "PUT updates, DELETE deletes." },
  { "q": "What type must QuickGrid's `Items` be?", "options": ["`IQueryable<T>`", "`T[]`", "`List<T>`", "`string`"], "answer": 0, "explain": "The lab converts with `.AsQueryable()`." },
  { "type": "match", "q": "Match each HttpClient call to its HTTP method.", "pairs": [["`GetFromJsonAsync<T>`", "GET"], ["`PostAsJsonAsync`", "POST"], ["`PutAsJsonAsync`", "PUT"], ["`DeleteAsync`", "DELETE"]], "explain": "The four CRUD calls." }
]
```
