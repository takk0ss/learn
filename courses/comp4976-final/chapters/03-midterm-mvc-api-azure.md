---
title: "The 25 midterm practice questions on MVC, Razor, Web API, security, the .NET CLI and Azure, word for word"
minutes: 12
---

The rest of the instructor's practice questions that are not on a week 6 to 13 topic, with your answer key. Options are in their original order.

## MVC and Razor: the URL names the controller and the action

`http://site/Category/Edit/4` runs `CategoryController.Edit(4)`. That action's `return View()` renders `Views/Category/Edit.cshtml`. Razor code starts with `@`, `@model T` types the view, and `@inject` brings in a service.

```quiz
[
  {"q": "4. Which of the following operators represents RAZOR syntax?", "options": ["a. <%:.....%>", "b. ^", "c. %", "d. !", "e. @"], "answer": 4, "shuffle": false, "explain": "e. Razor code starts with `@`. `<%: %>` is the old Web Forms syntax."},
  {"q": "3. To inject a dependency into a view, you should use the directive named:", "options": ["a. @inject", "b. @dependency", "c. @using", "d. @model", "e. @page"], "answer": 0, "shuffle": false, "explain": "a. `@inject Type Name` injects a service into a view; Blazor uses the same directive."},
  {"q": "18. The first line of the List.cshtml page contains the following code: @model System.Diagnostics.Process. In the List.cshtml page, how would you reference the instance of the System.Diagnostics.Process class that is being passed to it from the controller?", "options": ["a. this.Class", "b. this.Model", "c. this.Instance", "d. this.InstanceOf", "e. this.Object"], "answer": 1, "shuffle": false, "explain": "b. `@model T` types the view; the instance is `Model` (`this.Model`)."},
  {"q": "17. Which of the following should NOT be in an MVC view?", "options": ["a. data validation code", "b. Razor syntax", "c. HTML elements", "d. links to external CSS and JavaScript files", "e. <div> and <p> tags"], "answer": 0, "shuffle": false, "explain": "a. Validation belongs in the model (data annotations) and the controller, not the view."},
  {"q": "30. The URL of an ASP.NET MVC web page is [http://www.myaspnetmvc.com/Category/Edit/4](http://www.myaspnetmvc.com/Category/Edit/4). Which of the following is FALSE?", "options": ["a. The Controller class file is Category.cs", "b. The action method is Edit()", "c. The ID is 4", "d. The view page is Edit.cshtml", "e. The view uses Razor syntax"], "answer": 0, "shuffle": false, "explain": "a. False: by convention the class is CategoryController (CategoryController.cs). The URL is /{controller}/{action}/{id}."},
  {"q": "60. Consider the following C# code representing an ASP.NET Core MVC Controller class: [HandleError] public class HomeController : Controller { public ActionResult Index() { ViewBag.Message = \"Welcome to ASP.NET MVC!\"; return View(); } }. By convention, the view for the above class will be in page:", "options": ["a. ~/Views/Default.cshtml", "b. ~/Views/Home/Default.cshtml", "c. ~/Views/Index.cshtml", "d. ~/default.cshtml", "e. ~/Views/Home/Index.cshtml"], "answer": 4, "shuffle": false, "explain": "e. Index() in HomeController returns View(), so Views/Home/Index.cshtml."},
  {"q": "64. What is the role of the controller in an MVC application?", "options": ["a. represents the application's data", "b. represents the user interface with which end users interact", "c. responds to user requests by selecting the appropriate model and view", "d. contains all data validations", "e. receives a request from user and sends back the response just like ASP.NET Web Forms"], "answer": 2, "shuffle": false, "explain": "c. The controller handles the request, works with the model and picks the view."},
  {"q": "67. In an ASP.NET MVC application, which component handles an incoming request?", "options": ["a. model", "b. controller", "c. view", "d. blazor", "e. injector"], "answer": 1, "shuffle": false, "explain": "b. The router sends the request to a controller action."},
  {"q": "39. Which of the following MVC commands provides identical functionality to: ViewBag.Title=\"Products\";?", "options": ["a. DataBag[\"Title\"] = \"Products\";", "b. Data[\"Title\"] = \"Products\";", "c. ViewData[\"Title\"] = \"Products\";", "d. ViewBag[\"Title\"] = \"Products\";", "e. DataView[\"Title\"] = \"Products\";"], "answer": 2, "shuffle": false, "explain": "c. ViewBag is a dynamic wrapper over the ViewData dictionary."},
  {"q": "33. If Judy wants to update the C# code in her Razor Pages application, where must she go?", "options": ["a. .css file", "b. .js file", "c. appsettings.json file", "d. .html file", "e. code-behind (.cshtml.cs) file"], "answer": 4, "shuffle": false, "explain": "e. Each Razor page is `.cshtml` (markup) plus `.cshtml.cs` (the PageModel code-behind)."},
  {"q": "49. In which ASP.NET Core directory would you place static files like images, css, html and JavaScript?", "options": ["a. Models", "b. wwwroot", "c. Data", "d. Views", "e. Controllers"], "answer": 1, "shuffle": false, "explain": "b. Static files are served from wwwroot (wwwroot/css, wwwroot/js, wwwroot/lib)."},
  {"q": "58. Which method is used to check whether data that is entered into an ASP.NET Core form is valid?", "options": ["a. Form.IsValid()", "b. Page.IsValid()", "c. ModelState.IsValid()", "d. Model.IsValid()", "e. Aspnet.IsOk()"], "answer": 2, "shuffle": false, "explain": "c. Your key: ModelState.IsValid, which is in fact a bool property, not a method."}
]
```

## Web API and security

`[Route("api/[controller]")]` on `PhoneController` serves `/api/Phone`. `[Authorize]` requires a signed-in user. A Web API authenticates with tokens, and a cross-origin browser call needs CORS.

```quiz
[
  {"q": "1. Security for a Web API ASP.NET application is typically provided by", "options": ["a. Session Objects", "b. Local Cookies", "c. Form Tags", "d. Token Authentication", "e. Dependency Injection"], "answer": 3, "shuffle": false, "explain": "d. A Web API is stateless, so each request carries a token (JWT) instead of a session."},
  {"q": "31. What annotation can be added to a controller class declaration to force a user to login before accessing any action method in the controller?", "options": ["a. [Secure]", "b. [Restricted]", "c. [Authenticate]", "d. [Authorize]", "e. [Login]"], "answer": 3, "shuffle": false, "explain": "d. `[Authorize]` on the class protects every action; `[AllowAnonymous]` exempts one."},
  {"q": "11. Which of the following is a correct way of annotating any ASP.NET Core Web-API controller with a route?", "options": ["a. [\"api/controller]\"]", "b. [Route(\"[api]/[controller]\")]", "c. [Route(\"api/controller\")]", "d. [Route(\"api/[controller]\")]", "e. [Route(\"api/controller\")]"], "answer": 3, "shuffle": false, "explain": "d. `[controller]` is a token replaced by the controller's name minus \"Controller\". Options c and e are printed identically in the source."},
  {"q": "53. The following action method is contained in an API Controller class named PhoneController: [HttpGet] [Route(\"api/[controller]\")] public IEnumerable<Phone> GetAllPhones() { return _db.Phones.AsEnumerable(); }. What URL would you use to access its web-api data?", "options": ["a. http://localhost/api/Phone", "b. http://localhost/Phone", "c. http://localhost/Phone/GetAllPhones", "d. http://localhost/Phone/json/Phone", "e. http://localhost/Phone?GetAllPhones"], "answer": 0, "shuffle": false, "explain": "a. The route attribute gives /api/Phone; the method name is not part of the URL."},
  {"q": "28. The Access-Control-Allow-Origin: header message, sent from a web server, is associated with", "options": ["a. ASP.NET MVC", "b. AngularJS", "c. CORS", "d. SignalR", "e. Authentication"], "answer": 2, "shuffle": false, "explain": "c. That header is the server's CORS answer, as in the Blazor lab's API."},
  {"q": "62. Consider the following ASP.NET Core controller: public class StudentController : Controller { private SchoolContext _context; public StudentController(SchoolContext context) { _context = context; } }. How the database context class is made an argument in the class's constructor is referred to as", "options": ["a. dependency creation", "b. class creation", "c. dependency injection", "d. class injection", "e. context creation"], "answer": 2, "shuffle": false, "explain": "c. The framework passes the registered context into the constructor: dependency injection."}
]
```

## The .NET CLI, DevOps and Azure

```quiz
[
  {"q": "26. Which .NET Core terminal window command will create a C# console application?", "options": ["a. dotnet new console", "b. dotnet build console", "c. dotnet restore console", "d. dotnet create console", "e. dotnet start console"], "answer": 0, "shuffle": false, "explain": "a. `dotnet new console` creates the project; `dotnet run` runs it."},
  {"q": "47. Which .NET Core terminal window command will run a C# console application?", "options": ["a. dotnet run", "b. dotnet begin", "c. dotnet start", "d. dotnet go", "e. dotnet watch"], "answer": 0, "shuffle": false, "explain": "a. `dotnet run` builds and runs; `dotnet watch` runs and restarts on changes."},
  {"q": "51. In an \"ASP.NET Core\" application, a list of dependencies needed by an application are found in the _____ text file.", "options": ["a. .json", "b. *.config", "c. .csproj", "d. .xml", "e. .csv"], "answer": 2, "shuffle": false, "explain": "c. The .csproj lists PackageReference and ProjectReference items."},
  {"q": "9. _____ is the process of automating the build and testing of code every time a team member commits changes to version control. Note that is part of DevOps.", "options": ["a. Continuous Integration", "b. Continuous Development", "c. Continuous Debugging", "d. Continuous Delivery", "e. Continuous Iteration"], "answer": 0, "shuffle": false, "explain": "a. CI builds and tests on every commit, as the GitHub workflow's `dotnet test` step does."},
  {"q": "38. An Azure _____ is a logical container in which different assets (like SQL Azure, VMs, storage, Database, App Services, etc...) are grouped.", "options": ["a. Load Balancer", "b. Resource Group", "c. App Service", "d. Registry", "e. Active Directory"], "answer": 1, "shuffle": false, "explain": "b. A resource group holds related Azure resources and can be deleted as one unit."},
  {"q": "42. Which tab in Azure App Services would you click on to associate a source control platform (like Git, GitHub, Bitbucket, etc..) with your web application?", "options": ["a. Application Insights", "b. Authentication", "c. Application Settings", "d. Deployment Slots", "e. Deployment Center"], "answer": 4, "shuffle": false, "explain": "e. Deployment Center connects GitHub and sets up the workflow."},
  {"q": "69. _____ allow you to run small pieces of code without worrying about application infrastructure.", "options": ["a. Dependency Injection", "b. Blazor", "c. Azure Functions", "d. SignalR", "e. Swagger"], "answer": 2, "shuffle": false, "explain": "c. Serverless: you write the function and its trigger; Azure runs it. Static web apps use them for server-side work."}
]
```
