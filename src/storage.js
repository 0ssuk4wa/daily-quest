import { seedTasks } from "./seedTasks";

// v3 for the log = new shape ({ done, perfect, comeback } per day).
// Tasks keep v2, because their shape didn't change.
const TASKS_KEY = "dailyQuest:tasks:v2";
const LOG_KEY = "dailyQuest:log:v3";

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

// { "2026-12-15": { done: { "task-id": 15 }, perfect: false, comeback: false } }
export const loadLog = () => read(LOG_KEY, {});
export const saveLog = (log) => write(LOG_KEY, log);