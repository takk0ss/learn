---
title: "Output caching stores the whole HTTP response on the server, so a repeated GET is answered without running the endpoint"
minutes: 15
---

Caching has **6 of the final's 70 questions** and Tag Helpers another 4. This lesson covers output caching, the newest of the three week 13 caches.

## A cached response skips the endpoint

Slide 2: output caching *stores complete HTTP responses*. Unlike the `<cache>` Tag Helper, which caches **portions of a Razor view**, it caches **the entire response**. Slide 4 gives the two paths:

- **Hit:** Request → Cache Check → Cached Response.
- **Miss:** Request → Execute Endpoint → Store Response → Return Response.

![Without output caching every request runs Controller / Minimal API → Render Result → Response; with it, the first request generates the response and stores it in the cache, and later requests are served the cached response (W13 output caching, slide 5)](courses/comp4976-w13/figures/output-cache-flow.png)

Benefits (slide 3): **faster responses, reduced database load, lower CPU usage, better scalability.** A product list costs 200 ms to build from the database. With a 60-second cache, 1,000 requests in that minute run the query once and the other 999 return the stored bytes.

## Two lines turn it on

Register the service before `Build()`, then add the middleware (slides 6 and 11). The lab script puts `UseOutputCache` just before `app.Run()`:

```csharp
// Program.cs
builder.Services.AddOutputCache();   // the service
var app = builder.Build();
app.UseOutputCache();                // the middleware
```

Then mark what to cache. A controller action uses the attribute (slides 7, 12, 14); a minimal API uses `.CacheOutput()` (slide 13):

```csharp
[HttpGet]
[OutputCache(Duration = 30)]          // seconds
public IActionResult Get() => Ok(new { Time = DateTime.Now });

app.MapGet("/time", () => DateTime.Now.ToString()).CacheOutput();
```

Slide 12's test: call `Get` twice within 30 seconds and **the same time comes back**. That repeated timestamp proves the second answer came from the cache.

## Named policies keep the rules in one place

Slide 8 lists four kinds of policy: **base, named, per-endpoint, custom**. A named policy is declared once and reused by name (slides 10, 15, 16, and the lab):

```csharp
builder.Services.AddOutputCache(options => {
  options.AddPolicy("TimeCachePolicy", policy =>
    policy.Expire(TimeSpan.FromMinutes(5)));   // 5-minute lifetime
});

app.MapGet("/time", () => DateTime.Now.ToString())
   .CacheOutput("TimeCachePolicy");            // use it by name
```

## Vary-by keeps different answers apart

Without vary-by, `/products?category=laptops` and `/products?category=phones` would share one entry and phone shoppers would see laptops. Each vary-by rule adds a value to the cache key (slides 9 and 17 to 19):

| Rule | Separate entries for | Example |
|---|---|---|
| `SetVaryByQuery("category")` | each query-string value | `?category=laptops` vs `?category=phones` |
| `SetVaryByRouteValue("id")` | each route value | `/products/1` vs `/products/2` |
| `SetVaryByHeader("Accept-Language")` | each header value | English vs French; mobile vs desktop; API versions |

## Only GET and HEAD are cached

Slide 20: output caching stores **GET and HEAD** responses, never **POST, PUT, PATCH or DELETE**. Those change data, and replaying a stored "created" response would skip the change. To turn caching off for an endpoint (slide 21) use `[OutputCache(NoStore = true)]` or `policy.NoCache()`.

## Output caching replaces response caching

Slide 22:

| Feature | Output caching | Response caching |
|---|---|---|
| Newer | ✓ | ✗ |
| Server-side storage | ✓ | Limited |
| Eviction control | ✓ | ✗ |
| Tagging | ✓ | ✗ |
| Flexible policies | ✓ | Limited |
| Recommended for .NET 8+ | ✓ | ✗ |

Slide 23, output cache vs the cache Tag Helper:

| Output cache | Cache Tag Helper |
|---|---|
| Caches the entire response | Caches a portion of a Razor page |
| Works with APIs | Razor views only |
| Middleware based | View based |
| Great for APIs | Great for UI fragments |

## Cache what is public and slow to change

Use it for (slide 24): **product catalogs, blog articles, documentation sites, public APIs, search results, lookup data.** Avoid it for (slide 25): **banking, real-time dashboards, shopping carts, user profiles, frequently changing content.** A cached bank balance would show one customer's balance to the next. Slide 26's advice: start with short durations, measure, vary carefully, and invalidate when data changes.

```quiz
[
  { "q": "What does output caching store?", "options": ["The complete HTTP response", "A fragment of a Razor view", "Database rows only", "The browser's cookies"], "answer": 0, "explain": "Slide 2: complete responses; the Tag Helper caches portions." },
  { "q": "Which pair enables output caching in Program.cs?", "options": ["`builder.Services.AddOutputCache()` and `app.UseOutputCache()`", "`builder.Services.AddMemoryCache()` and `app.UseRouting()`", "`builder.Services.AddResponseCaching()` only", "`app.MapOutputCache()` only"], "answer": 0, "explain": "Slides 6 and 11: the service, then the middleware." },
  { "q": "How does a minimal API endpoint opt into output caching?", "options": ["`.CacheOutput()` after `MapGet`", "`[OutputCache]` on the lambda only", "`.UseCache()`", "`.WithCaching(true)`"], "answer": 0, "explain": "Slide 13." },
  { "q": "An action has `[OutputCache(Duration = 30)]` and returns `DateTime.Now`. It is called at 10:00:00 and again at 10:00:20. What does the second call return?", "options": ["10:00:00, the cached time", "10:00:20", "An error", "Nothing until the cache expires"], "answer": 0, "explain": "Slide 12: within 30 seconds the same time comes back." },
  { "q": "Which call keeps `/products?category=laptops` and `?category=phones` as separate cache entries?", "options": ["`SetVaryByQuery(\"category\")`", "`SetVaryByHeader(\"category\")`", "`SetVaryByRouteValue(\"category\")`", "`Expire(TimeSpan.FromMinutes(5))`"], "answer": 0, "explain": "Slide 17." },
  { "q": "Which request does output caching store?", "options": ["GET", "POST", "PUT", "DELETE"], "answer": 0, "explain": "Slide 20: GET and HEAD only." },
  { "q": "How do you stop an action's response from being cached?", "options": ["`[OutputCache(NoStore = true)]`", "`[OutputCache(Duration = -1)]`", "`[NoCache]` on the class", "Remove `AddOutputCache()`"], "answer": 0, "explain": "Slide 21; `policy.NoCache()` in a policy." },
  { "q": "Which app should not use output caching?", "options": ["Online banking", "A documentation site", "A product catalog", "A public lookup API"], "answer": 0, "explain": "Slide 25." },
  { "type": "tf", "q": "True or false: output caching supports tagging and eviction, and response caching does not.", "answer": true, "explain": "Slide 22." },
  { "type": "match", "q": "Match each line to its job.", "pairs": [["`AddPolicy(\"P\", p => p.Expire(...))`", "declares a named policy"], ["`.CacheOutput(\"P\")`", "applies a named policy to an endpoint"], ["`SetVaryByRouteValue(\"id\")`", "one entry per route id"], ["`SetVaryByHeader(\"Accept-Language\")`", "one entry per language"]], "explain": "Slides 9, 15 to 19." }
]
```
