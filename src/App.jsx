import { useState, useEffect } from "react";
import { loadTasks, saveTasks, loadLog, saveLog } from "./storage";
import { todayKey, minutesNow } from "./dateUtils";
import TaskForm from "./components/TaskForm";
import TodayList from "./components/TodayList";
import ManageList from "./components/ManageList";

export default function App() {
  // ---------- STATE ----------
  const [tasks, setTasks] = useState(() => loadTasks()); // task templates
  const [log, setLog] = useState(() => loadLog()); // what was finished, per date
  const [now, setNow] = useState(new Date()); // current time, refreshed below
  const [view, setView] = useState("today"); // "today" or "manage"
  const [editing, setEditing] = useState(null); // null, "new", or the task being edited

  // ---------- EFFECTS ----------
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveLog(log);
  }, [log]);

  // Clock tick every 30s so tasks turn red when their time passes.
  // The returned function is cleanup: it stops the timer.
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  // ---------- DERIVED DATA (worked out each render, never stored) ----------
  const today = todayKey(now);
  const doneIds = log[today] ?? [];

  const todaysTasks = tasks
    .filter((t) => t.days.includes(now.getDay()))
    .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

  const doneCount = todaysTasks.filter((t) => doneIds.includes(t.id)).length;
  const xpToday = todaysTasks
    .filter((t) => doneIds.includes(t.id))
    .reduce((sum, t) => sum + t.xp, 0);

  const dateLabel = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // ---------- ACTIONS ----------
  function toggleTask(id) {
    setLog((prev) => {
      const list = prev[today] ?? [];
      const next = list.includes(id)
        ? list.filter((x) => x !== id)
        : [...list, id];
      return { ...prev, [today]: next };
    });
  }

  function saveTask(data) {
    if (editing === "new") {
      setTasks([...tasks, { ...data, id: crypto.randomUUID() }]);
    } else {
      setTasks(tasks.map((t) => (t.id === data.id ? data : t)));
    }
    setEditing(null);
  }

  function deleteTask(id) {
    if (!window.confirm("Delete this quest?")) return;
    setTasks(tasks.filter((t) => t.id !== id));
  }

  const tabClass = (name) =>
    `rounded border-2 border-black px-3 py-1 font-bold ${
      view === name ? "bg-pink-300" : "bg-white"
    }`;

  // ---------- WHAT GETS DRAWN ----------
  return (
    <div className="min-h-screen bg-yellow-50 p-6">
      <div className="mx-auto max-w-md">
        <h1 className="text-3xl font-bold">Daily Quest</h1>
        <p className="mb-4 text-gray-600">{dateLabel}</p>

        {editing ? (
          <TaskForm
            key={editing === "new" ? "new" : editing.id}
            initial={editing === "new" ? null : editing}
            onSave={saveTask}
            onCancel={() => setEditing(null)}
          />
        ) : (
          <>
            <div className="mb-4 flex gap-2">
              <button onClick={() => setView("today")} className={tabClass("today")}>
                Today
              </button>
              <button onClick={() => setView("manage")} className={tabClass("manage")}>
                Manage
              </button>
            </div>

            {view === "today" ? (
              <>
                <p className="mb-3 font-bold">
                  {doneCount} / {todaysTasks.length} done · {xpToday} XP
                </p>
                <TodayList
                  tasks={todaysTasks}
                  doneIds={doneIds}
                  nowMinutes={minutesNow(now)}
                  onToggle={toggleTask}
                />
              </>
            ) : (
              <>
                <button
                  onClick={() => setEditing("new")}
                  className="mb-3 rounded border-2 border-black bg-pink-300 px-4 py-2 font-bold"
                >
                  + New quest
                </button>
                <ManageList tasks={tasks} onEdit={setEditing} onDelete={deleteTask} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}