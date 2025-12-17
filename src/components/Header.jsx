// src/components/Header.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Header({ tasks = [] }) {

    /*const counts = {
    all: tasks.length,
    upcoming: tasks.filter((t) => t.status === "upcoming").length,
    completed: tasks.filter((t) => t.status === "completed").length,
    deleted: tasks.filter((t) => t.status === "deleted").length,
  };*/

  return (
    <header>
  <div className="container">
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h1>TO-DO LIST</h1>
      <nav>
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>All</NavLink>
        <NavLink to="/upcoming" className={({ isActive }) => isActive ? "active" : ""}>Upcoming</NavLink>
        <NavLink to="/completed" className={({ isActive }) => isActive ? "active" : ""}>Completed</NavLink>
        <NavLink to="/deleted" className={({ isActive }) => isActive ? "active" : ""}>Deleted</NavLink>
      </nav>
    </div>
  </div>
</header>

  );
}
