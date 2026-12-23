import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [serverStatus, setServerStatus] = useState('Checking...')
  const [apiProducts, setApiProducts] = useState([])

useEffect(() => {
  fetch('http://localhost:5000/api/products')
    .then(response => response.json())
    .then(data => setApiProducts(data))
    .catch(error => console.log('Products API error:', error))
}, [])
useEffect(() => {
  fetch('http://localhost:5000/api/health')
    .then(response => response.json())
    .then(data => setServerStatus(data.message))
    .catch(() => setServerStatus('Backend not connected'))
}, [])
  const [cart, setCart] = useState({})
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [wishlist, setWishlist] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const localProducts = [
  {
    id: 1,
    name: 'Makeup Kit',
    price: 999,
    category: 'Makeup',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400'
  },
  {
    id: 2,
    name: 'Skincare Set',
    price: 799,
    category: 'Skincare',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'
  },
  {
    id: 3,
    name: 'Luxury Lipstick',
    price: 499,
    category: 'Lip Care',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400'
  },
  {
  id: 4,
  name: 'Face Serum',
  price: 599,
  category: 'Skincare',
  image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500'
  },
  {
  id: 5,
  name: 'Makeup Brushes',
  price: 699,
  category: 'Makeup',
  image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500'
  },
  {
  id: 6,
  name: 'Lip Gloss',
  price: 399,
  category: 'Lip Care',
  image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500'
  },
  {
  id: 7,
  name: 'Face Cream',
  price: 549,
  category: 'Skincare',
  image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500'
  },
  {
  id: 8,
  name: 'Eye Shadow Palette',
  price: 899,
  category: 'Makeup',
  image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500'
  },
  {
  id: 9,
  name: 'Lip Balm',
  price: 199,
  category: 'Lip Care',
  image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500'
  },
  {
  id: 10,
  name: 'Sunscreen',
  price: 449,
  category: 'Skincare',
  image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500'
  }
  ]
  const products = localProducts.map(localProduct => {
  const apiProduct = apiProducts.find(
    product => product.id === localProduct.id
  )

  return apiProduct
    ? {
        ...localProduct,
        ...apiProduct,
        image: apiProduct.image || localProduct.image
      }
    : localProduct
})
  const addToCart = (id) => {
    setCart({ ...cart, [id]: (cart[id] || 0) + 1 })
  }
  const toggleWishlist = (id) => {
  setWishlist((prev) =>
    prev.includes(id)
      ? prev.filter((item) => item !== id)
      : [...prev, id]
  )
}
  const increase = (id) => {
    addToCart(id)
  }

  const decrease = (id) => {
    setCart({ ...cart, [id]: Math.max(0, (cart[id] || 0) - 1) })
  }

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0)

  return (
    <div className="app">

      <div className="server-status">
        Backend: {serverStatus}
      </div>

      <header className="navbar">
        <h1>MONZELLE</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
       className="cart-btn"
       onClick={() => document.getElementById('cart').scrollIntoView()}
>
        Cart ({totalItems})
       </button>
      </header>

      <section className="hero">
        <h2>Discover Your Glow.</h2>
        <p>Define Your Beauty.</p>
        <button onClick={() => document.getElementById('products').scrollIntoView()}>
          Shop Now
        </button>
      </section>

      <section className="products" id="products">
        <h2>Our Best Sellers</h2>
        <p>Explore our beauty collection</p>
                <div className="categories">
          {['All', 'Makeup', 'Skincare', 'Lip Care'].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? 'active-category' : ''}
            >
              {item}
            </button>
          ))}
        </div>
                <input
          type="text"
          placeholder="Search beauty products..."
          className="search-box"
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="product-container">
                    {products
            .filter((product) =>
  product.name.toLowerCase().includes(search.toLowerCase()) &&
  (category === 'All' || product.category === category)
)
            .map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <button onClick={() => setSelectedProduct(product)}>
                 View Details
              </button>
              <button onClick={() => toggleWishlist(product.id)}>
                 {wishlist.includes(product.id) ? '❤️ Wishlisted' : '♡ Add to Wishlist'}
              </button>
              <p>₹{product.price}</p>

              <div className="quantity">
                <button onClick={() => decrease(product.id)}>-</button>
                <span>{cart[product.id] || 0}</span>
                <button onClick={() => increase(product.id)}>+</button>
              </div>

              <button onClick={() => addToCart(product.id)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
            </section>
            {selectedProduct && (
        <div className="product-details-overlay">
          <div className="product-details">
            <button
              className="close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <h2>{selectedProduct.name}</h2>

            <p>Category: {selectedProduct.category}</p>

            <h3>Price: ₹{selectedProduct.price}</h3>

            <button onClick={() => addToCart(selectedProduct.id)}>
              Add to Cart
            </button>
          </div>
        </div>
      )}            
      <section className="cart-section" id="cart">
        <h2>Your Shopping Cart</h2>

        {totalItems === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {products.map((product) => (
              cart[product.id] > 0 && (
                <div className="cart-item" key={product.id}>
                  <p>{product.name} × {cart[product.id]}</p>
                  <p>₹{product.price * cart[product.id]}</p>
                </div>
              )
            ))}

            <h3>
              Total: ₹{products.reduce(
                (total, product) =>
                  total + product.price * (cart[product.id] || 0),
                0
              )}
            </h3>
          </>
        )}
      </section>
            <section className="wishlist-section" id="wishlist">
        <h2>My Wishlist ❤️</h2>

        {wishlist.length === 0 ? (
          <p>Your wishlist is empty.</p>
        ) : (
          <div className="product-container">
            {products
              .filter((product) => wishlist.includes(product.id))
              .map((product) => (
                <div className="product-card" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p>₹{product.price}</p>

                  <button onClick={() => addToCart(product.id)}>
                    Add to Cart
                  </button>

                  <button onClick={() => toggleWishlist(product.id)}>
                    Remove ❤️
                  </button>
                </div>
              ))}
          </div>
        )}
      </section>
      <footer id="contact">
        <h2>MONZELLE</h2>
        <p>Discover Your Glow. Define Your Beauty.</p>
      </footer>
    </div>
  )
}

export default App
