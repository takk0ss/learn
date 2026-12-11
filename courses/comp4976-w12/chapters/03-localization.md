---
title: "Localization reads each string from a .resx file for the request's culture, chosen by query string, cookie or Accept-Language"
minutes: 15
---

Localization has **3 of the final's 70 questions**. The deck (asp_core_localization, 9 slides) has no diagrams. The lab is the RazorInternational app.

## Globalize first, then localize

Slide 2:

- **Globalization** is *the process of designing apps that support different cultures*.
- **Localization** is *the process of adapting a globalized app ... to a particular culture/locale*.

So globalization comes first: you build the app to take strings from resources. Localization then adds the French strings.

## One .resx file per culture, looked up by key

Slide 3: define a number of **.resx** resource files, *one for each culture you support*. Then reference resources via a **key**; the value comes *from the closest matching resource file* for the current culture.

A `.resx` file is XML: a list of name/value pairs. RazorInternational's `Resources/Pages/IndexModel.fr.resx` holds:

| Key | French value |
|---|---|
| `Welcome` | Bienvenue |
| `Message` | J'espère que vous apprécierez le contenu de ce site Web. |

**Closest matching** means a request for `fr-CA` falls back to `fr` when there is no `fr-CA` file.

## IStringLocalizer comes from DI, and a missing key returns itself

Slide 4:

- Resources are read through **`IStringLocalizer`** and **`IStringLocalizer<T>`**, *typically injected via dependency injection*.
- They have an **indexer**: `_localizer["Welcome"]`.
- **If no resource exists for the key, the key itself is used.** So you can write the app with English keys from day one, with no default `.resx`.

Slide 5's example:

```csharp
public class ExampleClass {
  private readonly IStringLocalizer<ExampleClass> _localizer;
  public ExampleClass(IStringLocalizer<ExampleClass> localizer) {
    _localizer = localizer;
  }
  public string GetLocalizedString() {
    return _localizer["My localized string"];
  }
}
```

`IStringLocalizer<ExampleClass>` checks the current culture. If it finds a resource file for `ExampleClass` with that key, it returns the localized value; otherwise it returns `"My localized string"`.

## The resource file is named after the class, with a dot or a folder

Slides 6 to 8. Every file has two equivalent spellings:

| For | Dot naming | Folder naming |
|---|---|---|
| a controller | `Resources/Controller.HomeController.fr.resx` | `Resources/Controller/HomeController.fr.resx` |
| a view | `Resources/Views.Home.Index.fr.resx` | `Resources/Views/Home/Index.fr.resx` |
| a view model | `Resources/ViewModels.HomeViewModel.fr.resx` | `Resources/ViewModels/HomeViewModel.fr.resx` |

The culture code comes just before `.resx`. In the lab, `IndexModel` lives in `Pages/`, so its French file is `Resources/Pages/IndexModel.fr.resx`.

## Three providers pick the request's culture

Slide 9:

| Provider | Where the culture comes from |
|---|---|
| `QueryStringRequestCultureProvider` | the URL: `?culture=fr-FR` |
| `CookieRequestCultureProvider` | a culture cookie |
| `AcceptLanguageHeaderRequestCultureProvider` | the browser's `Accept-Language` header |

ASP.NET Core checks them in that order; the first that gives a supported culture wins.

## The lab: RazorInternational in English, German, French and Chinese

`Program.cs` registers localization. `ResourcesPath = "Resources"` is the root folder for the `.resx` files.

```csharp
builder.Services.AddLocalization(options => options.ResourcesPath = "Resources");
builder.Services.Configure<RequestLocalizationOptions>(options => {
    var supportedCultures = new[] {
        new CultureInfo("en"), new CultureInfo("de"),
        new CultureInfo("fr"), new CultureInfo("zh") };
    options.DefaultRequestCulture = new RequestCulture("en");
    options.SupportedCultures = supportedCultures;
    options.SupportedUICultures = supportedCultures;
});
builder.Services.AddMvc()
    .AddViewLocalization()
    .AddDataAnnotationsLocalization();
// after Build():
app.UseRequestLocalization(localizationOptions);
```

- `AddViewLocalization` allows `IViewLocalizer` and views such as `Privacy.fr.cshtml`.
- `AddDataAnnotationsLocalization` translates validation messages. In the lab, `[Required(ErrorMessage = "Email is certainly required")]` on `Contact` is the key in `Resources/Models/Contact.fr.resx`.

**The page model:**

```csharp
public IndexModel(ILogger<IndexModel> logger, IStringLocalizer<IndexModel> localizer) { ... }
public void OnGet() => ViewData["Message"] = _localizer["Message"];
```

**The page itself:**

- injects `@inject IStringLocalizer<IndexModel> localizer` and writes `@localizer["Welcome"]`;
- uses **`IHtmlLocalizer`** for the `Learn` string, because that string contains an `<a>` link that must not be HTML-encoded.

**Strings shared by every page** go in one `SharedResource.*.resx`, read through a `SharedResourceService` singleton that wraps `IStringLocalizerFactory`. The layout uses `@sharedLocalizer.Get("Privacy")`.

**The language switcher** is a `_SelectLanguagePartial` in the layout. It is a `<select name="culture">` that posts to `Index`. `OnPost` saves the choice in the culture cookie:

```csharp
Response.Cookies.Append(
    CookieRequestCultureProvider.DefaultCookieName,
    CookieRequestCultureProvider.MakeCookieValue(new RequestCulture(culture)),
    new CookieOptions { Expires = DateTimeOffset.UtcNow.AddMonths(1) });
return LocalRedirect(returnUrl);
```

To test, open `/?culture=fr` or `/?culture=de`. An unsupported culture such as `/?culture=gn` falls back to English.

The Localization Lab assignment: translate all the text of the Sports app into one more language, add translated validation messages to the Player and Team models, and put a language switcher in the master layout.

```quiz
[
  { "q": "What is globalization?", "options": ["Designing an app to support different cultures", "Translating an app into one particular culture", "Hosting an app in several regions", "Converting currencies"], "answer": 0, "explain": "Slide 2. Localization adapts the globalized app to one culture." },
  { "q": "Which file type holds an ASP.NET Core app's translated strings?", "options": [".resx", ".json", ".po", ".cshtml"], "answer": 0, "explain": "Slide 3: one per culture." },
  { "q": "`_localizer[\"Hello there\"]` runs but no resource has that key. What is returned?", "options": ["\"Hello there\"", "null", "An empty string", "A KeyNotFoundException"], "answer": 0, "explain": "Slide 4: the key itself is used." },
  { "q": "How do classes normally get an IStringLocalizer<T>?", "options": ["Dependency injection", "new StringLocalizer()", "A static Localizer.Current", "Reading the .resx with XmlReader"], "answer": 0, "explain": "Slide 4." },
  { "q": "Which is a valid French resource path for the Home controller's Index view?", "options": ["Resources/Views/Home/Index.fr.resx", "Resources/fr/Views/Home/Index.resx", "Views/Home/Index.resx.fr", "Resources/Index.Home.Views.fr.resx"], "answer": 0, "explain": "Slide 7; `Resources/Views.Home.Index.fr.resx` also works." },
  { "type": "match", "q": "Match each culture provider to its source.", "pairs": [["QueryStringRequestCultureProvider", "?culture=fr-FR in the URL"], ["CookieRequestCultureProvider", "a culture cookie"], ["AcceptLanguageHeaderRequestCultureProvider", "the Accept-Language header"]], "explain": "Slide 9." },
  { "q": "In the lab, what does `AddDataAnnotationsLocalization()` add?", "options": ["Translated validation and display messages", "Translated database rows", "Right-to-left CSS", "Currency conversion"], "answer": 0, "explain": "The Contact model's ErrorMessage strings become keys." },
  { "q": "Why does the lab use IHtmlLocalizer for the `Learn` string?", "options": ["Its value contains an HTML link that must not be encoded", "IStringLocalizer cannot read .resx", "It is faster", "It works without DI"], "answer": 0, "explain": "IStringLocalizer output is HTML-encoded in Razor." },
  { "q": "How does the lab's language switcher remember the choice across pages?", "options": ["It writes the culture cookie in OnPost", "It adds ?culture to every link", "It changes the browser's Accept-Language", "It stores it in appsettings.json"], "answer": 0, "explain": "`CookieRequestCultureProvider.MakeCookieValue` with a one-month expiry." },
  { "q": "Supported cultures are en, de, fr and zh, with default en. What does `/?culture=gn` show?", "options": ["English", "An error page", "German", "Blank strings"], "answer": 0, "explain": "Unsupported, so the default culture is used." }
]
```
