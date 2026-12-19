// A "custom hook": a function starting with `use` that can hold state and effects.
// Give it a username, get back that person's GitHub profile (or null).
import { useState, useEffect } from "react";
import { loadProfileCache, saveProfileCache } from "./storage";

const MAX_AGE = 6 * 60 * 60 * 1000; // refresh after 6 hours (in milliseconds)

export function useGithubProfile(username) {
  const clean = username.trim();
  // Holds the answer of the most recent fetch, plus WHO it was for
  const [fetched, setFetched] = useState({ username: "", data: null });

  useEffect(() => {
    if (!clean) return; // empty username: do nothing

    // A saved profile younger than 6 hours? No need to ask GitHub again.
    const cached = loadProfileCache(clean);
    if (cached && Date.now() - cached.savedAt < MAX_AGE) return;

    // `ignore` lets us throw away an answer that arrives too late
    // (e.g. you changed the username while the request was running).
    let ignore = false;

    fetch(`https://api.github.com/users/${encodeURIComponent(clean)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then((data) => {
        if (ignore) return;
        // Keep only what we need. Milestone 6 will use repos and followers.
        const profile = {
          login: data.login,
          name: data.name, // null if you never set one on GitHub
          publicRepos: data.public_repos,
          followers: data.followers,
        };
        saveProfileCache(clean, profile);
        setFetched({ username: clean, data: profile });
      })
      .catch(() => {
        // Offline, rate-limited or user not found: stay quiet, fallbacks handle it
      });

    return () => {
      ignore = true; // cleanup runs when the username changes or the component goes away
    };
  }, [clean]);

  // Best answer available: a fresh fetch, else whatever is saved, else nothing
  const live = fetched.username === clean ? fetched.data : null;
  return live ?? loadProfileCache(clean)?.data ?? null;
}