import React, { useState } from "react";

function BlueBox() {
  const [count, setCount] = useState(0);

  return (
    <div className="box blue-box">
      <h2>Kék doboz</h2>
      <p className="count">{count}</p>
      <div className="buttons">
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(Math.max(0, count - 1))}>-</button>
      </div>
    </div>
  );
}

export default BlueBox;
