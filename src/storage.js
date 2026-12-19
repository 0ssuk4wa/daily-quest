import { seedTasks } from "./seedTasks";

const TASKS_KEY = "dailyQuest:tasks:v2";
const LOG_KEY = "dailyQuest:log:v3";
const SETTINGS_KEY = "dailyQuest:settings:v1";

// What settings look like before you change anything.
// Set githubUsername to "" if you'd rather start with no picture.
export const DEFAULT_SETTINGS = {
  showProfile: true, // master switch for the profile in the navbar
  name: "", // empty = fall back to your username
  githubUsername: "0ssuk4wa", // only used to load your public GitHub picture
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