import { useState, useEffect } from "react";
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
import { useGithubProfile } from "./useGithubProfile";
import { useReminders } from "./useReminders";
import { sounds, makeConfetti } from "./fun";
import NavBar from "./components/NavBar";
import TaskForm from "./components/TaskForm";
import ManageList from "./components/ManageList";
import Dashboard from "./components/Dashboard";
import SettingsForm from "./components/SettingsForm";
import FunSettings from "./components/FunSettings";
import Confetti from "./components/Confetti";
import BackupSettings from "./components/BackupSettings";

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
  const [confetti, setConfetti] = useState(null); // null, or { id, pieces }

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

  // Remove the confetti after it has finished falling
  useEffect(() => {
    if (!confetti) return;
    const timer = setTimeout(() => setConfetti(null), 4500);
    return () => clearTimeout(timer);
  }, [confetti]);

  // ---------- DERIVED DATA ----------
  const today = todayKey(now);
  const todayEntry = log[today];
  const doneIds = Object.keys(todayEntry?.done ?? {});

  const todaysTasks = tasks
    .filter((t) => t.days.includes(now.getDay()))
    .sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

  useReminders({ todaysTasks, doneIds, now, settings });

  const xp = totalXp(log);
  const info = levelInfo(xp);
  const streaks = getStreaks(log, today);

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
  // A fresh burst of confetti. The id changes every time, so React rebuilds the
  // pieces and the animation restarts.
  function burstConfetti() {
    setConfetti({ id: crypto.randomUUID(), pieces: makeConfetti(70) });
  }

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

    // Un-ticking: just a soft blip
    if (!completing) {
      if (settings.sounds) sounds.untick();
      return;
    }

    // Ticking: what kind of moment is this? Most exciting first.
    const levelBefore = levelInfo(totalXp(log)).level;
    const levelAfter = levelInfo(totalXp(newLog)).level;

    let kind = "tick";
    let text = randomCheer();
    if (levelAfter > levelBefore) {
      kind = "level";
      text = `⬆️ LEVEL UP! You're level ${levelAfter} now!`;
    } else if (perfect && !entry.perfect) {
      kind = "perfect";
      text = `🌟 PERFECT DAY! +${PERFECT_BONUS} bonus XP`;
    } else if (comeback && !entry.comeback) {
      kind = "comeback";
      text = `🤗 Welcome back! +${COMEBACK_BONUS} comeback XP. No guilt, just vibes.`;
    }

    setToast({ text });
    if (settings.sounds) sounds[kind](); // the sound matches the moment
    if (settings.confetti && kind !== "tick") burstConfetti(); // confetti only for big moments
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

  // Restore a (checked and cleaned) backup. The auto-save effects write it to localStorage.
  function restoreBackup({ tasks, log, settings }) {
    setTasks(tasks);
    setLog(log);
    setSettings(settings);
  }

  // "press" and "sketch-shadow-sm" live in index.css
  const tabClass = (name) =>
    `press sketch-shadow-sm rounded border-2 border-black px-3 py-1 font-bold ${
      view === name ? "bg-pink-300" : "bg-white"
    }`;

  // ---------- WHAT GETS DRAWN ----------
  return (
    <div className="min-h-screen">
      <NavBar
        quote={quote}
        jp={jp}
        en={en}
        dateLabel={dateLabel}
        settings={settings}
        profile={profile}
      />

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
            <div className="mb-5 flex gap-2">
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
                  className="press sketch-shadow-sm mb-3 rounded border-2 border-black bg-pink-300 px-4 py-2 font-bold"
                >
                  + New quest
                </button>
                <ManageList tasks={tasks} onEdit={setEditing} onDelete={deleteTask} />
              </div>
            )}

            {view === "settings" && (
              <div className="max-w-md space-y-6">
                <SettingsForm settings={settings} onChange={setSettings} profile={profile} />
                <FunSettings
                  settings={settings}
                  onChange={setSettings}
                  onTestConfetti={burstConfetti}
                />
                <BackupSettings
                  tasks={tasks}
                  log={log}
                  settings={settings}
                  now={now}
                  onRestore={restoreBackup}
                />
              </div>
            )}
          </>
        )}
      </div>

      {toast && (
        <div className="toast-pop sketch-shadow fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded border-2 border-black bg-yellow-200 px-4 py-2 font-bold">
          {toast.text}
        </div>
      )}

      {/* key={confetti.id} = a new burst is a brand-new element, so it animates again */}
      {confetti && <Confetti key={confetti.id} pieces={confetti.pieces} />}
    </div>
  );
}