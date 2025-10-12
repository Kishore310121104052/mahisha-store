import React from "react";
import { useNavigate } from "react-router-dom";
import "./BottomMenuBar.css";
import logo from "../assets/logo.png";
import CategoryDropdown from "./CategoryDropdown";

function BottomMenuBar() {
  const navigate = useNavigate();

  return (
    <div className="bottom-menu-bar">
      <div className="bottom-left">
        <img src={logo} alt="Mahisha Store" className="logo" />
        <CategoryDropdown />
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/new-arrival")}>New Arrival</button>
      </div>

      <div className="bottom-right">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search Our Products"
            className="search-bar"
          />
          <span className="search-icon">🔍</span>
        </div>
        {/* ✅ Cart button now navigates to /cart */}
        <button className="cart-btn" onClick={() => navigate("/cart")}>
          🛒
        </button>
      </div>
    </div>
  );
}

export default BottomMenuBar;
 