// src/App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import ToDoForm from "./components/ToDoForm";

import Alltask from "./Pages/Alltask";
import CompletedTasks from "./Pages/CompletedTask";
import DeletedTasks from "./Pages/DeletedTask";
import UpcomingTasks from "./Pages/UpcomingTask";

const STORAGE_KEY = "todo_tasks_v1";

function TitleManager({ tasks }) {
  // useLocation must be used inside Router
  const location = useLocation();

  useEffect(() => {
    // Map route -> friendly name
    const routeNameMap = {
      "/": "All Tasks",
      "/completed": "Completed",
      "/deleted": "Deleted",
      "/upcoming": "Upcoming",
    };
    const name = routeNameMap[location.pathname] || "Todo App";
    document.title = `${name} — ${tasks.length} tasks`;

    // update favicon (uses file in public folder)
    const faviconHref = "/todoicon.png"; // you already have public/todoicon.png
    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = faviconHref;
  }, [location.pathname, tasks.length]);

  return null;
}

function AppWrapper() {
  // state & persistence
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setTasks(JSON.parse(raw));
      } catch (e) {
        console.error("Failed to parse tasks from localStorage", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Add task with unique id
  const addTask = (task) => {
    const newTask = {
      id: Date.now().toString() + Math.floor(Math.random() * 1000).toString(),
      title: task.title,
      description: task.description,
      dateTime: task.dateTime,
      status: "upcoming",
    };
    setTasks((prev) => [...prev, newTask]);
  };

  // Update status by id
  const updateStatus = (id, status) => {
    setTasks((prev) => prev.map(t => (t.id === id ? { ...t, status } : t)));
  };

  // Permanently remove by id (optional)
  const removeTask = (id) => {
    setTasks((prev) => prev.filter(t => t.id !== id));
  };

  return (
    <>
      <TitleManager tasks={tasks} />
      <Header tasks={tasks}/>
      <div style={{ maxWidth: 900, margin: "1rem auto", padding: "0 1rem" }}>
        <ToDoForm addTask={addTask} />
        <Routes>
          <Route path="/" element={<Alltask tasks={tasks} updateStatus={updateStatus} removeTask={removeTask} />} />
          <Route path="/completed" element={<CompletedTasks tasks={tasks} updateStatus={updateStatus} removeTask={removeTask} />} />
          <Route path="/deleted" element={<DeletedTasks tasks={tasks} updateStatus={updateStatus} removeTask={removeTask} />} />
          <Route path="/upcoming" element={<UpcomingTasks tasks={tasks} updateStatus={updateStatus} removeTask={removeTask} />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  // Router must wrap components which use routing hooks
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
