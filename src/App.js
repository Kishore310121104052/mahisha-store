import React from "react";
import TopMenuBar from "./components/TopMenuBar";
import BottomMenuBar from "./components/BottomMenuBar";
import "./App.css";

function App() {
  return (
    <div className="App">
      <TopMenuBar />
      <BottomMenuBar />
      <div className="content">
        <h1>Welcome to Mahisha Store</h1>
        <p>Your friendly neighborhood grocery store online!</p>
      </div>
    </div>
  );
}

export default App;
