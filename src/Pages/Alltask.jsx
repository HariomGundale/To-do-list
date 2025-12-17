// src/pages/AllTasks.jsx
import React, { useState } from "react";
import TodoList from "../components/ToDolist";

export default function AllTasks({ tasks, updateStatus, removeTask }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); // "asc" or "desc"

  const filtered = tasks.filter((t) => {
    const search = searchTerm.toLowerCase();
    return (
      t.title.toLowerCase().includes(search) ||
      t.description.toLowerCase().includes(search)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    const aTime = new Date(a.dateTime).getTime();
    const bTime = new Date(b.dateTime).getTime();
    return sortOrder === "asc" ? aTime - bTime : bTime - aTime;
  });

  return (
    <div>
      <div className="search-sort">
        <input
          type="text"
          placeholder="Search title or description"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1 }}
        />
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="asc">Sort: Oldest</option>
          <option value="desc">Sort: Newest</option>
        </select>
      </div>

      <TodoList tasks={sorted} updateStatus={updateStatus} removeTask={removeTask} />
    </div>
  );
}
