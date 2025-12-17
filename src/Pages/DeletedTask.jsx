// src/pages/DeletedTasks.jsx
import React from "react";
import ToDolist from "../components/ToDolist";

export default function DeletedTasks({ tasks, updateStatus, removeTask }) {
  const filtered = tasks.filter(t => t.status === "deleted");
  return <ToDolist tasks={filtered} updateStatus={updateStatus} removeTask={removeTask} />;
}
