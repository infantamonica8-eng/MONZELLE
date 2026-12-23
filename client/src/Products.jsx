import { useState } from 'react';
function Products() {
    const [cartCount, setCartCount] = useState(0);
  const products = [
    { name: "Hydrating Face Serum", price: "₹499", category: "Skincare", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500" },
    { name: "Luxury Lipstick", price: "₹399", category: "Makeup", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500" },
    { name: "Glow Face Cream", price: "₹599", category: "Skincare", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
    { name: "Beauty Perfume", price: "₹799", category: "Fragrance", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500" },
    { name: "Vitamin C Face Serum", price: "₹549", category: "Skincare", image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=500" },
    { name: "Rose Face Toner", price: "₹349", category: "Skincare", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500" },
    { name: "Matte Lip Gloss", price: "₹299", category: "Makeup", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500" },
    { name: "Luxury Face Moisturizer", price: "₹699", category: "Skincare", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
    { name: "Floral Body Mist", price: "₹499", category: "Fragrance", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500" },
    { name: "Hair Nourishing Oil", price: "₹399",  category: "Haircare", image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500" },
];

  return (
    <section className="product-section">
      <p>🛍 Cart Items: {cartCount}</p>
      <h2>Our Best Sellers</h2>
      <p>Discover your everyday beauty essentials.</p>

      <div className="product-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.image} alt={product.name} />
            <p className="product-category">{product.category}</p>
            <h3>{product.name}</h3>
            <p className="product-price">{product.price}</p>
            <button onClick={() => setCartCount(cartCount + 1)}>
  Add to Cart
</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
