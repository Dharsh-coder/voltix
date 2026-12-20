
import { useState } from "react";
import "./Laptops.css";

const products = [
  {
    id: 1,
    name: "Voltix Phantom X",
    category: "Gaming",
    price: 89999,
    processor: "Intel Core i7",
    ram: "16GB DDR5",
    storage: "1TB SSD",
    graphics: "NVIDIA RTX Graphics",
    display: '15.6" FHD',
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800",
    description: "Designed for powerful gaming and high-performance tasks."
  },
  {
    id: 2,
    name: "Voltix Air Pro",
    category: "Business",
    price: 64999,
    processor: "Intel Core i5",
    ram: "16GB DDR4",
    storage: "512GB SSD",
    graphics: "Intel Iris Xe",
    display: '14" FHD',
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
    description: "A sleek and lightweight laptop for everyday productivity."
  },
  {
    id: 3,
    name: "Voltix Neo 14",
    category: "Student",
    price: 49999,
    processor: "AMD Ryzen 5",
    ram: "8GB DDR4",
    storage: "512GB SSD",
    graphics: "AMD Radeon Graphics",
    display: '14" FHD',
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800",
    description: "An affordable everyday companion for students and learners."
  }
];

function Laptops({ onAddToCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="laptops-page">

      <div className="laptops-heading">
        <p>OUR COLLECTION</p>
        <h1>Find Your <span>Perfect Laptop.</span></h1>
        <h4>Performance meets style. Choose your next machine.</h4>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>

            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <span className="product-category">
                {product.category}
              </span>
            </div>

            <div className="product-info">
              <h2>{product.name}</h2>
              <p>{product.description}</p>

              <div className="spec-list">
                <span>⚡ {product.processor}</span>
                <span>💾 {product.ram}</span>
                <span>📦 {product.storage}</span>
              </div>

              <div className="product-bottom">
                <h3>₹{product.price.toLocaleString("en-IN")}</h3>
                <button
                  className="details-btn"
                  onClick={() => setSelectedProduct(product)}
                >
                  View Details
                </button>
              </div>

              <button
                className="add-cart-btn"
                onClick={() => onAddToCart(product)}
              >
                + Add to Cart
              </button>
            </div>

          </div>
        ))}
      </div>

      {selectedProduct && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="modal-info">
              <p className="modal-category">
                {selectedProduct.category} EDITION
              </p>

              <h2>{selectedProduct.name}</h2>
              <h3>₹{selectedProduct.price.toLocaleString("en-IN")}</h3>

              <p>{selectedProduct.description}</p>

              <div className="modal-specs">
                <p><strong>Processor:</strong> {selectedProduct.processor}</p>
                <p><strong>RAM:</strong> {selectedProduct.ram}</p>
                <p><strong>Storage:</strong> {selectedProduct.storage}</p>
                <p><strong>Graphics:</strong> {selectedProduct.graphics}</p>
                <p><strong>Display:</strong> {selectedProduct.display}</p>
              </div>

              <button
                className="add-cart-btn"
                onClick={() => {
                  onAddToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                + Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Laptops;
