using CaffeStockAPI.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
namespace CaffeStockAPI.Data;

public class CaffeStockContext(DbContextOptions<CaffeStockContext> options)
    : IdentityDbContext<IdentityUser>(options)
{
    public DbSet<CaffeStock> CaffeStocks => Set<CaffeStock>();

    public DbSet<Article> Articles => Set<Article>();
}
