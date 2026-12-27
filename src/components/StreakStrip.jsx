import Icon from "./Icon";
// Streak numbers + the 7 little day boxes (like WaniKani's "Study Streak" strip).
// days = the output of lastDays(), oldest first.
export default function StreakStrip({ days, streaks }) {
  return (
    <div>
      <div className="flex items-baseline gap-2">
        <span className="flex items-center gap-1 text-3xl font-bold">
          <Icon name="flame" size="0.9em" className="text-orange-500" /> {streaks.current}
        </span>
        <span className="text-sm text-gray-600">
          day streak · 🏆 best {streaks.best}
        </span>
      </div>

      <div className="mt-3 flex gap-1">
        {days.map((d) => {
          // Done = green. Today but not done yet = dashed. Missed = grey.
          const style = d.active
            ? "border-black bg-green-300"
            : d.isToday
            ? "border-dashed border-black bg-white"
            : "border-gray-300 bg-gray-100 text-gray-400";

          return (
            <div
              key={d.key}
              className={`flex flex-1 flex-col items-center rounded border-2 py-1 text-xs font-bold ${style}`}
            >
              <span>{d.label}</span>
              <span>{d.active ? "✓" : "·"}</span>
            </div>
          );
        })}
      </div>

      {streaks.needsToday && (
        <p className="mt-2 text-xs text-orange-600">
          Finish one quest today to keep your streak alive!
        </p>
      )}
    </div>
  );
}