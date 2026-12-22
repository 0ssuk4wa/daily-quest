import { useState, useEffect } from "react";
import { useReminders } from "./useReminders"; // NEW
import {
  loadTasks,
  saveTasks,
  loadLog,
  saveLog,
  loadSettings,
  saveSettings,
} from "./storage";
import { todayKey, minutesNow } from "./dateUtils";
import {
  totalXp,
  levelInfo,
  getStreaks,
  isComeback,
  randomCheer,
  PERFECT_BONUS,
  COMEBACK_BONUS,
} from "./game";
import { QUOTES, JAPANESE_WORDS, ENGLISH_WORDS, pickDaily } from "./dailyContent";
import { useGithubProfile } from "./useGithubProfile"; // NEW
import NavBar from "./components/NavBar";
import TaskForm from "./components/TaskForm";
import ManageList from "./components/ManageList";
import Dashboard from "./components/Dashboard";
import SettingsForm from "./components/SettingsForm";

// TESTING TOOL: pretend it's N days from now. Keep it 0 for real use!
const DEBUG_DAY_OFFSET = 0;

export default function App() {
  // ---------- STATE ----------
  const [tasks, setTasks] = useState(() => loadTasks());
  const [log, setLog] = useState(() => loadLog());
  const [settings, setSettings] = useState(() => loadSettings());
  const [realNow, setRealNow] = useState(new Date());
  const [view, setView] = useState("today"); // "today", "manage" or "settings"
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);

  const now = new Date(realNow.getTime() + DEBUG_DAY_OFFSET * 86400000);

  // ---------- EFFECTS ----------
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveLog(log);
  }, [log]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    const timer = setInterval(() => setRealNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  // ---------- DERIVED DATA ----------
  const today = todayKey(now);
  const todayEntry = log[today];
  const doneIds = Object.keys(todayEntry?.done ?? {});

  const todaysTasks = tasks
    .filter((t) => t.days.includes(now.getDay()))
    .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

    useReminders({ todaysTasks, doneIds, now, settings }); // NEW
    
  const xp = totalXp(log);
  const info = levelInfo(xp);
  const streaks = getStreaks(log, today);
  // NEW: your GitHub profile. An empty username means "don't ask GitHub at all".
  const profile = useGithubProfile(settings.showProfile ? settings.githubUsername : "");
  const quote = pickDaily(QUOTES, now);
  const jp = pickDaily(JAPANESE_WORDS, now);
  const en = pickDaily(ENGLISH_WORDS, now);

  const dateLabel = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // ---------- ACTIONS ----------
  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const entry = todayEntry ?? { done: {}, perfect: false, comeback: false };
    const done = { ...entry.done };

    const completing = !(id in done);
    if (completing) done[id] = task.xp;
    else delete done[id];

    const perfect = todaysTasks.length > 0 && todaysTasks.every((t) => t.id in done);
    const comeback = Object.keys(done).length > 0 && isComeback(log, today);

    const newLog = { ...log, [today]: { done, perfect, comeback } };
    setLog(newLog);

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
      setToast({ text });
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
    <div className="min-h-screen bg-yellow-50">
      {/* Always visible: it's outside the view switch AND sticky */}
      <NavBar quote={quote} jp={jp} en={en} dateLabel={dateLabel} settings={settings} profile={profile} />

      <div className="mx-auto max-w-5xl p-6">
        {editing ? (
          <div className="max-w-md">
            <TaskForm
              key={editing === "new" ? "new" : editing.id}
              initial={editing === "new" ? null : editing}
              onSave={saveTask}
              onCancel={() => setEditing(null)}
            />
          </div>
        ) : (
          <>
            <div className="mb-4 flex gap-2">
              <button onClick={() => setView("today")} className={tabClass("today")}>
                Today
              </button>
              <button onClick={() => setView("manage")} className={tabClass("manage")}>
                Manage
              </button>
              <button onClick={() => setView("settings")} className={tabClass("settings")}>
                Settings
              </button>
            </div>

            {view === "today" && (
              <Dashboard
                tasks={tasks}
                log={log}
                now={now}
                todaysTasks={todaysTasks}
                doneIds={doneIds}
                todayEntry={todayEntry}
                nowMinutes={minutesNow(now)}
                xp={xp}
                info={info}
                streaks={streaks}
                settings={settings}
                onToggle={toggleTask}
              />
            )}

            {view === "manage" && (
              <div className="max-w-md">
                <button
                  onClick={() => setEditing("new")}
                  className="mb-3 rounded border-2 border-black bg-pink-300 px-4 py-2 font-bold"
                >
                  + New quest
                </button>
                <ManageList tasks={tasks} onEdit={setEditing} onDelete={deleteTask} />
              </div>
            )}

            {view === "settings" && (
              <div className="max-w-md">
                <SettingsForm settings={settings} onChange={setSettings} profile={profile} />
              </div>
            )}
          </>
        )}
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded border-2 border-black bg-yellow-200 px-4 py-2 font-bold shadow-lg">
          {toast.text}
        </div>
      )}
    </div>
  );
}