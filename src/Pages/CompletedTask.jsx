// src/pages/CompletedTasks.jsx
import React from "react";
import TodoList from "../components/ToDolist";

export default function CompletedTasks({ tasks, updateStatus, removeTask }) {
  const filtered = tasks.filter(t => t.status === "completed");
  return <TodoList tasks={filtered} updateStatus={updateStatus} removeTask={removeTask} />;
}
