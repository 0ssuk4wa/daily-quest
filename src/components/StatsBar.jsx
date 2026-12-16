// Level + XP progress bar. It lives inside a Card now, so it has no border of its own.
// Streaks moved to StreakStrip.
export default function StatsBar({ xp, info }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-bold">
          Lv {info.level} · {info.title}
        </span>
        <span className="text-sm text-gray-600">{xp} XP total</span>
      </div>

      {/* A progress bar is a box inside a box. The inner width is a percentage. */}
      <div className="mt-2 h-4 w-full overflow-hidden rounded border-2 border-black bg-gray-100">
        <div className="h-full bg-pink-400" style={{ width: `${info.percent}%` }} />
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {info.into} / {info.needed} XP to level {info.level + 1}
      </p>
    </div>
  );
}