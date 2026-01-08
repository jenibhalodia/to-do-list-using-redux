// src/components/TodoItem.js
import React, { useState } from 'react';

const TodoItem = ({ todo, onDelete, onUpdate }) => {
  // State for toggling edit mode and storing the updated task
  const [isEditing, setIsEditing] = useState(false);
  const [newTask, setNewTask] = useState(todo.task);

  // Handle the update functionality
  const handleUpdate = () => {
    if (newTask.trim() !== '') {
      onUpdate(todo.id, newTask);  // Dispatch the update action to the Redux store
      setIsEditing(false);  // Exit edit mode after updating
    }
  };

  return (
    <div className="flex justify-between items-center py-2 px-4 bg-gray-50 border-b border-gray-200 rounded-md mb-2">
      {/* If isEditing is true, show the input field, else show the task */}
      {isEditing ? (
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="w-full bg-transparent border-none focus:outline-none"
        />
      ) : (
        <span className="text-gray-700">{todo.task}</span>
      )}

      <div className="flex space-x-2">
        {/* Show the Update button only when in edit mode */}
        {isEditing ? (
          <button
            onClick={handleUpdate}
            className="text-blue-500 hover:text-blue-600"
          >
            Update
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}  // Enable editing when clicked
            className="text-blue-500 hover:text-blue-600"
          >
            Edit
          </button>
        )}
        
        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-500 hover:text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
