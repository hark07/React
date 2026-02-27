import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={decrement}
        className="px-8 py-3 text-white bg-gray-400 border border-gray-200 rounded-md hover:bg-white hover:text-black"
      >
        -
      </button>
      <span className="text-xl font-semibold text-red-400">{count}</span>
      <button
        onClick={increment}
        className="px-8 py-3 text-white bg-gray-400 border border-gray-200 rounded-md hover:bg-white hover:text-black"
      >
        +
      </button>
    </div>
  );
};

export default Counter;
