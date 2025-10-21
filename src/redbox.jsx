import React, { useState } from 'react';
function RedBox() {
  const [count, setCount] = useState(0);

  return (
    <div className="box red-box">
      <h2>Piros doboz</h2>
      <p className="count">{count}</p>
      <div className="buttons">
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(Math.max(0, count - 1))}>-</button>
      </div>
    </div>
  );
}

export default RedBox;
