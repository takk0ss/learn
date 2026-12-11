---
title: "Mock quiz, week 13: 10 questions in the final's ratio and two coding questions"
minutes: 25
---

The final gives **caching 6 and Tag Helpers 4** of its 70 questions. These 10 follow that split and mix output caching, Redis and the `<cache>` Tag Helper. Allow about 9 minutes: the real exam is 70 questions in 60 minutes.

## Caching: 6

```quiz
[
  { "q": "Where must `app.UseOutputCache()` go?", "options": ["After `builder.Build()`, as middleware before `app.Run()`", "Before `builder.Build()`", "Inside a controller", "In appsettings.json"], "answer": 0, "explain": "Services before Build, middleware after it." },
  { "q": "Which HTTP method can output caching store?", "options": ["HEAD", "PATCH", "POST", "DELETE"], "answer": 0, "explain": "GET and HEAD only." },
  { "q": "Which line declares a named output-cache policy with a 5-minute lifetime?", "options": ["`options.AddPolicy(\"P\", p => p.Expire(TimeSpan.FromMinutes(5)))`", "`app.MapPolicy(\"P\", 5)`", "`[OutputCache(Policy = 5)]`", "`builder.Services.AddPolicy(\"P\")`"], "answer": 0, "explain": "Inside AddOutputCache(options => ...)." },
  { "q": "Which Redis persistence option writes periodic snapshots and can lose the writes since the last one?", "options": ["RDB", "AOF", "Sentinel", "Replica"], "answer": 0, "explain": "AOF appends every write: safer but slower." },
  { "q": "In the cache-aside pattern, who queries the database on a miss?", "options": ["The application", "Redis", "The browser", "Redis Sentinel"], "answer": 0, "explain": "Slide 8: Check Redis, no, Query Database." },
  { "q": "What does `AddStackExchangeRedisCache` register for injection?", "options": ["`IDistributedCache`", "`IMemoryCache`", "`ICacheTagHelper`", "`IOutputCachePolicy`"], "answer": 0, "explain": "The GameService takes IDistributedCache in its constructor." }
]
```

## Tag Helpers: 4

```quiz
[
  { "q": "Which tag caches the output of `@await Component.InvokeAsync(\"TopProducts\")` for 5 minutes?", "options": ["`<cache expires-after=\"@TimeSpan.FromMinutes(5)\">`", "`<cache expires-on=\"5\">`", "`<cache duration=\"300\">`", "`<output-cache minutes=\"5\">`"], "answer": 0, "explain": "Slide 4." },
  { "q": "What does `expires-on=\"@DateTime.Today.AddDays(1).AddTicks(-1)\"` do?", "options": ["Expires the entry at the end of today", "Expires it after one day of no access", "Expires it in one tick", "Never expires it"], "answer": 0, "explain": "Midnight tonight minus one tick." },
  { "q": "Which store does the `<cache>` Tag Helper use?", "options": ["The server's IMemoryCache", "Redis", "The browser's localStorage", "A cookie"], "answer": 0, "explain": "<distributed-cache> is the variant backed by IDistributedCache." },
  { "type": "match", "q": "Match each cache to what it stores.", "pairs": [["Output caching", "complete HTTP responses"], ["`<cache>` Tag Helper", "a fragment of a Razor view"], ["Redis", "key-value data shared by every server"], ["Response caching", "the older approach, not recommended for .NET 8+"]], "explain": "Output caching slides 22 and 23; Redis slide 4." }
]
```

## Coding question 1: output caching with a named policy

```quiz
[
  { "type": "free", "q": "In a minimal API's Program.cs, enable output caching with a named policy `ProductsCache` that lasts 10 minutes and keeps a separate entry for each `category` query value. Then map `GET /products` returning `DateTime.Now` with the category, using that policy.", "model": "See the listing below.", "points": ["`builder.Services.AddOutputCache(options => ...)` before Build", "`options.AddPolicy(\"ProductsCache\", ...)`", "`policy.Expire(TimeSpan.FromMinutes(10))`", "`.SetVaryByQuery(\"category\")`", "`app.UseOutputCache()` after Build", "`app.MapGet(\"/products\", ...).CacheOutput(\"ProductsCache\")`"], "rows": 10, "explain": "Slides 10, 11, 16, 17 and the lab." }
]
```

### Model answer

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOutputCache(options => {
  options.AddPolicy("ProductsCache", policy => policy
    .Expire(TimeSpan.FromMinutes(10))   // lifetime
    .SetVaryByQuery("category"));       // one entry per ?category=
});

var app = builder.Build();
app.UseOutputCache();

app.MapGet("/products", (string? category) =>
    $"{category} at {DateTime.Now}")
   .CacheOutput("ProductsCache");

app.Run();
```

## Coding question 2: cache-aside with IDistributedCache

```quiz
[
  { "type": "free", "q": "Using the lab's `GetOrSetAsync` extension, write a `BookService` method `GetByAuthor(string author)` that caches each author's books under the key `books:author:{author}` for 20 minutes absolute and 2 minutes sliding, querying `context.Books` only on a miss. Then write `Add(Book book)`, which saves the book and removes the `books` key.", "model": "See the listing below.", "points": ["key built as `$\"books:author:{author}\"`", "`new DistributedCacheEntryOptions().SetAbsoluteExpiration(TimeSpan.FromMinutes(20)).SetSlidingExpiration(TimeSpan.FromMinutes(2))`", "`await cache.GetOrSetAsync(cacheKey, async () => ..., cacheOptions)`", "the lambda queries `context.Books.Where(...).ToListAsync()`", "`Add` calls `AddAsync` and `SaveChangesAsync`", "`cache.Remove(\"books\")` after saving"], "rows": 12, "explain": "The lab's GameService with new names." }
]
```

### Model answer

```csharp
public class BookService(ApplicationDbContext context, IDistributedCache cache) {
  public async Task<List<Book>> GetByAuthor(string author) {
    var cacheKey = $"books:author:{author}";
    var cacheOptions = new DistributedCacheEntryOptions()
        .SetAbsoluteExpiration(TimeSpan.FromMinutes(20))
        .SetSlidingExpiration(TimeSpan.FromMinutes(2));
    var books = await cache.GetOrSetAsync(cacheKey,
        async () => await context.Books                 // only on a miss
            .Where(b => b.Author!.ToLower() == author.ToLower())
            .ToListAsync(),
        cacheOptions);
    return books!;
  }

  public async Task Add(Book book) {
    await context.Books.AddAsync(book);
    await context.SaveChangesAsync();
    cache.Remove("books");                               // invalidate
  }
}
// Program.cs: builder.Services.AddScoped<BookService>();
```
