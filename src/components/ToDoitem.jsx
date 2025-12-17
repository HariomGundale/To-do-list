// src/components/TodoItem.jsx
import React from "react";

export default function TodoItem({ task, updateStatus, removeTask }) {
  const { id, title, description, dateTime, status } = task;
  return (
    <div className="todo-item">
  <h3>{title}</h3>
  <small>{new Date(dateTime).toLocaleString()}</small>
  <p>{description}</p>
  <div className="todo-buttons">
    {status === "upcoming" && (
      <button className="done" onClick={() => updateStatus(id, "completed")}>Mark Completed</button>
    )}
    {status !== "deleted" && (
      <button className="delete" onClick={() => updateStatus(id, "deleted")}>Delete</button>
    )}
    {status === "deleted" && (
      <button className="remove" onClick={() => removeTask(id)}>Remove Permanently</button>
    )}
  </div>
</div>

  );
}
