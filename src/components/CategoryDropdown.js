import React, { useState, useRef } from "react";
import "./CategoryDropdown.css";

function CategoryDropdown() {
    const [showDropdown, setShowDropdown] = useState(false);
    const [hoveredCategory, setHoveredCategory] = useState(null);
    const hideTimeout = useRef(null);

    const categories = {
        "Staples": [
            "All",
            "Cereals & Dals",
            "Masalas & Spices",
            "Edible Oil & Ghee",
            "Dry Fruits & Nuts",
            "Flours",
            "Organic Staples",
            "Salt & Sugar",
            "Packed Staples",
            "Millets",
            "Loose Staples"
        ],
        "Snacks & Namkeens": [
            "All",
            "Chocolates & Candies",
            "Biscuits & Cookies",
            "Branded Snacks",
            "Bakery",
            "Mints & Chewing Gum"
        ],
        "Beverages": [
            "All",
            "Drinks & Juices",
            "Tea & Coffee",
            "Health Drinks",
            "Energy & Soft Drinks",
            "Milk Powder",
            "Drink Mixes",
            "Mineral Water",
            "Non Alcoholic"
        ],
        "Chilled & Dairy Foods": [
            "All",
            "Butter & Cheese",
            "Paneer",
            "Milk & Curd",
            "Ice Creams",
            "Frozen Foods",
            "Other Chilled & Dairy"
        ],
        "Ready To Cook": [
            "All",
            "Noodles & Vermicelli",
            "Appalam & Papads",
            "Pasta & Macroni",
            "Instant Mixes",
            "Soups"
        ],
        "Ready To Eat": [
            "All",
            "Breakfast Cereals",
            "Jams & Spreads",
            "Sauce & Ketchup",
            "Pickles",
            "Instant Foods",
            "Honey",
            "Vinegar",
            "Rice Paste & Gravy"
        ],
        "Baby Care": [
            "All",
            "Diapers & Wipes",
            "Baby Soap",
            "Baby Shampoo",
            "Baby Foods",
            "Baby Accessories",
            "Other Baby Needs"
        ],
        "Household Essentials": [
            "All",
            "Fresheners & Repellents",
            "Paper Goods & Disposables",
            "Pooja Needs",
            "Pet Care",
            "Shoe Care",
            "Basic Electricals",
            "Other Household Needs"
        ],
        "Cleaning Needs": [
            "All",
            "Detergents",
            "Fabric Conditioners",
            "Dishwash Cleaners",
            "All Purpose Cleaners",
            "Floor & Toilet Cleaners"
        ],
        "Feminine Care": [
            "All",
            "Sanitary Napkins",
            "Hair Removals",
            "Intimate Wash & Care",
            "Tampons & Menstrual Cups"
        ],
        "Health Care": [
            "All",
            "Adult Diapers",
            "Sugar Free",
            "Pain Balms & Creams",
            "Face Mask & Gloves",
            "Sexual Wellness",
            "Other Health Care"
        ],
        "Personal Care": [
            "All",
            "Hair Oil & Colour",
            "Shampoo & Conditioner",
            "Hand Wash & Sanitizers",
            "Other Hair Care",
            "Body Lotion",
            "Perfumes / Deos"
        ],
        "Stationaries": [
            "All",
            "Notebooks & Folders",
            "Pen & Pencils",
            "Colours & Crayons",
            "Scissors & Tape",
            "Kit Packs",
            "Other Stationeries"
        ],
        "Skin Care": [
            "All",
            "Bath Soap",
            "Body Oil & Scrub",
            "Shower Gel",
            "Talc / Powder",
            "Rose Water",
            "Facial Kits",
            "Face Serum",
            "Face Wash / Pack / Scrub"
        ],
        "Oral Care": [
            "All",
            "Tooth Paste",
            "Tooth Brush",
            "Tooth Powder",
            "Mouth Wash",
            "Other Oral Care"
        ],
        "Men's Grooming": [
            "All",
            "After Shave",
            "Shaving Razor",
            "Shaving Gel / Foam / Cream",
            "Other Mens Toiletries"
        ]
    };

    const handleMouseEnter = () => {
        clearTimeout(hideTimeout.current);
        setShowDropdown(true);
    };

    const handleMouseLeave = () => {
        hideTimeout.current = setTimeout(() => {
            setShowDropdown(false);
            setHoveredCategory(null);
        }, 100);
    };

    return (
        <div
            className="category-dropdown-container"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <button className="category-button">
                Shop by Category <span className="arrow">▾</span>
            </button>

            {showDropdown && (
                <div className="dropdown-menu">
                    <div className="main-category-list">
                        {Object.keys(categories).map((cat) => (
                            <div
                                key={cat}
                                className={`main-category-item ${hoveredCategory === cat ? "active" : ""}`}
                                onMouseEnter={() => setHoveredCategory(cat)}
                            >
                                {cat}
                            </div>
                        ))}
                    </div>

                    {hoveredCategory && (
                        <div className="sub-category-list">
                            {categories[hoveredCategory].map((sub, index) => (
                                <div key={index} className="sub-category-item">
                                    {sub}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default CategoryDropdown;
