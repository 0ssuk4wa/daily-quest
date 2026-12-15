import { useState } from "react";
import { CATEGORIES } from "../config";
import { DAY_NAMES } from "../dateUtils";

const EMPTY = {
  title: "",
  url: "",
  category: "coding",
  days: [1, 2, 3, 4, 5],
  time: "09:00",
  xp: 10,
}

export default function TaskForm({ initial, onSave, onCancel }) {
    const [form, setForm] = useState(initial ?? EMPTY);

    function update(field, value) {
        setForm({ ...form, [field]: value});
    }

    function toggleDay(day) {
        const days = form.days.includes(day)
          ? form.days.filter((d) => d !== day)
          : [...form.days, day];
        update("days", days);
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.title.trim() || form.days.lenght === 0) return;
        onSave({
            ...form,
            title: form.title.trim(),
            xp: Number(form.xp) || 0,
        });
    }

    const inputClass = "w-full rounded border-2 border-black bg-white p-2";

 return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded border-2 border-black bg-white p-4">
      <h2 className="text-xl font-bold">{initial ? "Edit quest" : "New quest"}</h2>

      <label className="block">
        <span className="font-bold">Title</span>
        <input
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          className={inputClass}
          placeholder="e.g. Anki flashcards"
        />
      </label>

      <label className="block">
        <span className="font-bold">Link (optional)</span>
        <input
          value={form.url ?? ""}
          onChange={(e) => update("url", e.target.value)}
          className={inputClass}
          placeholder="https://..."
        />
      </label>

      <label className="block">
        <span className="font-bold">Category</span>
        <select
          value={form.category}
          onChange={(e) => update("category", e.target.value)}
          className={inputClass}
        >
          {Object.entries(CATEGORIES).map(([key, c]) => (
            <option key={key} value={key}>
              {c.emoji} {c.label}
            </option>
          ))}
        </select>
      </label>

      <div>
        <span className="font-bold">Repeats on</span>
        <div className="mt-1 flex flex-wrap gap-1">
          {DAY_NAMES.map((name, day) => (
            <button
              type="button"
              key={day}
              onClick={() => toggleDay(day)}
              className={`rounded border-2 border-black px-2 py-1 text-sm font-bold ${
                form.days.includes(day) ? "bg-pink-300" : "bg-white"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <label className="block flex-1">
          <span className="font-bold">Deadline</span>
          <input
            type="time"
            value={form.time}
            onChange={(e) => update("time", e.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block flex-1">
          <span className="font-bold">XP</span>
          <input
            type="number"
            min="0"
            value={form.xp}
            onChange={(e) => update("xp", e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <div className="flex gap-2">
        <button className="rounded border-2 border-black bg-pink-300 px-4 py-2 font-bold">
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded border-2 border-black bg-white px-4 py-2 font-bold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}