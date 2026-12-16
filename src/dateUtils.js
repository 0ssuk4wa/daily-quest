// Plain JavaScript date helpers, no React in here.

// 0 = Sunday ... 6 = Saturday (JavaScript's numbering)
export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// "2026-12-15", the key completions are filed under.
// Built from LOCAL date parts on purpose: toISOString() uses UTC and can
// say "tomorrow" in the evening, which would break streaks.
export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0"); // months start at 0
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// "19:30" -> 1170 (minutes since midnight), so times are easy to compare
export function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function minutesNow(date = new Date()) {
  return date.getHours() * 60 + date.getMinutes();
}

// "2026-12-15" -> a real Date at local midnight
function parseKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// whole days from key `a` to key `b` (b is later = positive).
// Math.round protects us from daylight-saving days being 23 or 25 hours long.
export function daysBetween(a, b) {
  return Math.round((parseKey(b) - parseKey(a)) / 86400000);
}

// NEW: a date n days away (n can be negative). Works on a COPY, so the
// original date is never changed. setDate handles month ends and DST for us.
export function addDays(date, n) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + n);
  return copy;
}