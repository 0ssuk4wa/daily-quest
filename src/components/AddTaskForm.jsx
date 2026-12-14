import { useState } from "react";

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New quest..."
        className="flex-1 rounded border-2 border-black bg-white p-2"
      />
      <button className="rounded border-2 border-black bg-ping-300 px-4 font-bold">
        Add 
      </button>
    </form>
  );
}
