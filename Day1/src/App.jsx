import React from "react";
import Greeting from "./assets/components/Greeting";
import ProfileCard from "./assets/components/ProfileCard";

function App() {

  return (
    <>
      <div className="min-h-screen flex flex-col gap-4 items-center justify-center font-semibold text-green-500">
        <h1>My First React App</h1>
        <Greeting />
        <ProfileCard name="Harish" age={21} hobby="Coding" />
      </div>
    </>
  );
}

export default App;
