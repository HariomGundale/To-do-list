// src/pages/UpcomingTasks.jsx
import React from "react";
import ToDolist from "../components/ToDolist";

export default function UpcomingTasks({ tasks, updateStatus, removeTask }) {
  const filtered = tasks.filter(t => t.status === "upcoming");
  return <ToDolist tasks={filtered} updateStatus={updateStatus} removeTask={removeTask} />;
}
