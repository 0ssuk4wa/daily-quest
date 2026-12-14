import { seedTasks } from "./seedTasks.js";

const KEY = "dailyQuest:tasks:v1"

export function loadTasks() {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : seedTasks; // CHANGED: nothing saved? use the seeds
    } catch {
        return seedTasks; // CHANGED: broken save? fall back to the seeds
    }
}

export function saveTasks(tasks) {
    localStorage.setItem(KEY, JSON.stringify(tasks));
}
