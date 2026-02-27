import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // Save count to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  return (
    <div>
      <p className="text-bg-green-400 text-sm font-semibold">Count: {count}</p>
      <button onClick={() => setCount(count + 1)} className="px-6 py-3 bg-red-500 text-white font-semibold rounded-md">Increment</button>
    </div>
  );
}

export default Counter;