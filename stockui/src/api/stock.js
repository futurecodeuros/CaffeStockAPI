export async function getStock() {
    const response = await fetch('/api/stock')

    if(!response.ok) {
        throw new Error(`Loading the stock has not succeeded. (HTTP ${response.status}).`)
    }

    return response.json()
}
export async function getArticles() {
    const response = await fetch('/api/article')

    if(!response.ok) {
        throw new Error(`Loading the stock has not succeeded. (HTTP ${response.status}).`)
    }

    return response.json()
}

export async function postStock(newStock) {
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newStock)
    }
    const request = await fetch(
        '/api/stock', options
    )
        if(!request.ok) {
            throw new Error(`Sending the stock request has failed. (HTTP ${request.status}).`)
        }
    return request.json()
}

export async function deleteStock(id) {
  const response = await fetch(`/api/stock/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Removing the stock has failed. (HTTP ${response.status})`);
  }
}