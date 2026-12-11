---
title: "Coding drills: a SignalR hub and client, a Blazor form page, and a gRPC service, each written from a blank page"
minutes: 30
---

The instructor gave no hint about the coding question. These three drills cover the three heaviest topics, each a lab rewritten with new names. The weekly mocks already drill the others: output caching and Redis (week 13), the Aspire AppHost (week 9), a file-based app (week 6), an ML.NET pipeline (week 11), an xUnit class (week 12). Write each answer on paper first, then compare it with the model answer below it.

## A SignalR hub that tells every other bidder about a new bid

```quiz
[
  { "type": "free", "q": "Write a SignalR `AuctionHub` with a method `PlaceBid(string bidder, decimal amount)` that sends `\"BidPlaced\"` with both values to every client except the caller. Write the two Program.cs lines that register and map it at `/auctionHub`. Then write the JavaScript that connects, shows each update in `<ul id=\"bids\">`, starts the connection, and calls `PlaceBid` when `#bidButton` is clicked.", "model": "See the listing below.", "points": ["`public class AuctionHub : Hub`", "`await Clients.Others.SendAsync(\"BidPlaced\", bidder, amount)` (Others, not All)", "`builder.Services.AddSignalR();` before Build", "`app.MapHub<AuctionHub>(\"/auctionHub\");`", "`new signalR.HubConnectionBuilder().withUrl(\"/auctionHub\").build()`", "`connection.on(\"BidPlaced\", (bidder, amount) => ...)` adds an li", "`connection.start()` and `connection.invoke(\"PlaceBid\", bidder, amount)`"], "rows": 12, "explain": "Week 7's ChatHub with Clients.Others from slide 18." }
]
```

### Model answer: AuctionHub

```csharp
// Hubs/AuctionHub.cs
using Microsoft.AspNetCore.SignalR;

public class AuctionHub : Hub {
  public async Task PlaceBid(string bidder, decimal amount) {
    await Clients.Others.SendAsync("BidPlaced", bidder, amount);
  }
}

// Program.cs
builder.Services.AddSignalR();               // before var app = builder.Build();
app.MapHub<AuctionHub>("/auctionHub");       // after app.UseAuthorization();
```

```js
// wwwroot/js/auction.js, loaded after signalr.js
"use strict";
var connection = new signalR.HubConnectionBuilder().withUrl("/auctionHub").build();

connection.on("BidPlaced", function (bidder, amount) {
  var li = document.createElement("li");
  li.textContent = bidder + ": " + amount;     // textContent, so no HTML is run
  document.getElementById("bids").appendChild(li);
});

connection.start().catch(function (err) { return console.error(err.toString()); });

document.getElementById("bidButton").addEventListener("click", function (event) {
  var bidder = document.getElementById("bidderInput").value;
  var amount = parseFloat(document.getElementById("amountInput").value);
  connection.invoke("PlaceBid", bidder, amount)
    .catch(function (err) { return console.error(err.toString()); });
  event.preventDefault();
});
```

The names must match:

- `invoke("PlaceBid")` matches the hub's `PlaceBid` method.
- `SendAsync("BidPlaced")` matches `on("BidPlaced")`.
- With `Clients.Others`, the caller does not get its own update; `Clients.All` would include it.

## A Blazor WebAssembly page that lists and adds books

```quiz
[
  { "type": "free", "q": "A Web API at `http://localhost:5079/api/books` returns and accepts `Book { int BookId; string Title; string Author; }`, where Title and Author are [Required]. Write a Blazor WebAssembly page at `/books` that loads the books when the page loads and lists their titles, and below the list an EditForm that validates and POSTs a new book, then reloads the list.", "model": "See the listing below.", "points": ["`@page \"/books\"` and `@inject HttpClient httpClient`", "`protected override async Task OnInitializedAsync()` loads", "`GetFromJsonAsync<Book[]>(url)`", "`@if (books == null)` Loading..., else `@foreach`", "`<EditForm Model=\"@book\" OnValidSubmit=\"@HandleAdd\">` with `<DataAnnotationsValidator />`", "`<InputText @bind-Value=\"book.Title\" />` and Author", "`PostAsJsonAsync(url, book)`, then reset and reload"], "rows": 12, "explain": "Week 7's Students.razor and AddUser.razor in one page." }
]
```

### Model answer: Books.razor

```razor
@page "/books"
@inject HttpClient httpClient

<h1>Books</h1>

@if (books == null) {
  <p><em>Loading...</em></p>
} else {
  <ul>
    @foreach (var b in books) {
      <li>@b.Title by @b.Author</li>
    }
  </ul>
}

<EditForm Model="@book" OnValidSubmit="@HandleAdd">
  <DataAnnotationsValidator />
  <ValidationSummary />
  <InputText placeholder="Title"  @bind-Value="book.Title" />
  <InputText placeholder="Author" @bind-Value="book.Author" />
  <button type="submit">Add</button>
</EditForm>

@code {
  const string Url = "http://localhost:5079/api/books";
  Book[]? books;
  Book book = new Book();

  protected override async Task OnInitializedAsync() => await Load();

  async Task Load() => books = await httpClient.GetFromJsonAsync<Book[]>(Url);

  async Task HandleAdd() {
    await httpClient.PostAsJsonAsync(Url, book);
    book = new Book();          // clear the form
    await Load();
  }
}
```

- `OnValidSubmit` runs only when `[Required]` passes.
- The API must allow CORS, because the page runs on another origin.
- To go to another page after the save, `@inject NavigationManager Nav` and call `Nav.NavigateTo("/books")`.

## A gRPC product service: proto, server and client

```quiz
[
  { "type": "free", "q": "Write `products.proto` with a service `ProductRemote` that has `GetProduct` (takes a product id, returns id, name and price) and `GetAll` (takes nothing, returns a list). Write the server class that implements GetProduct from an EF context `_context.Products`, the Program.cs lines that register and map it, and a console client that prints product 7.", "model": "See the listing below.", "points": ["`syntax = \"proto3\";`, `option csharp_namespace`, `service ProductRemote { rpc ... returns ...; }`", "messages with numbered fields; `message Empty {}`; `repeated ProductModel items = 1;`", "`ProductsService : ProductRemote.ProductRemoteBase`", "`public override Task<ProductModel> GetProduct(ProductLookup request, ServerCallContext context)`", "`builder.Services.AddGrpc();` and `app.MapGrpcService<ProductsService>();`", "client: `GrpcChannel.ForAddress(...)`, `new ProductRemote.ProductRemoteClient(channel)`, `await client.GetProductAsync(...)`"], "rows": 12, "explain": "Week 10's students.proto and StudentsService with new names." }
]
```

### Model answer: products.proto, the service and the client

```proto
syntax = "proto3";
option csharp_namespace = "GrpcProductsServer";
package products;

service ProductRemote {
  rpc GetProduct (ProductLookup) returns (ProductModel);
  rpc GetAll (Empty) returns (ProductList);
}
message ProductLookup { int32 productId = 1; }
message ProductModel  { int32 productId = 1; string name = 2; double price = 3; }
message Empty {}
message ProductList   { repeated ProductModel items = 1; }
```

```csharp
// Services/ProductsService.cs (csproj: <Protobuf Include="Protos\products.proto" GrpcServices="Server" />)
public class ProductsService : ProductRemote.ProductRemoteBase {
  private readonly StoreContext _context;
  public ProductsService(StoreContext context) { _context = context; }

  public override Task<ProductModel> GetProduct(ProductLookup request,
                                                ServerCallContext context) {
    var output = new ProductModel();
    var p = _context.Products.Find(request.ProductId);
    if (p != null) {
      output.ProductId = p.ProductId;
      output.Name = p.Name;
      output.Price = p.Price;
    }
    return Task.FromResult(output);
  }
}

// Program.cs
builder.Services.AddGrpc();
app.MapGrpcService<ProductsService>();
```

```csharp
// Client Program.cs (proto copied, namespace changed, GrpcServices="Client")
using Grpc.Net.Client;
using var channel = GrpcChannel.ForAddress("http://localhost:5285");
var client = new ProductRemote.ProductRemoteClient(channel);
var reply = await client.GetProductAsync(new ProductLookup { ProductId = 7 });
Console.WriteLine($"{reply.ProductId} {reply.Name} {reply.Price}");
```

To fill `GetAll`, build a `ProductList` and call `list.Items.AddRange(...)`. A `repeated` field cannot be assigned. The client's packages are Google.Protobuf, Grpc.Net.Client and Grpc.Tools.
