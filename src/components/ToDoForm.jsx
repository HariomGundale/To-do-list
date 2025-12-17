
import React, { useState } from "react";

export default function TodoForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !dateTime) {
      setMessage("Please fill all fields");
      setTimeout(() => setMessage(""), 2000);
      return;
    }

    addTask({ title: title.trim(), description: description.trim(), dateTime });
    setTitle("");
    setDescription("");
    setDateTime("");
    setMessage("Task added successfully!");

    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      <form className="todo-form" onSubmit={handleSubmit}>
  <input
    type="text"
    placeholder="Title"
    value={title}
    onChange={e => setTitle(e.target.value)}
  />
  <input
    type="text"
    placeholder="Description"
    value={description}
    onChange={e => setDescription(e.target.value)}
  />
  <input
    type="datetime-local"
    value={dateTime}
    onChange={e => setDateTime(e.target.value)}
  />
  <button type="submit" className="primary">Add Task</button>
  <button type="button" className="secondary" onClick={() => { setTitle(""); setDescription(""); setDateTime(""); }}>Clear</button>
</form>

      {message && <div style={{ marginTop: 8 }}>{message}</div>}
    </div>
  );
}
