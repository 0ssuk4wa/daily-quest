import { useState, useEffect } from "react";
import { loadTasks, saveTasks } from "./storage";
import AddTaskForm from "./components/AddTaskForm"
import TaskList from "./components/TaskList"

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      done: false,
    };
    setTasks((currentTasks) => [...currentTasks, newTask]);
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((t) => (t.id == id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <dir className="min-h-screen bg-yellow-50 p-6">
      <div className="mx-auto max-w-md">
        <h1 className="mb-4 text-3xl font-bold">Daily Quest</h1>
        <AddTaskForm onAdd={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      </div>
    </dir>
  );
}
