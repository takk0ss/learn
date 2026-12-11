---
title: "The <cache> Tag Helper keeps a rendered fragment of a Razor view in server memory: expires-*, vary-by-* and priority"
minutes: 14
---

Tag Helpers have **4 of the final's 70 questions**, and this week's is the `<cache>` Tag Helper.

## It caches rendered HTML for part of a view

Slide 2: the Cache Tag Helper *caches rendered HTML output in Razor views*, which *reduces server-side rendering work and improves response times*. Slide 3's reasons: **faster page rendering, reduced database/API calls, lower CPU usage, and useful for expensive UI fragments.** Slide 4 shows the basic syntax:

```razor
<cache expires-after="@TimeSpan.FromMinutes(5)">
    @await Component.InvokeAsync("TopProducts")   @* runs at most once per 5 min *@
</cache>
```

The rest of the page still renders on every request. Only what sits between the tags is reused. The `<cache>` element itself never reaches the browser: it is processed on the server, and the HTML holds only the cached content.

It stores entries in **`IMemoryCache`**, the web server's own memory. The CacheDemo project registers it with `builder.Services.AddMemoryCache();`.

## Defaults: on, and 20 minutes

`<cache>@DateTime.Now</cache>` with no attributes caches the time for **20 minutes**. The `enabled` attribute defaults to `true`; `enabled="false"` turns caching off for that tag.

## Three ways to expire

Slide 5 lists three expiry attributes, used alone or together. The lab script's examples:

```razor
@* 1. a fixed duration from when it was cached *@
<cache expires-after="@TimeSpan.FromSeconds(5)">
    *last updated @DateTime.Now.ToLongTimeString()
</cache>

@* 2. a fixed moment: one tick before midnight, the end of today *@
<cache expires-on="@DateTime.Today.AddDays(1).AddTicks(-1)">
    *last updated @DateTime.Now.ToLongTimeString()
</cache>

@* 3. after 5 minutes with no request for it *@
<cache expires-sliding="@TimeSpan.FromMinutes(5)">
    *last updated @DateTime.Now.ToLongTimeString()
</cache>
```

| Attribute | Type | Expires |
|---|---|---|
| `expires-after` | `TimeSpan` | that long after it was cached |
| `expires-on` | `DateTime` | at that date and time |
| `expires-sliding` | `TimeSpan` | after that long **without being accessed** |

Reload the first page at 10:00:00, 10:00:03 and 10:00:06. The first two show 10:00:00; the third shows 10:00:06, because 5 seconds had passed. The footer example caches a copyright line with `expires-after="@TimeSpan.FromDays(30)"`, since it changes once a year.

## vary-by makes one entry per value

Without vary-by, one entry serves everyone. Slide 6 and the script:

| Attribute | One entry per | Example |
|---|---|---|
| `vary-by-user="true"` | signed-in user | `Hello @User.Identity.Name` (slide 7) |
| `vary-by-route="id"` | route value | `/home/index/11` vs `/home/index/12` |
| `vary-by-query="search"` | query-string value | `?search=aaa` vs `?search=bbb` |
| `vary-by-cookie="MyAppCookie"` | cookie value | |
| `vary-by-header="User-Agent"` | header value | browser vs phone |
| `vary-by="@ViewBag.ProductId"` | any value you compute | |

`vary-by-query` and `vary-by-route` accept a comma list, such as `vary-by-query="Make,Model"`. Attributes combine: `<cache vary-by-user="true" vary-by-route="id">` keeps a separate entry for each user and each id. Without `vary-by-user`, slide 7's greeting would show the first visitor's name to every later visitor.

## priority is a hint for eviction

When memory runs low, `IMemoryCache` removes entries. `priority` says which to drop first; the values are **Low, Normal, High, NeverRemove** (`CacheItemPriority`):

```razor
@using Microsoft.Extensions.Caching.Memory
<cache vary-by-user="true" priority="@CacheItemPriority.Low">
    *last updated @DateTime.Now.ToLongTimeString()
</cache>
```

Priority is only a suggestion. Even `NeverRemove` entries are still removed when they expire.

## Memory is local and lost on restart

The script's two limitations:

1. Anything that **restarts the host process loses every entry**, such as recycling an IIS app pool or scaling down an Azure instance.
2. **MemoryCache is not distributed.** Behind a load balancer, server A and server B each hold their own copy, so two refreshes can show different content. The fix is to send each client to the same server (sticky sessions), or use `<distributed-cache>` backed by Redis.

## Don't cache what is personal, secret or live

Slide 8: avoid it for **frequently changing data, security-sensitive content, real-time dashboards and per-request information**. Slide 10's best practices: cache only expensive fragments, choose appropriate expiration, use vary options carefully, measure the impact. Slide 9: the Tag Helper caches **fragments in Razor views**, while output caching stores **complete responses**.

```quiz
[
  { "q": "What does the `<cache>` Tag Helper cache?", "options": ["Rendered HTML for a fragment of a Razor view", "The whole HTTP response", "Database query results in Redis", "Static files in the browser"], "answer": 0, "explain": "Slides 2 and 9." },
  { "q": "Which attribute expires an entry after it has not been accessed for a time?", "options": ["`expires-sliding`", "`expires-after`", "`expires-on`", "`priority`"], "answer": 0, "explain": "The script's third example." },
  { "q": "Which attribute takes a `DateTime` rather than a `TimeSpan`?", "options": ["`expires-on`", "`expires-after`", "`expires-sliding`", "`vary-by-user`"], "answer": 0, "explain": "expires-on is a moment; the others are durations." },
  { "q": "With no expiry attributes, how long does `<cache>@DateTime.Now</cache>` keep its content?", "options": ["20 minutes", "30 seconds", "Until the browser closes", "Forever"], "answer": 0, "explain": "The documented default." },
  { "q": "Which attribute keeps `/home/index/11` and `/home/index/12` in separate entries?", "options": ["`vary-by-route=\"id\"`", "`vary-by-query=\"id\"`", "`vary-by-user=\"true\"`", "`vary-by-header=\"id\"`"], "answer": 0, "explain": "The id is a route value." },
  { "q": "A page shows `Hello @User.Identity.Name` inside `<cache>`. What stops one user's name appearing for another?", "options": ["`vary-by-user=\"true\"`", "`expires-sliding`", "`priority=\"High\"`", "`enabled=\"true\"`"], "answer": 0, "explain": "Slide 7." },
  { "q": "Which is not a `CacheItemPriority` value?", "options": ["Critical", "Low", "High", "NeverRemove"], "answer": 0, "explain": "Low, Normal, High, NeverRemove." },
  { "q": "An app runs on three servers behind a load balancer and uses `<cache>`. What goes wrong?", "options": ["Each server has its own memory cache, so pages can differ between requests", "The cache is shared, so it is three times faster", "Nothing; MemoryCache is distributed", "Tag Helpers stop rendering"], "answer": 0, "explain": "MemoryCache is not distributed: use sticky sessions or <distributed-cache>." },
  { "type": "tf", "q": "True or false: the `<cache>` tag appears in the HTML sent to the browser.", "answer": false, "explain": "It runs on the server; only the content is sent." },
  { "type": "match", "q": "Match each attribute to its value type or form.", "pairs": [["`expires-after`", "TimeSpan duration from caching"], ["`expires-on`", "DateTime moment"], ["`vary-by-query`", "query-string key names"], ["`priority`", "CacheItemPriority value"]], "explain": "Lesson tables." }
]
```
