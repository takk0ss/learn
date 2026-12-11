---
title: "Azure Static Web Apps host a SPA globally and redeploy it on every git push through GitHub Actions; server work goes to Azure Functions"
minutes: 12
---

Static web apps have **3 of the final's 70 questions**: expect definitions, the deployment workflow, and the role of Azure Functions.

## A cloud service for static sites and SPAs

Slide 3: *Azure Static Web Apps is a cloud service for hosting static websites, single page applications (SPAs), and front-end frameworks such as React, Angular, Vue, Blazor, Svelte.* **Static** means the app is mainly **HTML, CSS, JavaScript, images and fonts** (slide 4): files served as they are, with no server code building each page.

Features (slide 3): **global hosting, automatic deployments, built-in security, free SSL certificates, GitHub and Azure DevOps integration.**

![Supported front-end technologies: JavaScript frameworks (React, Angular, Vue, Svelte), .NET technologies (Blazor WebAssembly), traditional websites (HTML, CSS, JavaScript), and APIs (Azure Functions) (W7 static web apps, slide 7)](courses/comp4976-w7/figures/swa-front-ends.png)

Why use it (slide 5): easy deployment, low cost, fast global delivery, built-in SSL, GitHub Actions integration, authentication support, custom domains, automatic scaling. *Developers can focus on application development instead of server management.*

## The workflow: push, build, deploy, done

![Developer → GitHub Repo → GitHub Actions Workflow → Azure Static Web Apps → Users Worldwide (W7 static web apps, slide 6)](courses/comp4976-w7/figures/swa-architecture.png)

Slide 6, in order: the developer **pushes code**, a **GitHub Action runs automatically**, the **website is built**, **Azure deploys** it, and **users access the latest version**.

![When code is pushed: git push → GitHub Action Triggered → Build App → Deploy to Azure. Benefits: no manual deployment, consistent releases, faster development cycles (W7 static web apps, slide 10)](courses/comp4976-w7/figures/swa-continuous-deployment.png)

**GitHub Actions** (slide 11) *is an automation platform*. Its typical tasks are to build the application, run tests, generate artifacts and deploy to Azure: **build >> test >> deploy**. Azure writes most of this configuration for you when you link the repository.

The course's Blazor YML file shows the shape of a workflow: it runs `on: push` to `main` (and on pull requests), on `runs-on: ubuntu-latest`. Its steps are `actions/checkout`, `actions/setup-dotnet`, then `dotnet restore`, `dotnet build --configuration Release` and `dotnet publish`, then a deploy action whose credential comes from a repository **secret** (`${{ secrets.… }}`), never from the file.

## Creating one in the portal (slide 9 and the lab)

1. Open the Azure Portal.
2. Search for **Static Web Apps**.
3. Click **Create**.
4. Select the **subscription, resource group, region and hosting plan**: the lab picks *Free: for hobby or personal projects*.

For deployment details choose **GitHub**, sign in, and pick the repository and branch. Prerequisites (slide 8): an Azure account (the free one is enough), a GitHub account with a repository, and the app's source code.

## Domain and HTTPS come built in

- The default domain looks like **`myapp.azurestaticapps.net`**. A custom domain such as `www.mycompany.com` gives a professional appearance, consistent branding, and a name that is easier to remember (slide 12).
- Azure automatically provides **HTTPS, SSL certificates and secure communication**, so users see `https://` (slide 13).

## Server-side work goes to Azure Functions

![Browser → Static Website → Azure Functions API (W7 static web apps, slide 14)](courses/comp4976-w7/figures/swa-functions-architecture.png)

Slide 14: many apps need server-side processing, such as **database access, data validation, business logic**. In Static Web Apps that runs in **Azure Functions**, which the lab calls *Azure Server-less Functions*.

The lab's solution is a Blazor WASM `Client` plus a `Functions101` project. Locally, `func start` serves `http://localhost:7071/api/students`, and `local.settings.json` allows CORS with `"Host": { "CORS": "*" }`. A function is a method with a trigger:

```csharp
[Function("GetStudents")]
public async Task<HttpResponseData> GetStudents(
  [HttpTrigger(AuthorizationLevel.Anonymous, "get", Route = "students")] HttpRequestData req)
{
  var students = await _context.Students.ToArrayAsync();
  var response = req.CreateResponse(HttpStatusCode.OK);
  await response.WriteStringAsync(JsonConvert.SerializeObject(students));
  return response;
}
```

Once deployed, Azure Static Web Apps **puts the Functions API and the SPA on the same site**. So before pushing, the client's URL changes from `http://localhost:7071/api/students` to just **`/api/students`**. The database connection string goes in the app's **Configuration → Application settings** (`DATABASE_CONNECTION_STRING`), not in the code.

## Where it fits, and where it doesn't

| Advantages | Limitations |
|---|---|
| easy setup, automatic CI/CD | primarily for **front-end** applications |
| global hosting, free SSL | complex server-side logic requires **APIs** |
| GitHub integration | some advanced scenarios need **Azure App Service** instead |

Used for (slide 15): portfolios and blogs, student projects and course websites, company websites and landing pages, internal dashboards and customer portals. Best practices (slide 17): use source control, deploy through GitHub Actions, protect the main branch, test in preview environments, use HTTPS, **keep secrets out of source code**, and monitor usage.

```quiz
[
  { "q": "Which of these does Azure Static Web Apps host?", "options": ["A Blazor WebAssembly SPA", "A SQL Server database", "A Windows desktop app", "A SignalR hub with no API"], "answer": 0, "explain": "Slide 3: static sites and SPAs (React, Angular, Vue, Blazor, Svelte)." },
  { "q": "What starts a new deployment of a Static Web App?", "options": ["A git push to the linked branch triggers a GitHub Action", "Uploading files by FTP", "Restarting the Azure portal", "Running `dotnet publish` on Azure"], "answer": 0, "explain": "Slide 10: git push → GitHub Action triggered → build → deploy." },
  { "q": "Where does server-side logic such as database access run in a Static Web App?", "options": ["Azure Functions", "The browser", "GitHub Actions", "The static files"], "answer": 0, "explain": "Slide 14: Browser → Static Website → Azure Functions API." },
  { "q": "What does a Static Web App's default domain end in?", "options": ["`azurestaticapps.net`", "`azurewebsites.net`", "`github.io`", "`blob.core.windows.net`"], "answer": 0, "explain": "Slide 12: myapp.azurestaticapps.net." },
  { "q": "When the SPA and its Functions API are deployed together, what URL should the Blazor client call?", "options": ["`/api/students`", "`http://localhost:7071/api/students`", "`https://github.com/api/students`", "`func://students`"], "answer": 0, "explain": "Both are on the same site, so a relative path works." },
  { "q": "Which is a limitation of Azure Static Web Apps?", "options": ["Complex server-side logic requires separate APIs", "No HTTPS support", "Cannot host Blazor", "No custom domains"], "answer": 0, "explain": "Slide 16; App Service for advanced hosting." },
  { "q": "Which order does slide 11 give for a GitHub Actions pipeline?", "options": ["build >> test >> deploy", "deploy >> build >> test", "test >> deploy >> build", "build >> deploy >> test"], "answer": 0, "explain": "Slide 11." },
  { "type": "tf", "q": "True or false: you must buy an SSL certificate before a Static Web App can use HTTPS.", "answer": false, "explain": "Slide 13: Azure provides certificates automatically and free." },
  { "type": "reorder", "q": "Put slide 6's workflow in order.", "lines": ["Developer pushes code", "GitHub Action runs automatically", "Website is built", "Azure deploys the application", "Users access the latest version"], "explain": "Slide 6." }
]
```
