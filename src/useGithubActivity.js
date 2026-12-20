// Custom hook: give it a username, get back a summary of that person's
// recent PUBLIC GitHub pushes (or null).
import { useState, useEffect } from "react";
import { loadActivityCache, saveActivityCache } from "./storage";
import { todayKey } from "./dateUtils";

const MAX_AGE = 30 * 60 * 1000; // reuse the saved copy for 30 minutes

// Boils up to 100 raw events down to a tiny summary.
// We only look at PushEvents, and only at WHEN and WHERE they happened.
function summarize(events) {
  const pushesByDay = {}; // { "2026-12-15": 2, ... }
  let lastPushAt = null; // ISO text like "2026-12-15T09:30:00Z"
  let lastRepo = null;

  for (const e of events) {
    if (e.type !== "PushEvent") continue;

    // Local date key, so a late-evening push lands on YOUR day, not UTC's
    const key = todayKey(new Date(e.created_at));
    pushesByDay[key] = (pushesByDay[key] ?? 0) + 1;

    // ISO timestamps sort correctly as plain text, so > works for "newer"
    if (!lastPushAt || e.created_at > lastPushAt) {
      lastPushAt = e.created_at;
      lastRepo = e.repo?.name ?? null;
    }
  }

  return { lastPushAt, lastRepo, pushesByDay, eventsSeen: events.length };
}

export function useGithubActivity(username) {
  const clean = username.trim();
  const [fetched, setFetched] = useState({ username: "", data: null, failed: false });
  // Bumping this number re-runs the effect (that's how the refresh button works)
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    if (!clean) return; // empty username: do nothing at all

    // A recent saved copy? Skip the request, unless refresh was pressed.
    const cached = loadActivityCache(clean);
    const fresh = cached && Date.now() - cached.savedAt < MAX_AGE;
    if (fresh && refreshCount === 0) return;

    let ignore = false; // throws away answers that arrive too late

    fetch(
      `https://api.github.com/users/${encodeURIComponent(clean)}/events/public?per_page=100`
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then((events) => {
        if (ignore) return;
        const data = summarize(events);
        saveActivityCache(clean, data);
        setFetched({ username: clean, data, failed: false });
      })
      .catch(() => {
        if (ignore) return;
        // Offline or rate-limited: remember the failure, keep showing the saved copy
        setFetched({ username: clean, data: null, failed: true });
      });

    return () => {
      ignore = true;
    };
  }, [clean, refreshCount]);

  const live = fetched.username === clean ? fetched : null;
  const cached = loadActivityCache(clean);

  return {
    data: live?.data ?? cached?.data ?? null, // best answer available
    failed: live?.failed ?? false,
    savedAt: cached?.savedAt ?? null, // when the saved copy was made
    refresh: () => setRefreshCount((n) => n + 1),
  };
}