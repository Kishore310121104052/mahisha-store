import React, { useState } from "react";
import "./LocationPopup.css";

const SHOP_LAT = 12.9827;
const SHOP_LON = 80.2600;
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

const LocationPopup = ({ show, onClose }) => {
  const [activeTab, setActiveTab] = useState("Delivery");
  const [locationInput, setLocationInput] = useState("");

  const getCurrentLocation = () => {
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
              setLocationInput(data.display_name);
            } else {
              alert("Unable to get address from coordinates");
            }
          } catch (error) {
            console.error(error);
            alert("Error fetching address");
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

  const handleConfirm = () => {
    onClose(locationInput);
  };

  if (!show) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-btn" onClick={() => onClose(locationInput)}>✖</button>
        <h2>Specify Your Location</h2>

        <div className="tabs">
          <button
            className={activeTab === "Delivery" ? "active" : ""}
            onClick={() => setActiveTab("Delivery")}
          >
            Delivery
          </button>
          <button
            className={activeTab === "Pickup" ? "active" : ""}
            onClick={() => setActiveTab("Pickup")}
          >
            Pickup
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "Delivery" && (
            <p>Where do you want us to Deliver?</p>
          )}
          {activeTab === "Pickup" && (
            <p>Enter your Address to find the nearest Pickup location to see products at nearby store</p>
          )}

          <div className="input-group-row">
            <button className="current-location-btn" onClick={getCurrentLocation}>
              Current Location
            </button>
            <input
              type="text"
              placeholder="Enter locality or street name"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
            />
            <button className="confirm-btn" onClick={handleConfirm}>
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationPopup;
