using CaffeStockAPI;
using CaffeStockAPI.Data;
using CaffeStockAPI.Dtos;
using CaffeStockAPI.Endpoints;
using CaffeStockAPI.Models;
using Microsoft.AspNetCore.Identity;

var builder = WebApplication.CreateBuilder(args);
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.DefaultIgnoreCondition = System.Text.Json.Serialization.JsonIgnoreCondition.WhenWritingNull;
});
builder.Services.AddValidation();

var connString = builder.Configuration.GetConnectionString("CaffeStock");
builder.Services.AddSqlite<CaffeStockContext>(connString);
builder.Services.AddIdentityCore<IdentityUser>()
    .AddRoles<IdentityRole>()
    .AddEntityFrameworkStores<CaffeStockContext>();
var app = builder.Build();

app.MigrateDb();
await app.SeedAdminAsync();
app.MapStockEndpoints();
app.MapArticleEndpoints();

app.Run();
