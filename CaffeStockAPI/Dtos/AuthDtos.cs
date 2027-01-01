using System.ComponentModel.DataAnnotations;

namespace CaffeStockAPI.Dtos;

public record LoginDto(
    [Required] string Username,
    [Required] string Password
);

public record CurrentUserDto(
    string Username,
    IEnumerable<string> Roles
);