export async function getStock() {
    const response = await fetch('api/stock')

    if(!response.ok) {
        throw new Error(`Loading the stock has not succeeded. (HTTP ${response.status}).`)
    }

    return response.json()
}

