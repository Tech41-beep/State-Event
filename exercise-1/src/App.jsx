import React from "react";
import { useState } from "react";
function App() {
  const [isSunny, setIsSunny] = useState(false);
  const sunnyTitle = "It's a Sunny Time!";
  const rainyTitle = "It's a Rainy Time!";

  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setIsSunny(true);
  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setIsSunny(false);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    return isSunny ? sunnyTitle : rainyTitle;
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    return isSunny ? "sunny" : "rainy";
  }

  return (
    <main>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
