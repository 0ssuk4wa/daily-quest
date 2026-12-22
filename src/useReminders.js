import { useEffect, useRef } from "react";
import { todayKey, minutesNow } from "./dateUtils";
import { loadNotified, saveNotified } from "./storage";
import { notificationsSupported, findDue, inQuietHours, notifyDue } from "./notifications";

// Call this once in App. It checks for reminders once per minute.
export function useReminders({ todaysTasks, doneIds, now, settings }) {
  // A "sticky note" holding the latest data. Writing to it doesn't redraw anything.
  const latest = useRef(null);

  // No dependency list = runs after EVERY render, so the note is always fresh.
  useEffect(() => {
    latest.current = { todaysTasks, doneIds, now, settings };
  });

  // This number changes once per minute. That's our "run the check" trigger.
  const minute = Math.floor(now.getTime() / 60000);

  useEffect(() => {
    const cur = latest.current; // read the sticky note
    if (!cur.settings.notificationsOn) return;
    if (!notificationsSupported() || Notification.permission !== "granted") return;

    const nowMin = minutesNow(cur.now);
    // Quiet hours: do nothing. We don't mark anything as sent, so those
    // reminders simply arrive (grouped) once the quiet time ends.
    if (inQuietHours(nowMin, cur.settings.quietStart, cur.settings.quietEnd)) return;

    // Which reminders are due, minus the ones we already sent today?
    const today = todayKey(cur.now);
    const sent = loadNotified(today);
    const due = findDue(cur.todaysTasks, cur.doneIds, nowMin, cur.settings.leadMinutes).filter(
      (r) => !sent.includes(r.key)
    );
    if (due.length === 0) return;

    // Save "already sent" BEFORE showing, so a double run can never double-notify
    saveNotified(today, [...sent, ...due.map((r) => r.key)]);
    notifyDue(due);
  }, [minute]);
}