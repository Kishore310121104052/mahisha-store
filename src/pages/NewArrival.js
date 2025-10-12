import React from "react";
import { useNavigate } from "react-router-dom";
import "./NewArrival.css";

function NewArrival() {
  const navigate = useNavigate();

  return (
    <div className="new-arrival-page">
      <div className="empty-cart-section">
        <img
          src={require("../assets/empty-cart.png")}
          alt="Empty Cart"
          className="empty-cart-image"
        />
        <h2>No Items Found.</h2>
        <button
          className="continue-shopping-btn"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default NewArrival;