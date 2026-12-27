import { CATEGORIES } from "../config";
import { timeToMinutes } from "../dateUtils";
import Icon from "./Icon";

export default function TodayList({ tasks, doneIds, nowMinutes, onToggle }) {
  if (tasks.length === 0) {
    return <p className="text-gray-500">Nothing scheduled today. Enjoy the day off! 🎉</p>;
  }

  return (
    <ul className="space-y-2">
      {tasks.map((task) => {
        const done = doneIds.includes(task.id);
        // Overdue = not done, has a deadline, and that time has passed
        const overdue = !done && task.time && nowMinutes > timeToMinutes(task.time);
        const cat = CATEGORIES[task.category] ?? CATEGORIES.other;

        const rowStyle = done
          ? "border-green-700 bg-green-100"
          : overdue
          ? "border-red-600 bg-red-100"
          : "border-black bg-white";

        return (
          <li
            key={task.id}
            className={`flex items-center gap-3 rounded border-2 p-3 ${rowStyle}`}
          >
            <input
              type="checkbox"
              checked={done}
              onChange={() => onToggle(task.id)}
              className="h-5 w-5"
            />

            <div className="flex-1">
              <div className={done ? "text-gray-400 line-through" : ""}>
                {task.url ? (
                  <a href={task.url} target="_blank" rel="noreferrer" className="underline">
                    {task.title}
                  </a>
                ) : (
                  task.title
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                <span className={`rounded px-1.5 py-0.5 ${cat.badge}`}>
                  <Icon name={cat.icon} size="1em" /> {cat.label}
                </span>
                {task.time && (
                  <span
                    className={`flex items-center gap-1 ${
                      overdue ? "font-bold text-red-600" : "text-gray-500"
                    }`}
                  >
                    <Icon name="clock" size="1em" />
                    {task.time}
                    {overdue && " · overdue!"}
                  </span>
                )}
              </div>
            </div>

            <span className="font-bold text-purple-600">+{task.xp}</span>
          </li>
        );
      })}
    </ul>
  );
}