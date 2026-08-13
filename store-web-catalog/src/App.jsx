import { useState, useEffect } from 'react'
import './App.css'

export default function App() {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setError(true);
        setLoading(false);
      });
  }, []);

  const handleSearch = (event) => {
    const query = event.target.value;

    setSearchQuery(query);

    const filtered = products.filter((product) =>
      product.title.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredProducts(filtered);
  }

  return (
    <div>
      <h1>Product Catalog</h1>
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleSearch}
      />

      {searchQuery && (<button onClick={() => {
        setSearchQuery('');
        setFilteredProducts(products);
      }}>Clear</button>)}

      {loading && <p>Loading products...</p>}

      {error && (<p className="error message">Failed to load products</p>)}

      {!loading && !error && (
        <div>
          {filteredProducts.length > 0 ? (
            <div>
              {filteredProducts.map((product) => (
                <div key={product.id}>
                  <img src={product.image} alt={product.title} />

                  <div className="product-details">
                    <h3 className="title">{product.title}</h3>
                    <p className="category">{product.category}</p>
                    <p className="price">R{product.price}</p>
                    <p className="description">{product.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="not-found">No products found.</p>
          )}
        </div>
      )}
    </div>
  )
}

