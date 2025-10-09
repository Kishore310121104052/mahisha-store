import React, { useState } from "react"; 
import TopMenuBar from "./components/TopMenuBar"; 
import BottomMenuBar from "./components/BottomMenuBar"; 
import LocationPopup from "./components/LocationPopup"; 
import "./App.css"; 
function App() { 
  const [showLocationPopup, setShowLocationPopup] = useState(false); 
  return ( 
  <div className="App"> 
  <TopMenuBar onDeliveryClick={() => setShowLocationPopup(true)} /> 
    <BottomMenuBar /> 
    <div className="content"> 
      <h1>Welcome to Mahisha Store</h1> 
      <p>Your friendly neighborhood grocery store online!</p> 
      </div> <LocationPopup show={showLocationPopup} onClose={() => { setShowLocationPopup(false); }} /> 

      </div> ); 
      } 
      export default App;