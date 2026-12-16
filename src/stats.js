// Turns your everyday tasks + log into chart-ready lists. Plain functions, no React

import { DAY_NAMES, addDays, todayKey } from "./dateUtils";
import { dayXp } from "./game";

// The next 7 days (today first): how many quests are scheduled on each.
// Output looks like: [{ label: "Today", value: 4, highlight: true }, ...]
export function weekAhead(tasks, now) {
    return Array.from({ length: 7}, (_, i) => {
        const date = addDays(now, i);
        return {
            label: i === 0 ? "Today" : DAY_NAMES[date.getDate()],
            value: tasks.filter((t) => t.days.includes(date.getDay())).length,
            highlight: i === 0,
        };
    });
}

// The last `n` days, OLDEST FIRST, ending today.
// `endDaysAgo` slides the window back: 7 = the 7 days BEFORE this week.
export function lastDays(log, tasks, now, n = 7, endDaysAgo = 0) {
  return Array.from({ length: n }, (_, i) => {
    const date = addDays(now, i - (n - 1) - endDaysAgo);
    const key = todayKey(date);
    const entry = log[key]; // undefined if nothing happened that day
    const done = entry?.done ?? {};

    // Quests that were scheduled on that weekday, and how many of them got finished
    const scheduled = tasks.filter((t) => t.days.includes(date.getDay()));
    const finished = scheduled.filter((t) => t.id in done).length;

    return {
      key,
      label: DAY_NAMES[date.getDay()],
      isToday: endDaysAgo === 0 && i === n - 1,
      xp: dayXp(entry),
      active: Object.keys(done).length > 0, // finished at least one quest
      scheduled: scheduled.length,
      done: finished,
    };
  });
}

// % of scheduled quests you finished. Returns null when there's nothing to judge.
// Days BEFORE your very first logged day are ignored, so a brand-new
// account doesn't start at 0% for days you never even used the app.
export function completionRate(days, firstKey) {
  if (!firstKey) return null;
  const counted = days.filter((d) => d.key >= firstKey && d.scheduled > 0);
  const scheduled = counted.reduce((sum, d) => sum + d.scheduled, 0);
  if (scheduled === 0) return null;
  const done = counted.reduce((sum, d) => sum + d.done, 0);
  return Math.round((done / scheduled) * 100);
}