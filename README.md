# CaffeStock API

I work behind a bar, and counting stock is part of my job. I built CaffeStock to keep track of what’s on the shelf, how much is left and what it’s worth.

![CaffeStock stock list](screenshots/01-stock-list.png)

## Features

- See all stock with its article type, quantity, price and total value
- Add stock and pick the article type from a dropdown
- Edit stock in a form that opens with the item’s current values
- Delete stock
- The API calculates the total value of every entry

| Adding stock | Editing stock |
| --- | --- |
| ![Add stock form](screenshots/02-add-form.png) | ![Edit stock form](screenshots/03-edit-form.png) |

**Tech stack:** C#, ASP.NET Core Minimal APIs, Entity Framework Core, SQLite, React, Vite

## Requirements

Install the .NET 10 SDK. The API uses ASP.NET Core Minimal APIs and Entity Framework Core with SQLite. The first run restores the packages automatically. There’s no separate database server to set up.

## Run locally

```sh
git clone https://github.com/futurecodeuros/CaffeStockAPI.git
cd CaffeStockAPI/CaffeStockAPI
dotnet run --launch-profile http
```

The application applies database migrations on startup and stores inventory in `CaffeStock.db`. Open [the stock list](http://localhost:5081/api/stock) to see the current inventory as JSON.

## React frontend

I'm building the stock UI with React and Vite in [`stockui`](./stockui). The UI gets its data from the API, so start the API first (see [Run locally](#run-locally)) and keep it running. With Node.js installed, open a second terminal and run these commands from the repository root.

```sh
cd stockui
npm ci
npm run dev
```

Open the local URL printed by Vite. Vite forwards every request under `/api` to the API at `http://localhost:5081`.

## API routes

| Resource | List or create | Read, update or delete one |
| --- | --- | --- |
| Stock entries | `GET /api/stock` · `POST /api/stock` | `GET`, `PUT`, `DELETE` at `/api/stock/{id}` |
| Article types | `GET /api/article` · `POST /api/article` | `GET`, `PUT`, `DELETE` at `/api/article/{id}` |

## Updating a stock count

Say you count eight bags of espresso beans at the end of a shift. In the UI, click the edit button on that row, change the quantity and save. The UI sends this request to the API, and you can also send it yourself. Use the IDs from your own database when trying it.

```http
PUT http://localhost:5081/api/stock/7
Content-Type: application/json

{
  "name": "Colombian Supremo 1kg",
  "articleId": 3,
  "price": 35.00,
  "quantity": 8
}
```

The ID in the URL picks the stock entry. Keep its current `articleId` when updating the count, or use a different one to change the type.
