// src/components/TodoList.jsx
import React from "react";
import TodoItem from "./ToDoitem";

export default function TodoList({ tasks, updateStatus, removeTask }) {
  if (!tasks || tasks.length === 0) {
    return <p>No tasks here.</p>;
  }

  return (
    <div>
      {tasks.map((t) => (
        <TodoItem key={t.id} task={t} updateStatus={updateStatus} removeTask={removeTask} />
      ))}
    </div>
  );
}
