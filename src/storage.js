import { seedTasks } from "./seedTasks";

const TASKS_KEY = "dailyQuest:tasks:v2";
const LOG_KEY = "dailyQuest:log:v3";
const SETTINGS_KEY = "dailyQuest:settings:v1";
const PROFILE_KEY = "dailyQuest:githubProfile:v1";
const ACTIVITY_KEY = "dailyQuest:githubActivity:v1";
const NOTIFIED_KEY = "dailyQuest:notified:v1";
const BACKUP_KEY = "dailyQuest:lastBackup:v1";

// What settings look like before you change anything.
export const DEFAULT_SETTINGS = {
  showProfile: true, // master switch for the profile and GitHub features
  name: "", // empty = use the GitHub name, then the username
  githubUsername: "0ssuk4wa", // used to load your public GitHub data
  notificationsOn: false, // reminders are opt-in
  leadMinutes: 15, // "coming up" reminder this many minutes before a deadline
  quietStart: "22:00", // no reminders between these times...
  quietEnd: "08:00", // ...(same time in both boxes = quiet hours off)
  sounds: true, // little sound effects
  confetti: true, // confetti on big moments
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const loadTasks = () => read(TASKS_KEY, seedTasks);
export const saveTasks = (tasks) => write(TASKS_KEY, tasks);

export const loadLog = () => read(LOG_KEY, {});
export const saveLog = (log) => write(LOG_KEY, log);

// Saved settings are laid on top of the defaults, so any setting we add
// in the future automatically gets its default value for old saves.
export const loadSettings = () => ({ ...DEFAULT_SETTINGS, ...read(SETTINGS_KEY, {}) });
export const saveSettings = (settings) => write(SETTINGS_KEY, settings);

// The last GitHub profile we fetched: { username, savedAt, data }.
// Returns null unless it belongs to the username we're asking about.
export function loadProfileCache(username) {
  const entry = read(PROFILE_KEY, null);
  return entry && entry.username === username ? entry : null;
}
export const saveProfileCache = (username, data) =>
  write(PROFILE_KEY, { username, savedAt: Date.now(), data });

// Same idea for the summarized activity feed
export function loadActivityCache(username) {
  const entry = read(ACTIVITY_KEY, null);
  return entry && entry.username === username ? entry : null;
}

export const saveActivityCache = (username, data) =>
  write(ACTIVITY_KEY, { username, savedAt: Date.now(), data });

// Which reminders were already sent today. { day: "2026-12-15", keys: ["soon:seed-anki"] }
// If the saved day isn't `day`, it's old news, so we start with an empty list.
export function loadNotified(day) {
  const entry = read(NOTIFIED_KEY, null);
  return entry && entry.day === day ? entry.keys : [];
}
export const saveNotified = (day, keys) => write(NOTIFIED_KEY, { day, keys });

// NEW: when you last downloaded a backup (an ISO date text, or null).
// Kept OUT of the settings on purpose, so restoring a backup can't overwrite it.
export const loadLastBackup = () => read(BACKUP_KEY, null);
export const saveLastBackup = (isoText) => write(BACKUP_KEY, isoText);