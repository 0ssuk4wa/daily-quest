// ALL the game rules live here: XP, levels, streaks, bonuses.
// No React in this file, just plain functions, so it's easy to read and tweak.
import { daysBetween } from "./dateUtils";

export const PERFECT_BONUS = 25; // XP for finishing every quest of the day
export const COMEBACK_BONUS = 15; // XP for your first quest after a break
export const GRACE_DAYS = 1; // how many missed days a streak forgives

export const LEVEL_TITLES = [
  "Sleepy Slime",
  "Brave Beginner",
  "Doodle Knight",
  "Quest Apprentice",
  "Sketchbook Hero",
  "Ink Wizard",
  "Legend of the Margins",
];

const CHEERS = [
  "Look at you go! ✨",
  "Quest crushed! 💥",
  "Tiny victory, big vibes 🎉",
  "Your future self says thanks 💌",
  "Another one bites the dust 🦆",
  "That's the spirit! 🔥",
  "Smooth like butter 🧈",
];

export const randomCheer = () => CHEERS[Math.floor(Math.random() * CHEERS.length)];

// XP earned on ONE day: finished quests + bonuses.
// `entry` looks like { done: { taskId: xp }, perfect: bool, comeback: bool }
export function dayXp(entry) {
  if (!entry) return 0;
  const fromTasks = Object.values(entry.done ?? {}).reduce((sum, xp) => sum + xp, 0);
  return (
    fromTasks +
    (entry.perfect ? PERFECT_BONUS : 0) +
    (entry.comeback ? COMEBACK_BONUS : 0)
  );
}

// All the XP you've ever earned = add up every day in the log
export function totalXp(log) {
  return Object.values(log).reduce((sum, entry) => sum + dayXp(entry), 0);
}

// Total XP needed to REACH a level: lv2 = 100, lv3 = 300, lv4 = 600 ...
const xpForLevel = (level) => 50 * level * (level - 1);

// From total XP, work out level, title and progress toward the next level
export function levelInfo(xp) {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;

  const start = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    into: xp - start, // XP gained inside this level
    needed: next - start, // XP this level asks for in total
    percent: Math.round(((xp - start) / (next - start)) * 100),
  };
}

// Dates (sorted, oldest first) on which you finished at least one quest.
// "2026-12-09" style keys sort correctly as plain text.
function activeDays(log) {
  return Object.keys(log)
    .filter((day) => Object.keys(log[day].done ?? {}).length > 0)
    .sort();
}

// Current and best streak. A gap of up to GRACE_DAYS missed days is forgiven.
export function getStreaks(log, today) {
  const days = activeDays(log);
  let run = 0;
  let best = 0;
  let prev = null;

  for (const day of days) {
    // gap of 1 = consecutive days, 2 = one missed day (forgiven)
    run = prev && daysBetween(prev, day) <= GRACE_DAYS + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = day;
  }

  // The streak is only "alive" if your last active day is recent enough
  const alive = prev !== null && daysBetween(prev, today) <= GRACE_DAYS + 1;
  return {
    current: alive ? run : 0,
    best,
    needsToday: alive && prev !== today, // alive, but today's quest isn't done yet
  };
}

// Is the quest you're finishing TODAY a comeback? (a break of 2+ missed days)
export function isComeback(log, today) {
  const before = activeDays(log).filter((day) => day < today);
  if (before.length === 0) return false; // brand new, nothing to come back from
  return daysBetween(before[before.length - 1], today) > GRACE_DAYS + 1;
}