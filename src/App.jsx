import { useState, useEffect } from "react";
import { loadTasks, saveTasks, loadLog, saveLog } from "./storage";
import { todayKey, minutesNow } from "./dateUtils";
import {
  dayXp,
  totalXp,
  levelInfo,
  getStreaks,
  isComeback,
  randomCheer,
  PERFECT_BONUS,
  COMEBACK_BONUS,
} from "./game";
import TaskForm from "./components/TaskForm";
import TodayList from "./components/TodayList";
import ManageList from "./components/ManageList";
import StatsBar from "./components/StatsBar";

// TESTING TOOL: pretend it's N days from now. Keep it 0 for real use!
// (see the "Test it" section for how to use it)
const DEBUG_DAY_OFFSET = 0;

export default function App() {
  // ---------- STATE ----------
  const [tasks, setTasks] = useState(() => loadTasks());
  const [log, setLog] = useState(() => loadLog());
  const [realNow, setRealNow] = useState(new Date());
  const [view, setView] = useState("today");
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null); // the little pop-up message

  // "now" = the real time, shifted by the debug offset (0 = no shift)
  const now = new Date(realNow.getTime() + DEBUG_DAY_OFFSET * 86400000);

  // ---------- EFFECTS ----------
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveLog(log);
  }, [log]);

  useEffect(() => {
    const timer = setInterval(() => setRealNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  // Hide the toast after 3.5 seconds. Each new toast restarts the timer.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  // ---------- DERIVED DATA ----------
  const today = todayKey(now);
  const todayEntry = log[today]; // undefined if you haven't done anything yet
  const doneIds = Object.keys(todayEntry?.done ?? {});

  const todaysTasks = tasks
    .filter((t) => t.days.includes(now.getDay()))
    .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

  const doneCount = todaysTasks.filter((t) => doneIds.includes(t.id)).length;

  const xp = totalXp(log); // everything ever earned
  const info = levelInfo(xp); // level, title, progress
  const streaks = getStreaks(log, today);
  const xpToday = dayXp(todayEntry);

  const dateLabel = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // ---------- ACTIONS ----------
  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    // 1. Today's entry (or an empty one) and a copy of its "done" list
    const entry = todayEntry ?? { done: {}, perfect: false, comeback: false };
    const done = { ...entry.done };

    // 2. Tick or untick. When ticking we save the XP it's worth RIGHT NOW.
    const completing = !(id in done);
    if (completing) done[id] = task.xp;
    else delete done[id];

    // 3. Work out the bonuses for the new situation
    const perfect = todaysTasks.length > 0 && todaysTasks.every((t) => t.id in done);
    const comeback = Object.keys(done).length > 0 && isComeback(log, today);

    // 4. Save the new log (a new object, so React notices)
    const newLog = { ...log, [today]: { done, perfect, comeback } };
    setLog(newLog);

    // 5. Pick a message, most exciting first
    if (completing) {
      const levelBefore = levelInfo(totalXp(log)).level;
      const levelAfter = levelInfo(totalXp(newLog)).level;

      let text = randomCheer();
      if (levelAfter > levelBefore) {
        text = `⬆️ LEVEL UP! You're level ${levelAfter} now!`;
      } else if (perfect && !entry.perfect) {
        text = `🌟 PERFECT DAY! +${PERFECT_BONUS} bonus XP`;
      } else if (comeback && !entry.comeback) {
        text = `🤗 Welcome back! +${COMEBACK_BONUS} comeback XP. No guilt, just vibes.`;
      }
      setToast({ text }); // a new object each time, so the timer restarts
    }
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
            <StatsBar xp={xp} info={info} streaks={streaks} />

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
                  {doneCount} / {todaysTasks.length} done · {xpToday} XP today
                  {todayEntry?.perfect && " · 🌟 Perfect day!"}
                  {todayEntry?.comeback && " · 🤗 Comeback!"}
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

      {/* The pop-up message. `fixed` pins it to the screen, whatever you scroll. */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded border-2 border-black bg-yellow-200 px-4 py-2 font-bold shadow-lg">
          {toast.text}
        </div>
      )}
    </div>
  );
}