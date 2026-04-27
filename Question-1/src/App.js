import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter: {count}</h1>

      <button onClick={increment}>INC</button>
      <button onClick={decrement} style={{ margin: "0 10px" }}>
        DEC
      </button>
      <button onClick={reset}>RESET</button>
    </div>
  );
}

export default App;