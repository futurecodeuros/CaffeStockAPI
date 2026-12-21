using System.Net;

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
}