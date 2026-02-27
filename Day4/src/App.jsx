import React from "react";
import Counter from "./components/Counter";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-green-500">React Hooks</h2>
        </div>

        <div>
          <h2>Counter</h2>
          <Counter />
        </div>
      </div>
    </>
  );
}

export default App;
