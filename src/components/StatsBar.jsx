// Shows level, XP progress bar and streaks. It only DISPLAYS numbers
// that App worked out. No game logic in here.
export default function StatsBar({ xp, info, streaks }) {
  return (
    <div className="mb-4 rounded border-2 border-black bg-white p-3">
      <div className="flex items-baseline justify-between">
        <span className="font-bold">
          Lv {info.level} · {info.title}
        </span>
        <span className="text-sm text-gray-600">{xp} XP total</span>
      </div>

      {/* A progress bar is just a box inside a box. The inner width is a percentage. */}
      <div className="mt-2 h-4 w-full overflow-hidden rounded border-2 border-black bg-gray-100">
        <div className="h-full bg-pink-400" style={{ width: `${info.percent}%` }} />
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {info.into} / {info.needed} XP to level {info.level + 1}
      </p>

      <div className="mt-3 flex gap-4 text-sm font-bold">
        <span>🔥 {streaks.current}-day streak</span>
        <span>🏆 Best: {streaks.best}</span>
      </div>

      {streaks.needsToday && (
        <p className="mt-1 text-xs text-orange-600">
          Finish one quest today to keep your streak alive!
        </p>
      )}
    </div>
  );
}