using System.Net;
using System.Net.Http.Json;
using CaffeStockAPI.Dtos;
namespace CaffeStockAPI.Tests;

public class StockEndpointsTests : IClassFixture<CaffeStockApiFactory>
{
    private readonly HttpClient _client;

    public StockEndpointsTests(CaffeStockApiFactory factory)
    {
        _client = factory.CreateClient();
    }

    [Fact]
    public async Task GetAllStock_ReturnsOk() // get /stock returns ok test passed!!
    {
        var response = await _client.GetAsync("/api/stock");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }
    [Fact]
    public async Task GetStockByNonExistingId_ReturnsNotFound()
    {
        var response = await _client.GetAsync("/api/stock/9999");

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]

    public async Task PostStock_ReturnsCreated()
    {
        var articleResponse = await _client.PostAsJsonAsync("/api/article", new ArticleDto("Coffee"));
        var article = await articleResponse.Content.ReadFromJsonAsync<ArticleSummaryDto>();
        var newStock = new CreateStockDto("Test Stock", article!.Id, 10, 5);


        var response = await _client.PostAsJsonAsync("/api/stock", newStock);
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);

    }
}