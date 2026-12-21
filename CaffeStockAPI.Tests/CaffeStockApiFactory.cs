using CaffeStockAPI.Data;
using CaffeStockAPI.Models;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Data.Sqlite;

namespace CaffeStockAPI.Tests;

public class CaffeStockApiFactory : WebApplicationFactory<Program>
{
    private readonly string _dbFileName = $"test_{Guid.NewGuid()}.db";

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseSetting("ConnectionStrings:CaffeStock", $"Data Source={_dbFileName}");
    }

    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);
        SqliteConnection.ClearAllPools();
        File.Delete(_dbFileName);
    }
}