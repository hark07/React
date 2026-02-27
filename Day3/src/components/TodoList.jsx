import React, { useState } from "react";

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Low");

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { name: newTask, completed: false, priority }]);
    setNewTask("");
    setPriority("Low");
  };

  const markDone = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const priorityColors = {
    Low: "bg-green-200 text-green-800",
    Medium: "bg-yellow-200 text-yellow-800",
    High: "bg-red-200 text-red-800",
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <h1 className="text-4xl font-bold mt-6 mb-6">
        React Todo App (Tailwind)
      </h1>

      <div className="max-w-md w-full bg-white p-6 rounded shadow-lg">
        <form
          onSubmit={addTask}
          className="flex flex-col sm:flex-row gap-2 mb-4"
        >
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter a task..."
            className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            Add
          </button>
        </form>

        {tasks.length === 0 ? (
          <p className="text-center text-gray-500">No tasks yet!</p>
        ) : (
          tasks.map((task, index) => (
            <div
              key={index}
              className={`flex justify-between items-center p-4 mb-2 rounded shadow transition ${
                task.completed
                  ? "bg-gray-300 line-through text-gray-600"
                  : "bg-white"
              }`}
            >
              <div>
                <span className="mr-2">{task.name}</span>
                <span
                  className={`px-2 py-1 rounded text-xs font-bold ${priorityColors[task.priority]}`}
                >
                  {task.priority}
                </span>
              </div>
              <div>
                <button
                  onClick={() => markDone(index)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2 transition"
                >
                  {task.completed ? "Undo" : "Done"}
                </button>
                <button
                  onClick={() => deleteTask(index)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TodoList;
