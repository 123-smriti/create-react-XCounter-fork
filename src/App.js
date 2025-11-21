import React, { useState } from "react";
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: "left", marginTop: "50px" , marginLeft: "50px"  }}>
      <h1>Counter App</h1>
      <h2>Count: {count}</h2>

      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement} style={{ marginLeft: "1px" }}>
        Decrement
      </button>
    </div>
  )
}

export default App;
