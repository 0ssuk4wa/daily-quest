// Everything about reminders EXCEPT React: deciding who needs a nudge, and showing it.
import { timeToMinutes } from "./dateUtils";

// Does this browser have the Notification API at all?
export const notificationsSupported = () =>
  typeof window !== "undefined" && "Notification" in window;

// Is `nowMin` (minutes since midnight) inside the quiet window?
// The window can wrap past midnight (22:00 -> 08:00), so there are two cases.
// Same start and end time = quiet hours switched off.
export function inQuietHours(nowMin, start, end) {
  if (!start || !end) return false;
  const s = timeToMinutes(start);
  const e = timeToMinutes(end);
  if (s === e) return false;
  return s < e ? nowMin >= s && nowMin < e : nowMin >= s || nowMin < e;
}

// DECIDE: which quests need a nudge right now?
// Unfinished quests with a deadline become either:
//   "late"  = the deadline has passed
//   "soon"  = the deadline is within `lead` minutes
// Each gets a key so we can remember we already sent it.
export function findDue(tasks, doneIds, nowMin, lead) {
  const due = [];
  for (const task of tasks) {
    if (!task.time || doneIds.includes(task.id)) continue; // no deadline, or already done
    const until = timeToMinutes(task.time) - nowMin; // minutes left (negative = late)
    if (until < 0) due.push({ key: `late:${task.id}`, kind: "late", task });
    else if (until <= lead) due.push({ key: `soon:${task.id}`, kind: "soon", task });
  }
  return due;
}

// Shows one notification. Returns true if it worked.
// try/catch because some browsers (like Chrome on Android) throw an error here.
function show(title, body) {
  try {
    // `tag` makes a new notification replace the old one instead of piling up
    const n = new Notification(title, { body, tag: "daily-quest" });
    n.onclick = () => {
      window.focus(); // clicking it brings the dashboard tab forward
      n.close();
    };
    return true;
  } catch {
    return false;
  }
}

// ACT: one reminder gets its own message, several get bundled into one.
export function notifyDue(due) {
  if (due.length === 1) {
    const { kind, task } = due[0];
    if (kind === "late") {
      show("🗡️ Quest overdue", `${task.title} was due at ${task.time}. A tiny start still counts!`);
    } else {
      show("🗡️ Quest coming up", `${task.title} is due at ${task.time}.`);
    }
    return;
  }
  show(`🗡️ ${due.length} quests need you`, due.map((d) => d.task.title).join(", "));
}

// Used by the "Send test notification" button in Settings
export const sendTest = () =>
  show("🗡️ Daily Quest", "It works! Reminders will look like this.");