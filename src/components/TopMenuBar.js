import React, { useState } from "react";
import "./TopMenuBar.css";

const SHOP_LAT = 12.9827; // Thiruvanmiyur latitude
const SHOP_LON = 80.2600; // Thiruvanmiyur longitude
const MAX_DELIVERY_DISTANCE_KM = 5;

const getDistanceFromShop = (lat, lon) => {
  const R = 6371;
  const dLat = ((lat - SHOP_LAT) * Math.PI) / 180;
  const dLon = ((lon - SHOP_LON) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(SHOP_LAT * Math.PI / 180) *
      Math.cos(lat * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const TopMenuBar = ({ onDeliveryClick }) => {
  const [userLocation, setUserLocation] = useState("");

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          const distance = getDistanceFromShop(latitude, longitude);
          if (distance > MAX_DELIVERY_DISTANCE_KM) {
            alert("Sorry! We deliver only within 5 km of Thiruvanmiyur.");
            return;
          }

          try {
            const email = encodeURIComponent("kishorepalani2004@gmail.com");
            const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&addressdetails=1&email=${email}`;
            const response = await fetch(url);
            const data = await response.json();

            if (data && data.display_name) {
              setUserLocation(data.display_name);
            } else {
              alert("Unable to get address");
            }
          } catch (error) {
            console.error(error);
            alert("Unable to get address");
          }
        },
        (error) => {
          console.error(error);
          alert("Unable to retrieve your location");
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  return (
    <div className="top-menu-bar">
      <div className="top-left">
        <button className="home-btn" onClick={() => (window.location.href = "/")}>
          Home
        </button>

        <button
          className="delivery-btn"
          onClick={() => {
            getUserLocation();
            if (onDeliveryClick) onDeliveryClick();
          }}
        >
          Delivery To {userLocation && `: ${userLocation}`}
        </button>
      </div>

      <div className="top-right">
        <span className="contact-number">📞 +91 96007 19401 / 93604 77075</span>
        <button className="login-btn">Login</button>
      </div>
    </div>
  );
};

export default TopMenuBar;
