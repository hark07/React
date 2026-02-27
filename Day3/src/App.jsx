import React from "react";
import UserStatus from "./components/UserStatus ";
import MovieList from "./components/MovieList";
import TodoList from "./components/TodoList";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-green-500">Welcome to Day 3</h1>
          <h2 className="text-sm font-bold text-green-500">
            Conditional Rendering
          </h2>
        </div>

        <div>
          <h2>Show “Logged In” or “Guest”</h2>
          <UserStatus />
        </div>

        <div>
          <h2>Rendering Lists Dynamically</h2>
          <MovieList />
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
