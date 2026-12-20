
import "./Cart.css";

function Cart({ cart, updateQuantity, removeFromCart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <h1>Your Cart 🛒</h1>
        <p>Your cart is empty!</p>
        <a href="/laptops">Explore Laptops</a>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart 🛒</h1>
      <p className="cart-subtitle">
        Review your selected laptops.
      </p>

      {cart.map((item, index) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div className="cart-product-info">
            <h3>{item.name}</h3>
            <p>{item.category} Laptop</p>
            <h4>₹{item.price.toLocaleString("en-IN")}</h4>
          </div>

          <div className="quantity-controls">
            <button onClick={() => updateQuantity(index, -1)}>
              −
            </button>

            <span>{item.quantity}</span>

            <button onClick={() => updateQuantity(index, 1)}>
              +
            </button>
          </div>

          <button
            className="remove-btn"
            onClick={() => removeFromCart(index)}
          >
            Remove
          </button>
        </div>
      ))}

      <div className="cart-total">
        <p>Total Amount</p>
        <h2>₹{total.toLocaleString("en-IN")}</h2>
      </div>

      <button
        className="checkout-btn"
        onClick={() =>
          alert("Thank you for choosing VOLTIX! Checkout is a demo.")
        }
      >
        Proceed to Checkout →
      </button>
    </div>
  );
}

export default Cart;
