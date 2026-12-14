namespace CaffeStockAPI.Dtos;

public record StockSummaryDto(
    int Id,
    string Name,
    string Article,
    int ArticleId,
    decimal Price,
    int Quantity,
    decimal TotalPrice
);
