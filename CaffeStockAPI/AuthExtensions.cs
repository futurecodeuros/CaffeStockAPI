using CaffeStockAPI.Models;
using Microsoft.AspNetCore.Identity;
using CaffeStockAPI.Data;
namespace CaffeStockAPI;

public static class AuthExtensions
{
    public static void AddCaffeStockAuth(this IServiceCollection services)
    {
        services.AddIdentityCore<IdentityUser>()
            .AddRoles<IdentityRole>()
            .AddEntityFrameworkStores<CaffeStockContext>()
            .AddSignInManager();

        services.AddAuthentication(IdentityConstants.ApplicationScheme)
            .AddIdentityCookies();
        services.AddAuthorization();

        services.ConfigureApplicationCookie(options =>
        {
            options.Cookie.SameSite = SameSiteMode.Strict;
            options.Events.OnRedirectToLogin = context =>
            {
                context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                return Task.CompletedTask;
            };
            options.Events.OnRedirectToAccessDenied = context =>
            {
                context.Response.StatusCode = StatusCodes.Status403Forbidden;
                return Task.CompletedTask;
            };
        });
    }
    public static async Task SeedAdminAsync(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();
        var userManager = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();

        foreach (var role in new[] { Roles.Admin, Roles.Worker })
        {
            if (!await roleManager.RoleExistsAsync(role))
            {
                ThrowIfFailed(await roleManager.CreateAsync(new IdentityRole(role)));
            }
        }

        var username = app.Configuration["Seed:Admin:Username"];
        var password = app.Configuration["Seed:Admin:Password"];

        if (string.IsNullOrEmpty(username) || string.IsNullOrEmpty(password))
        {
            app.Logger.LogWarning("Seed:Admin is not set, so no admin was created.");
            return;
        }

        if (await userManager.FindByNameAsync(username) is not null)
        {
            return;
        }

        var admin = new IdentityUser(username);
        ThrowIfFailed(await userManager.CreateAsync(admin, password));
        ThrowIfFailed(await userManager.AddToRoleAsync(admin, Roles.Admin));
        app.Logger.LogInformation("Admin account created.");
    }

    private static void ThrowIfFailed(IdentityResult result)
    {
        if (!result.Succeeded)
        {
            throw new InvalidOperationException(
                string.Join(" ", result.Errors.Select(error => error.Description)));
        }
    }
}