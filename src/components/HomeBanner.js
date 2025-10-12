import React from "react";
import "./HomeBanner.css";

// ✅ Import all JPG images from categories folder
import fruits from "../assets/categories/Fruits & Vegetables.jpg";
import staples from "../assets/categories/Staples.jpg";
import snacks from "../assets/categories/Snacks & Namkeens.jpg";
import beverages from "../assets/categories/Beverages.jpg";
import dairy from "../assets/categories/Chilled & Dairy Foods.jpg";
import readycook from "../assets/categories/Ready To Cook.jpg";
import readyeat from "../assets/categories/Ready To Eat.jpg";
import babycare from "../assets/categories/Baby Care.jpg";
import household from "../assets/categories/Household Essentials.jpg";
import cleaning from "../assets/categories/Cleaning Needs.jpg";
import feminine from "../assets/categories/Feminine Care.jpg";
import healthcare from "../assets/categories/Health Care.jpg";
import personalcare from "../assets/categories/Personal Care.jpg";
import stationaries from "../assets/categories/Stationaries.jpg";
import skincare from "../assets/categories/Skin Care.jpg";
import oralcare from "../assets/categories/Oral Care.jpg";
import mensgrooming from "../assets/categories/Men's Grooming.jpg";

function HomeBanner() {
  const categories = [
    { name: "Fruits & Vegetables", image: fruits },
    { name: "Staples", image: staples },
    { name: "Snacks & Namkeens", image: snacks },
    { name: "Beverages", image: beverages },
    { name: "Chilled & Dairy Foods", image: dairy },
    { name: "Ready To Cook", image: readycook },
    { name: "Ready To Eat", image: readyeat },
    { name: "Baby Care", image: babycare },
    { name: "Household Essentials", image: household },
    { name: "Cleaning Needs", image: cleaning },
    { name: "Feminine Care", image: feminine },
    { name: "Health Care", image: healthcare },
    { name: "Personal Care", image: personalcare },
    { name: "Stationaries", image: stationaries },
    { name: "Skin Care", image: skincare },
    { name: "Oral Care", image: oralcare },
    { name: "Men's Grooming", image: mensgrooming },
  ];

  return (
    <div className="home-banner-wrapper">
      {/* ✅ Separate class for centered title */}
      <h2 className="shop-by-category-title">Shop By Category</h2>

      <div className="home-categories-container">
        {categories.map((cat, index) => (
          <div key={index} className="category-box">
            <div className="category-img-wrapper">
              <img src={cat.image} alt={cat.name} className="category-img" />
            </div>
            <p className="category-name">{cat.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeBanner;
