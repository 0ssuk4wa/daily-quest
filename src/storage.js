import { seedTasks } from "./seedTasks.js";

const TASKS_KEY = "dailyQuest:tasks:v2";
const LOG_KEY = "dailyQuest:log:v2";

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