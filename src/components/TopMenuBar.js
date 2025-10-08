import React from "react";
import "./TopMenuBar.css";

function TopMenuBar() {
  return (
    <div className="top-menu-bar">
      <div className="top-left">
        <button className="home-btn">Home</button>
        <button className="delivery-btn">Delivery To</button>
      </div>
      <div className="top-right">
        <span className="contact-number">+91 9876543210</span>
        <button className="login-btn">Login</button>
      </div>
    </div>
  );
}

export default TopMenuBar;
