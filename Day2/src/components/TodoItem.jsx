import React from "react";

const TodoItem = ({ task, index, markDone, deleteTask }) => {
  return (
    <div
      className={`flex justify-between items-center p-4 mb-2 rounded shadow ${
        task.completed
          ? "bg-green-100 line-through text-gray-500"
          : "bg-red-100"
      }`}
    >
      <span>{task.name}</span>
      <div>
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"
          onClick={() => markDone(index)}
        >
          {task.completed ? "Undo" : "Done"}
        </button>
        <button
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
          onClick={() => deleteTask(index)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
