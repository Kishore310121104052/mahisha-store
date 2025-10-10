import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";
import emptyImg from "../assets/empty-cart.png";

function Cart() {
  const navigate = useNavigate();

  // start with empty cart
  const [items, setItems] = useState([]);

  const incrementQty = (id) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it))
    );
  };

  const decrementQty = (id) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, qty: Math.max(1, it.qty - 1) } : it
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, it) => sum + it.qty, 0);
  const subtotal = items.reduce((sum, it) => sum + it.qty * it.price, 0);
  const totalOriginal = items.reduce(
    (sum, it) => sum + it.qty * it.originalPrice,
    0
  );
  const discount = Math.round((totalOriginal - subtotal) * 100) / 100;

  // Empty cart view
  if (!items || items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-header">
          <h2>Cart (0)</h2>
        </div>

        <div className="empty-cart">
          <img src={emptyImg} alt="Empty Cart" />
          <h3>Your cart is empty</h3>
          <button
            className="continue-btn outline"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // Filled cart view
  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>Cart ({totalItems})</h2>
        <button className="clear-btn" onClick={clearCart}>
          Clear
        </button>
      </div>

      <div className="cart-main-box">
        {/* Left: product list + continue shopping */}
        <div className="cart-items-area">
          {items.map((item) => (
            <div className="cart-product-box" key={item.id}>
              <div className="product-left">
                <img src={item.img} alt={item.title} />
                <div className="prod-info">
                  <div className="prod-title">{item.title}</div>
                  <div className="prod-size">{item.size}</div>
                </div>
              </div>

              <div className="product-price">
                <div className="current-price">
                  ₹ {item.price.toFixed(2)}
                </div>
                <div className="original-price">
                  ₹ {item.originalPrice.toFixed(2)}
                </div>
              </div>

              <div className="product-qty">
                <button
                  className="qty-btn"
                  onClick={() => decrementQty(item.id)}
                >
                  −
                </button>
                <div className="qty-count">{item.qty}</div>
                <button
                  className="qty-btn"
                  onClick={() => incrementQty(item.id)}
                >
                  +
                </button>
              </div>

              <div className="product-total">
                <div>₹ {(item.price * item.qty).toFixed(2)}</div>
              </div>
            </div>
          ))}

          {/* Continue Shopping aligned below product (left side) */}
          <div className="continue-row">
            <button
              className="continue-btn outline"
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>
          </div>
        </div>

        {/* Right: summary card */}
        <aside className="cart-summary">
          <div className="summary-card">
            <div className="summary-top">
              <h3>Total</h3>
              <div className="summary-amount">₹ {subtotal.toFixed(2)}</div>
            </div>

            <div className="summary-items">{totalItems} Items</div>

            <div className="pricing-row">
              {discount > 0 && (
                <span className="discount-pill">
                  ₹ {discount.toFixed(0)} OFF
                </span>
              )}
              <span className="original-small">
                ₹ {totalOriginal.toFixed(2)}
              </span>
            </div>

            <button
              className="checkout-btn"
              onClick={() => alert("Checkout flow coming soon!")}
            >
              Check Out
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Cart;
