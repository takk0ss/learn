---
title: "The Redis lab: redis-cli commands, AddStackExchangeRedisCache, IDistributedCache and a cache-aside GameService"
minutes: 15
---

## Run Redis in Docker and talk to it with redis-cli

The lab starts a Redis container on its default port, **6379**, then opens the command-line client inside it:

```bash
docker run --name redis -d -p 6379:6379 redis   # start the server
docker exec -it redis sh                         # shell inside the container
redis-cli                                        # the Redis client
```

Five commands, with the replies the script records:

```bash
SET name "Micky Mouse"      # OK: store a string
GET name                    # "Micky Mouse"
DEL name                    # (integer) 1, one key removed
GET name                    # (nil), the key is gone
SETEX destination 10 "Tokyo"  # store with a 10-second expiry
TTL destination             # (integer) 3, seconds left
```

`SETEX key seconds value` sets a value and its **TTL** (time to live) together. After 10 seconds `GET destination` returns `(nil)` without anyone deleting it. `DEL` returns how many keys it removed, so `DEL` on a missing key returns `(integer) 0`. Ctrl-C then `exit` leaves redis-cli. **Redis Insight** is the free GUI for browsing keys.

## Register Redis as the app's distributed cache

```bash
dotnet add package Microsoft.Extensions.Caching.StackExchangeRedis
```

```csharp
// Program.cs
builder.Services.AddStackExchangeRedisCache(options => {
  options.Configuration = "localhost";            // the Docker container
  options.ConfigurationOptions = new StackExchange.Redis.ConfigurationOptions() {
    AbortOnConnectFail = true,                    // fail fast if Redis is down
    EndPoints = { options.Configuration }
  };
});
```

For Azure Cache for Redis, the script parses a connection string with `ConfigurationOptions.Parse(...)` instead; that string is a secret and belongs in configuration, not in code.

`AddStackExchangeRedisCache` registers **`IDistributedCache`**. Code depends on that interface, so swapping Redis for another distributed cache changes only Program.cs.

## IDistributedCache stores bytes; extensions add JSON

`IDistributedCache` reads and writes `byte[]`. The lab's `DistributedCacheExtensions` class adds three typed methods:

| Method | Does |
|---|---|
| `SetAsync<T>(key, value)` | serializes `value` to JSON, then UTF-8 bytes, and stores it. Default: **30-minute sliding, 1-hour absolute** expiry |
| `TryGetValue<T>(key, out value)` | reads the bytes; if found, deserializes into `value` and returns `true`, otherwise `false` |
| `GetOrSetAsync<T>(key, task, options)` | returns the cached value if found; otherwise runs `task`, stores its result, and returns it |

```csharp
public static async Task<T?> GetOrSetAsync<T>(this IDistributedCache cache,
    string key, Func<Task<T>> task, DistributedCacheEntryOptions? options = null) {
  if (options == null) {               // default: 30 min sliding, 1 h absolute
    options = new DistributedCacheEntryOptions()
      .SetSlidingExpiration(TimeSpan.FromMinutes(30))
      .SetAbsoluteExpiration(TimeSpan.FromHours(1));
  }
  if (cache.TryGetValue(key, out T? value) && value is not null)
    return value;                      // hit
  value = await task();                // miss: run the database query
  if (value is not null)
    await cache.SetAsync<T>(key, value, options);
  return value;
}
```

`GetOrSetAsync` is slide 8's cache-aside flowchart in one method.

## Sliding and absolute expiry work together

The service uses `SetAbsoluteExpiration(TimeSpan.FromMinutes(20))` and `SetSlidingExpiration(TimeSpan.FromMinutes(2))`:

- **sliding**: the entry dies after 2 minutes **without a read**; each read restarts the 2 minutes;
- **absolute**: the entry dies 20 minutes after it was written, however often it is read.

Example: the entry is written at 10:00 and read every minute. Sliding alone would keep it forever. The absolute limit removes it at 10:20, so the data is never more than 20 minutes old.

## GameService: one key per query, removed on change

```csharp
public async Task<List<Game>> GetByCountry(string country) {
  var cacheKey = $"games:country:{country}";        // one entry per country
  var cacheOptions = new DistributedCacheEntryOptions()
      .SetAbsoluteExpiration(TimeSpan.FromMinutes(20))
      .SetSlidingExpiration(TimeSpan.FromMinutes(2));
  var games = await cache.GetOrSetAsync(cacheKey,
      async () => await context.Games
          .Where(t => t.Country!.ToLower() == country.ToLower())
          .ToListAsync(),                             // runs only on a miss
      cacheOptions);
  return games!;
}

public async Task Add(Game game) {
  await context.Games.AddAsync(game);
  await context.SaveChangesAsync();
  cache.Remove("games");                  // invalidate the full list
}
```

The service takes `ApplicationDbContext`, `IDistributedCache` and `ILogger` by constructor injection and is registered with `builder.Services.AddScoped<GameService>();`. Its keys follow a `type:field:value` pattern: `games`, `game:{id}`, `games:country:{country}`, `games:continent:{continent}`, `games:gender:{gender}`, `games:bycontinent`.

The endpoints call it:

```csharp
app.MapGet("/api/games/country/{country}",
  async (string country, GameService _gs) => await _gs.GetByCountry(country));
```

`Add` removes `"games"` so the next `GetAll` reads the new row from the database. The first call to `/api/games/count/continent` logs `**** cache miss. fetching data for key: games:bycontinent from database.`; the second logs only `fetching data ... from cache.`

```quiz
[
  { "q": "Which redis-cli command stores a value that expires after 10 seconds?", "options": ["`SETEX destination 10 \"Tokyo\"`", "`SET destination \"Tokyo\" 10`", "`EXPIRE \"Tokyo\" 10`", "`TTL destination 10`"], "answer": 0, "explain": "SETEX key seconds value." },
  { "q": "`TTL destination` returns `(integer) 3`. What does that mean?", "options": ["The key expires in 3 seconds", "The key was read 3 times", "3 keys match", "The key is 3 bytes"], "answer": 0, "explain": "TTL is the time left." },
  { "q": "After `DEL name`, what does `GET name` return?", "options": ["`(nil)`", "`\"\"`", "`(integer) 0`", "An error"], "answer": 0, "explain": "The lab script." },
  { "q": "Which NuGet package adds Redis as an ASP.NET Core distributed cache?", "options": ["Microsoft.Extensions.Caching.StackExchangeRedis", "Microsoft.AspNetCore.OutputCaching", "Microsoft.Extensions.Caching.Memory", "StackExchange.Cache"], "answer": 0, "explain": "Then `AddStackExchangeRedisCache`." },
  { "q": "Which interface does the GameService inject to use Redis?", "options": ["`IDistributedCache`", "`IMemoryCache`", "`IOutputCacheStore`", "`IRedisClient`"], "answer": 0, "explain": "AddStackExchangeRedisCache registers IDistributedCache." },
  { "q": "What does `GetOrSetAsync` do on a cache miss?", "options": ["Runs the task, stores its result, and returns it", "Returns null", "Throws KeyNotFoundException", "Waits for Redis to load the data"], "answer": 0, "explain": "Cache-aside in one method." },
  { "q": "Why does `Add` call `cache.Remove(\"games\")`?", "options": ["So the next GetAll does not return a list missing the new game", "To free Redis memory", "Because Redis cannot store lists", "To reset the sliding timer"], "answer": 0, "explain": "Invalidation after a write." },
  { "q": "An entry has 2-minute sliding and 20-minute absolute expiry, written at 10:00 and read every minute. When is it removed?", "options": ["10:20", "10:02", "Never", "10:22"], "answer": 0, "explain": "Reads keep the sliding window alive; the absolute limit still applies." },
  { "type": "match", "q": "Match each key to the GameService method that uses it.", "pairs": [["`games`", "GetAll"], ["`game:{id}`", "Get"], ["`games:country:{country}`", "GetByCountry"], ["`games:bycontinent`", "GetGamesByContinent"]], "explain": "The lab's GameService." }
]
```
