import React from "react";
import ProfileCard from "./components/ProfileCard";
import Counter from "./components/Counter";
import TextInput from "./components/TextInput";
import TodoList from "./components/TodoList";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-xl font-bold text-green-500">WellCome to Day 2</p>
        <p className="text-sm font-bold text-green-500">
          Props, State & Event Handling
        </p>
        <div>
          <h1>My Profiles</h1>
          <ProfileCard name="Harish" age={22} hobby="Coding" />
          <ProfileCard name="Amit" age={25} hobby="Gaming" />
        </div>
        <div>
          <h2>Counter</h2>
          <Counter />
        </div>

        <div>
          <h2>Event Handling</h2>
          <TextInput />
        </div>

        <div>
          <h2>Todo List</h2>
          <TodoList />
        </div>
      </div>
    </>
  );
}

export default App;
