export default function TaskList({ tasks, onToggle, onDelete }) {

  if (tasks.length === 0) {
    return <p className="text-gray-500">No quests yet. Add one above!</p>;
  }

  return (
    <ul className="space-y-2">
      {/* .map turns each task into one row */}
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center gap-3 rounded border-2 border-black bg-white p-3"
        >
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => onToggle(task.id)}
            className="h-5 w-5"
          />

          <span className={`flex-1 ${task.done ? "line-through text-gray-400" : ""}`}>
            {/* Has a url? Make the title a link. Otherwise plain text. */}
            {task.url ? (
              <a
                href={task.url}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                {task.title}
              </a>
            ) : (
              task.title
            )}
          </span>

          <button
            onClick={() => onDelete(task.id)}
            className="font-bold text-red-500"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
