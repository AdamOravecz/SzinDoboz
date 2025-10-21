import React from "react";
import RedBox from "./redbox";
import BlueBox from "./blueBox";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1>Számláló App</h1>
      <div className="boxes">
        <RedBox />
        <BlueBox />
      </div>
    </div>
  );
}
