import React from "react";
import HomeBanner from "../components/HomeBanner";
import "./Home.css";
import OfferBanner from "../assets/OfferBanner.jpg"; // ✅ import image

function Home() {
  return (
    <div className="home-container">
      {/* ✅ Offer Banner at Top */}
      <div className="offer-banner-wrapper">
        <img src={OfferBanner} alt="Special Offer" className="offer-banner-img" />
      </div>

      {/* ✅ Home Categories Section */}
      <HomeBanner />
    </div>
  );
}

export default Home;
