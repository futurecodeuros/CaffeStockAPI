export async function getStock() {
  const response = await fetch("/api/stock");

  if (!response.ok) {
    throw new Error(
      `Loading the stock has not succeeded. (HTTP ${response.status}).`,
    );
  }

  return response.json();
}
export async function getArticles() {
  const response = await fetch("/api/article");

  if (!response.ok) {
    throw new Error(
      `Loading the articles has not succeeded. (HTTP ${response.status}).`,
    );
  }

  return response.json();
}

export async function postStock(newStock) {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newStock),
  };
  const response = await fetch("/api/stock", options);
  if (!response.ok) {
    throw new Error(
      `Sending the stock request has failed. (HTTP ${response.status}).`,
    );
  }
  return response.json();
}

export async function postArticle(newArticle) {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newArticle),
  };
  const response = await fetch("/api/article", options);
  if (!response.ok) {
    throw new Error(
      `Sending the article request has failed. (HTTP ${response.status}.)`,
    );
  }
  return response.json();
}

export async function deleteStock(id) {
  const response = await fetch(`/api/stock/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Removing the stock has failed. (HTTP ${response.status})`);
  }
}

export async function putStock(id, updatedStock) {
  const response = await fetch(`/api/stock/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedStock),
  });

  if (!response.ok) {
    throw new Error(`Updating the stock has failed. (HTTP ${response.status})`);
  }
}
