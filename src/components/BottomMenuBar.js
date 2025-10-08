import React from "react";
import "./BottomMenuBar.css";
import logo from "../assets/logo.png";

function BottomMenuBar() {
  return (
    <div className="bottom-menu-bar">
      <div className="bottom-left">
        <img src={logo} alt="Mahisha Store" className="logo" />
        <button>Shop by Category</button>
        <button>Home</button>
        <button>Deals</button>
        <button>New Arrival</button>
      </div>
      <div className="bottom-right">
        <input
          type="text"
          placeholder="Search Our Products"
          className="search-bar"
        />
        <button className="cart-btn">🛒</button>
      </div>
    </div>
  );
}

export default BottomMenuBar;
