import { useEffect, useState } from "react";
import "./App.css";
import {
  getArticles,
  postStock,
  deleteStock,
  getStock,
  putStock,
  postArticle,
} from "./api/stock.js";

function App() {
  const [stock, setStock] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showArticle, setShowArticle] = useState(false);
  const [error, setError] = useState("");
  const [articles, setArticles] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    // GET METHOD
    async function loadStock() {
      setError("");

      try {
        const data = await getStock();
        setStock(data);
      } catch (err) {
        setError(err.message);
      }
    }
    async function loadArticles() {
      setError("");

      try {
        const data = await getArticles();
        setArticles(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadArticles();
    loadStock();
  }, []);

  async function handleAddStock(event) {
    // POST METHOD
    event.preventDefault();
    setError("");
    const fields = new FormData(event.currentTarget);
    const newStock = {
      articleId: Number(fields.get("articleId")),
      quantity: Number(fields.get("quantity")),
      price: Number(fields.get("price")),
      name: String(fields.get("name")),
    };

    try {
      await postStock(newStock);
      setShowAddForm(false);
      const updatedStock = await getStock();
      setStock(updatedStock);
    } catch (error) {
      setError(error.message);
    }
  }
  async function handleAddArticle(event) {
    event.preventDefault();
    setError("");
    const fields = new FormData(event.currentTarget);
    const newArticle = {
      name: String(fields.get("name")),
    };

    try {
      await postArticle(newArticle);
      setShowArticle(false);
      const updatedArticle = await getArticles();
      setArticles(updatedArticle);
    } catch (error) {
      setError(error.message);
    }
  } // POST ARTICLE
  async function handleUpdateStock(event) {
    // PUT METHOD
    event.preventDefault();
    setError("");

    const fields = new FormData(event.currentTarget);
    const updatedStock = {
      articleId: Number(fields.get("articleId")),
      quantity: Number(fields.get("quantity")),
      price: Number(fields.get("price")),
      name: String(fields.get("name")),
    };

    try {
      await putStock(editingItem.id, updatedStock);
      setEditingItem(null);
      const freshStock = await getStock();
      setStock(freshStock);
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDeleteStock(id) {
    // DELETE METHOD
    setError("");

    try {
      await deleteStock(id); // sending http request
      setStock(function (currentStock) {
        const itemsLeft = currentStock.filter(function (item) {
          // FILTERING REMAINING ITEMS BY ID THATS BEEN DELETED .
          return item.id !== id;
        });

        return itemsLeft;
      });
    } catch (error) {
      setError(error.message);
    }
  }
  return (
    <>
      <section id="center">
        <div>
          <h1 className="naslov">What's on the shelf?</h1>

          {error && (
            <p style={{ color: "red" }}>Something went wrong: {error}</p>
          )}

          <div className="tabela">
            {stock?.length > 0 && (
              <table>
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Type of article</th>
                    <th scope="col">Quantity</th>
                    <th scope="col">Price</th>
                    <th scope="col">Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {stock.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.article}</td>
                      <td>{item.quantity}</td>
                      <td>{item.price.toFixed(2)} €</td>
                      <td>{item.totalPrice.toFixed(2)} € </td>
                      <td>
                        {" "}
                        <button
                          onClick={() => handleDeleteStock(item.id)}
                          className="trash"
                          aria-label="Delete"
                        >
                          <img
                            src="delete.svg"
                            alt="trash icon"
                            className="trashicon"
                          ></img>
                        </button>
                        <button
                          onClick={() => {
                            setEditingItem(item);
                            setShowAddForm(false);
                            setShowArticle(false);
                          }}
                          type="button"
                          aria-label="Edit"
                          className="trash"
                        >
                          <img
                            src="change.svg"
                            alt="change icon"
                            className="trashicon"
                          ></img>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div>
            {" "}
            {editingItem && ( // show the form for updating
              <form
                onSubmit={handleUpdateStock}
                className="formo"
                key={editingItem.id}
              >
                <h2>Change stock..</h2>
                <label>
                  Article
                  <select
                    className="formField"
                    name="articleId"
                    required
                    defaultValue={editingItem.articleId}
                  >
                    <option value="">Choose..</option>
                    {articles.map((article) => (
                      <option key={article.id} value={article.id}>
                        {article.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Quantity
                  <input
                    className="formField"
                    name="quantity"
                    type="number"
                    required
                    defaultValue={editingItem.quantity}
                  />
                </label>
                <label>
                  Price
                  <input
                    className="formField"
                    name="price"
                    type="number"
                    step="any"
                    required
                    defaultValue={editingItem.price}
                  />
                </label>
                <label>
                  Name
                  <input
                    className="formField"
                    name="name"
                    type="text"
                    required
                    defaultValue={editingItem.name}
                  />
                </label>
                <button type="submit" className="submitter">
                  Save
                </button>
                <button
                  onClick={() => setEditingItem(null)}
                  type="button"
                  className="submitter"
                >
                  Cancel
                </button>
              </form>
            )}{" "}
          </div>
          <button
            className="addbuttons"
            type="button"
            aria-label="Add stock"
            onClick={() => {
              setShowAddForm(true);
              setEditingItem(null);
              setShowArticle(false);
            }}
          >
            Add item
          </button>

          <button
            className="addbuttons"
            type="button"
            aria-label="Add Article"
            onClick={() => {
              setShowArticle(true);
              setEditingItem(null);
              setShowAddForm(false);
            }}
          >
            New Article
          </button>
          {showArticle && (
            <form onSubmit={handleAddArticle} className="formo">
              <label>
                Article Name
                <input
                  className="formField"
                  name="name"
                  type="text"
                  required
                  maxLength={50}
                />
              </label>
              <button type="submit" className="submitter">
                Save
              </button>
              <button
                onClick={() => setShowArticle(false)}
                type="button"
                className="submitter"
              >
                Cancel
              </button>
            </form>
          )}
          {showAddForm && (
            <form onSubmit={handleAddStock} className="formo">
              <label>
                Article
                <select className="formField" name="articleId" required>
                  <option value="">Choose..</option>
                  {articles.map((article) => (
                    <option key={article.id} value={article.id}>
                      {article.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Quantity
                <input
                  className="formField"
                  name="quantity"
                  type="number"
                  required
                />
              </label>
              <label>
                Price
                <input
                  className="formField"
                  name="price"
                  type="number"
                  step="any"
                  required
                />
              </label>
              <label>
                Name
                <input className="formField" name="name" type="text" required />
              </label>
              <button type="submit" className="submitter">
                Save
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                type="button"
                className="submitter"
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

export default App;
