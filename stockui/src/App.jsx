import { useEffect, useState } from 'react';
import { getStock } from './api/stock.js';
import { postStock } from './api/stock.js';
import './App.css';


function App() {
  const [stock, setStock] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStock() {
      console.log('The page has loaded!');
      setError('');

      try {
        const data = await getStock();
        setStock(data);
      } catch (err) {
        setError(err.message);
      }
    }

    loadStock();
  }, []); 

  async function handleAddStock(event) {
    event.preventDefault()

    const fields = new FormData(event.currentTarget)
    const newStock = {
        articleId: Number(fields.get('articleId')),
        quantity: Number(fields.get('quantity')),
        price: Number(fields.get('price')),
        name: String(fields.get('name'))
    }

    try {
        await postStock(newStock)
        setShowAddForm(false)
       const updatedStock = await getStock()
setStock(updatedStock)
    } catch (error) {
        setError(error.message)
    }
}

  return (
    <>
      <section id="center">
        <div className="hero"></div>
        <div>
          <h1 className="naslov">Welcome to Caffe Stock</h1>

        
          {error && <p style={{ color: 'red' }}>Error: {error}</p>}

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
                  </tr>
                </thead>
                <tbody>
                  {stock.map((item) => (
                   
                   <tr key={item.id}>
                
                      <td >{item.name}</td> 
                      <td>{item.article}</td>
                      <td>{item.quantity}</td>
                      <td>{item.price}</td>
                      <td>{item.totalPrice}</td>
                   <button className='trash' alt="trash icon">
                    <img src="change.svg" alt="change icon" className='trashicon'></img>
                   </button>
                   <button className='trash' alt="trash icon">
                    <img src="delete.svg" alt="trash icon" className='trashicon'></img>
                   </button>
                    </tr>
                  )  
                  )
                  }
                </tbody>
              </table>
              
            )}
          </div>
        <button 
          type="button"
            aria-label="Add stock"
              onClick={() => setShowAddForm(true)}
                >    +       </button>
                        {showAddForm && 
                <form onSubmit={handleAddStock}>
                  <label>Article ID
                    <input name="articleId" type="number" required />
                  </label>

                  <label>
                    Quantity 
                    <input name='quantity' type='number' step="any" required />
                  </label>
<label>
                    Price 
                    <input name='price' type='number' step="any" required />
                  </label>
                  <label>
                    Name 
                    <input name='name' type='text' required />
                  </label>
                  <button type="submit">Save</button>
                </form>
                        }
        </div>
      </section>

      <div className="ticks"></div>
    </>
  );
}

export default App;
