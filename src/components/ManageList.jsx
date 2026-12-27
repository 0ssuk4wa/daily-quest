import { CATEGORIES } from "../config";
import { DAY_NAMES } from "../dateUtils";
import Icon from "./Icon";

export default function ManageList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return <p className="text-gray-500">No quests yet. Add one above!</p>;
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => {
        const cat = CATEGORIES[task.category] ?? CATEGORIES.other;
        const daysLabel =
          task.days.length === 7
            ? "Every day"
            : task.days.map((d) => DAY_NAMES[d]).join(" ");

        return (
          <li
            key={task.id}
            className="flex items-center gap-3 rounded border-2 border-black bg-white p-3"
          >
            <div className="flex-1">
              <div className="font-bold">{task.title}</div>
              <div className="text-xs text-gray-500">
                <Icon name={cat.icon} size="1em" className={cat.tint} /> {cat.label} ·{" "}
                {daysLabel} · {task.time} · {task.xp} XP
              </div>
            </div>
            <button onClick={() => onEdit(task)} className="font-bold text-sky-600">
              Edit
            </button>
            <button onClick={() => onDelete(task.id)} className="font-bold text-red-500">
              ✕
            </button>
          </li>
        );
      })}
    </ul>
  );
}