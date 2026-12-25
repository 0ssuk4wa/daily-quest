// Building, downloading and VALIDATING backup files. No React in here.
import { DEFAULT_SETTINGS } from "./storage";
import { CATEGORIES } from "./config";
import { todayKey } from "./dateUtils";

const APP_NAME = "daily-quest";
const FORMAT_VERSION = 1; // bump this if the file layout ever changes

// ---------- EXPORT ----------
export function buildBackup({ tasks, log, settings }) {
  return {
    app: APP_NAME,
    version: FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    data: { tasks, log, settings },
  };
}

// Turns the backup into text, wraps it in a Blob (a file held in memory),
// and clicks an invisible link to download it.
export function downloadBackup(backup) {
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob); // a temporary "blob:" address for the file
  const link = document.createElement("a");
  link.href = url;
  link.download = `daily-quest-backup-${todayKey()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000); // free the memory afterwards
}

// ---------- CLEANING ----------
// Each cleaner takes untrusted data and returns safe data, or null to drop it.
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

function cleanTask(t) {
  if (!isObject(t)) return null;
  if (typeof t.id !== "string" || typeof t.title !== "string" || !t.title.trim()) return null;

  // Keep only real weekday numbers (0-6), no duplicates
  const days = Array.isArray(t.days)
    ? [...new Set(t.days.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))]
    : [];
  if (days.length === 0) return null; // a quest that never appears is useless, and breaks nothing if dropped

  const xp = Number(t.xp);

  return {
    id: t.id,
    title: t.title.trim().slice(0, 200),
    // Only normal web links. This blocks "javascript:" tricks.
    url: typeof t.url === "string" && /^https?:\/\//i.test(t.url) ? t.url : "",
    category: typeof t.category === "string" && t.category in CATEGORIES ? t.category : "other",
    days,
    time: typeof t.time === "string" && /^\d{2}:\d{2}$/.test(t.time) ? t.time : "",
    xp: Number.isFinite(xp) && xp >= 0 ? Math.min(Math.round(xp), 10000) : 0,
  };
}

function cleanLog(log) {
  const clean = {};
  for (const [day, entry] of Object.entries(log)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !isObject(entry) || !isObject(entry.done)) continue;

    const done = {};
    for (const [id, xp] of Object.entries(entry.done)) {
      if (typeof xp === "number" && Number.isFinite(xp) && xp >= 0) done[id] = xp;
    }
    clean[day] = { done, perfect: entry.perfect === true, comeback: entry.comeback === true };
  }
  return clean;
}

function cleanSettings(raw) {
  const clean = { ...DEFAULT_SETTINGS };
  if (!isObject(raw)) return clean;

  // Take a value only if its type matches the default's type (text for text, etc.)
  for (const key of Object.keys(DEFAULT_SETTINGS)) {
    if (typeof raw[key] === typeof DEFAULT_SETTINGS[key]) clean[key] = raw[key];
  }
  if (![5, 10, 15, 30, 60].includes(clean.leadMinutes)) clean.leadMinutes = DEFAULT_SETTINGS.leadMinutes;
  for (const key of ["quietStart", "quietEnd"]) {
    if (!/^\d{2}:\d{2}$/.test(clean[key])) clean[key] = DEFAULT_SETTINGS[key];
  }
  clean.githubUsername = clean.githubUsername.slice(0, 60);
  clean.name = clean.name.slice(0, 60);
  return clean;
}

// ---------- IMPORT ----------
// Takes the text of a file. Returns { ok: false, error } or { ok: true, data, summary, ... }
export function parseBackup(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: "That file isn't valid JSON. Is it a Daily Quest backup?" };
  }

  if (!isObject(parsed) || parsed.app !== APP_NAME || !isObject(parsed.data)) {
    return { ok: false, error: "This doesn't look like a Daily Quest backup file." };
  }
  if (typeof parsed.version !== "number" || parsed.version > FORMAT_VERSION) {
    return { ok: false, error: "This backup was made by a newer version of the app. Update first." };
  }
  if (!Array.isArray(parsed.data.tasks) || !isObject(parsed.data.log)) {
    return { ok: false, error: "The backup is missing its quests or history." };
  }

  // Clean everything. Duplicate ids are dropped (first one wins).
  const seen = new Set();
  const tasks = [];
  for (const raw of parsed.data.tasks) {
    const task = cleanTask(raw);
    if (task && !seen.has(task.id)) {
      seen.add(task.id);
      tasks.push(task);
    }
  }
  const skipped = parsed.data.tasks.length - tasks.length;

  const log = cleanLog(parsed.data.log);
  const notificationsWereOn = isObject(parsed.data.settings) && parsed.data.settings.notificationsOn === true;

  // Notification permission belongs to each browser, so reminders always come back OFF
  const settings = { ...cleanSettings(parsed.data.settings), notificationsOn: false };

  return {
    ok: true,
    data: { tasks, log, settings },
    skipped,
    notificationsWereOn,
    exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt : null,
    summary: { quests: tasks.length, days: Object.keys(log).length },
  };
}