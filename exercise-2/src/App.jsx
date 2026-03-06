import React from "react";
import { useState } from "react";
function App() {
    const [text, setText] = useState("");
  
  /* You will need to use a boolean state to keep the value of the text entered */
  function onTextChange(event) {
    setText(event.target.value);
  }
  /* You will need a function to handle a key pressed on the first input and update the state*/
    function toUpperCase(text){
    return text.toUpperCase();
  }
  
  return (
    <main>
      <h1>Upper Case Converter</h1>

      <label>Enter any text !</label>
      <input onChange={onTextChange} />

      <p>
        <label>Here is the text in upper case</label>

        {/* This input will need to display the text entered in lower case */}
        <input value={toUpperCase(text)} disabled />
      </p>
    </main>
  );
}

export default App;
