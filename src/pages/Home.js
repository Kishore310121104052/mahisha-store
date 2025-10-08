// src/pages/Home.js
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to Mahisha Store 🛒</h1>
      <p>Your trusted online grocery and household essentials store.</p>

      <div className="product-grid">
        <div className="product-card">
          <img src="https://via.placeholder.com/150" alt="Product 1" />
          <h3>Fresh Fruits</h3>
          <p>Get the best quality fruits delivered to your doorstep.</p>
        </div>

        <div className="product-card">
          <img src="https://via.placeholder.com/150" alt="Product 2" />
          <h3>Dairy Products</h3>
          <p>Fresh milk, cheese, and more at affordable prices.</p>
        </div>

        <div className="product-card">
          <img src="https://via.placeholder.com/150" alt="Product 3" />
          <h3>Snacks & Beverages</h3>
          <p>Your favorite snacks and drinks all in one place.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
