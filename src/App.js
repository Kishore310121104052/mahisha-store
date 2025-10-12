import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TopMenuBar from "./components/TopMenuBar";
import BottomMenuBar from "./components/BottomMenuBar";
import LocationPopup from "./components/LocationPopup";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import NewArrival from "./pages/NewArrival";
import Cart from "./pages/Cart"; // ✅ Added Cart page import
import "./App.css";

function App() {
  const [showLocationPopup, setShowLocationPopup] = useState(false);

  return (
    <Router>
      <div className="App">
        {/* ✅ Combined Top + Bottom Menus into one joined section */}
        <div className="combined-menu">
          <TopMenuBar onDeliveryClick={() => setShowLocationPopup(true)} />
          <BottomMenuBar />
        </div>

        {/* ✅ Page Content */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new-arrival" element={<NewArrival />} />
            <Route path="/cart" element={<Cart />} /> {/* ✅ Added Cart route */}
          </Routes>
        </div>

        {/* ✅ Location Popup */}
        <LocationPopup
          show={showLocationPopup}
          onClose={() => setShowLocationPopup(false)}
        />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
