using System.Security.Claims;
using CaffeStockAPI.Dtos;
using Microsoft.AspNetCore.Identity;

namespace CaffeStockAPI.Endpoints;

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/auth");

        // POST /api/auth/login
        group.MapPost("/login", async (LoginDto dto, SignInManager<IdentityUser> signInManager) =>
        {
            var result = await signInManager.PasswordSignInAsync(
                dto.Username, dto.Password, isPersistent: false, lockoutOnFailure: false);

            return result.Succeeded ? Results.NoContent() : Results.Unauthorized();
        });

        // POST /api/auth/logout
        group.MapPost("/logout", async (SignInManager<IdentityUser> signInManager) =>
        {
            await signInManager.SignOutAsync();
            return Results.NoContent();
        })
            .RequireAuthorization();

        // GET /api/auth/me
        group.MapGet("/me", (ClaimsPrincipal user) =>
            new CurrentUserDto(
                user.Identity!.Name!,
                user.FindAll(ClaimTypes.Role).Select(claim => claim.Value)
            )
        )
            .RequireAuthorization();
    }
}