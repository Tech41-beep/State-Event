import React from "react";
import { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [a, setA] = useState("");
  const [b,setB] =useState("");
  const [result,setResult] = useState("");
  const [error,setError] = useState(false);
  function onA(event){
    return setA(event.target.value) ;
  }
  function onB(event){
    return setB(event.target.value) ;
  }

  /* You will need some function to handle the key pressed and button events */
  function onCompute()
   {
    if(isNaN(a) || isNaN(b)){
      setError(true); //state error to true
      setResult("Error: Please enter valid numbers"); //set the result to the error message 
    }else{
      setError(false);
      setResult(parseFloat(a) + parseFloat(b));
    }
   }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input value={result} disabled />
      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;
