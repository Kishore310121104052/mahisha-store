import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Footer.css";

function Footer() {
  const navigate = useNavigate();

  const categories = [
    "Fruits & Vegetables",
    "Staples",
    "Snacks & Namkeens",
    "Beverages",
    "Chilled & Dairy Foods",
    "Ready To Cook",
    "Ready To Eat",
    "Baby Care",
    "Household Essentials",
    "Cleaning Needs",
    "Feminine Care",
    "Health Care",
    "Personal Care",
    "Stationaries",
    "Skin Care",
    "Oral Care",
    "Men's Grooming",
  ];

  return (
    <footer className="footer">
      <div className="footer-row">
        {/* Left Section */}
        <div className="footer-col footer-left">
          <img src={logo} alt="Mahisha Store" className="footer-logo" />
          <p>
            Kuppam Beach Road, Jayaram Street, Thiruvanmiyur,
            <br />
            Chennai.
            <br />
            Tamil Nadu - 600041
          </p>
        </div>

        {/* Middle Section */}
        <div className="footer-col footer-center">
          <h4>Need Help</h4>
          <p>📞 +91 96007 19401 / 93604 77075</p>
          <p>✉ kishorepalani2004@gmail.com</p>
        </div>

        {/* Right Section */}
        <div className="footer-col footer-right">
          <h4>Categories</h4>
          <div className="footer-clickables">
            {categories.map((category, index) => (
              <span
                key={index}
                className="clickable-text"
                onClick={() => alert(`${category} page coming soon!`)}
              >
                {category}
                {index !== categories.length - 1 && " | "}
              </span>
            ))}
          </div>

          <h4>Links</h4>
          <div className="footer-clickables">
            <span className="clickable-text" onClick={() => navigate("/")}>
              Home
            </span>
            {" | "}
            <span
              className="clickable-text"
              onClick={() => navigate("/new-arrival")}
            >
              New Arrivals
            </span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Privacy Policy | Refund Policy | Shipping Policy | Terms and
          Condition |
          <br />
          Copyright © 2025 Mahisha Store. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
