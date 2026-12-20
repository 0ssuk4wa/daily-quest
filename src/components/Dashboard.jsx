import Card from "./Card";
import StatsBar from "./StatsBar";
import StreakStrip from "./StreakStrip";
import BarChart from "./BarChart";
import TodayList from "./TodayList";
import GithubCard from "./GithubCard";
import { weekAhead, lastDays, completionRate } from "../stats";
import { dayXp } from "../game";

// The card grid for the Today view. App hands us the data, we arrange it.
export default function Dashboard({
  tasks,
  log,
  now,
  todaysTasks,
  doneIds,
  todayEntry,
  nowMinutes,
  xp,
  info,
  streaks,
  settings,
  onToggle,
}) {
  // ---------- numbers for the cards ----------
  const week = lastDays(log, tasks, now, 7); // this week
  const before = lastDays(log, tasks, now, 7, 7); // the 7 days before that
  const firstKey = Object.keys(log).sort()[0]; // your very first logged day
  const rate = completionRate(week, firstKey);
  const prevRate = completionRate(before, firstKey);

  const ahead = weekAhead(tasks, now);
  const xpPerDay = week.map((d) => ({
    label: d.label,
    value: d.xp,
    highlight: d.isToday,
  }));

  const doneCount = todaysTasks.filter((t) => doneIds.includes(t.id)).length;
  const percentDone = todaysTasks.length
    ? Math.round((doneCount / todaysTasks.length) * 100)
    : 0;

  // ---------- the layout ----------
  // Phone: one column. Wide screen (lg): 3 columns.
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* Big card: spans 2 of the 3 columns */}
      <Card title="Today's quests" className="lg:col-span-2">
        <p className="mb-2 font-bold">
          {doneCount} / {todaysTasks.length} done · {dayXp(todayEntry)} XP today
          {todayEntry?.perfect && " · 🌟 Perfect day!"}
          {todayEntry?.comeback && " · 🤗 Comeback!"}
        </p>
        <div className="mb-3 h-3 overflow-hidden rounded border-2 border-black bg-gray-100">
          <div className="h-full bg-green-400" style={{ width: `${percentDone}%` }} />
        </div>
        <TodayList
          tasks={todaysTasks}
          doneIds={doneIds}
          nowMinutes={nowMinutes}
          onToggle={onToggle}
        />
      </Card>

      {/* Right column: two stacked cards */}
      <div className="space-y-4">
        <Card title="Level">
          <StatsBar xp={xp} info={info} />
        </Card>
        <Card title="Study streak">
          <StreakStrip days={week} streaks={streaks} />
        </Card>
      </div>

      {/* Bottom row: three small cards */}
      <Card title="Week ahead">
        <BarChart data={ahead} color="bg-sky-300" highlightColor="bg-yellow-300" />
        <p className="mt-2 text-xs text-gray-500">Quests scheduled per day</p>
      </Card>

      <Card title="XP per day">
        <BarChart data={xpPerDay} color="bg-pink-400" highlightColor="bg-yellow-300" />
        <p className="mt-2 text-xs text-gray-500">Past 7 days</p>
      </Card>

      <Card title="Completion rate">
        <p className="text-4xl font-bold">{rate === null ? "–" : `${rate}%`}</p>
        <p className="text-sm text-gray-600">Quests finished, past 7 days</p>
        <p className="mt-3 border-t-2 border-dashed border-gray-300 pt-2 text-sm">
          Previous period: <b>{prevRate === null ? "–" : `${prevRate}%`}</b>
        </p>
      </Card>

      {/* NEW: full-width GitHub card at the very bottom */}
      <div className="lg:col-span-3">
        <GithubCard settings={settings} now={now} />
      </div>
    </div>
  );
}