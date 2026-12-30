# 🗡️ Daily Quest

A personal, gamified daily checklist dashboard that runs locally in your browser, and installs as a small offline app.
Built as a learning project with **Vite + React + Tailwind CSS**, styled like a doodled sketchbook.

> **Status:** v0.11.0 (early prototype). See the [roadmap](#️-roadmap).

## ✨ Features

- ✅ Add, edit and delete quests with days, deadlines, categories, XP and optional links
- 📅 Smart "Today" view: only today's quests, sorted by time, with overdue highlighting
- 🔗 Preloaded starter quests linking to learning sites (WaniKani, Anki, Bunpro, freeCodeCamp, Exercism, GitHub)
- 🎮 XP, levels, daily streaks, a perfect-day bonus and a gentle comeback bonus
- 📊 Dashboard cards: today's progress, level, streak strip, week-ahead chart, XP per day and 7-day completion rate
- 📉 Charts drawn with plain HTML (no chart library)
- 🧭 Always-visible navbar with a quote, a Japanese word and an English word of the day
- 👤 Optional profile in the navbar (name and picture from GitHub), with a switch to turn it off
- 🐙 GitHub card: repos, followers, days since your last push and a 14-day push chart
- 🔔 Browser reminders: "coming up" and "overdue" nudges, quiet hours, and grouped notifications
- 🎨 Sketchbook look: handwriting font, wobbly borders, tilted pastel cards, sticker shadows
- ✏️ Hand-drawn SVG doodle icons that take on the surrounding text color
- 🎉 Sound effects (synthesized, no audio files) and confetti on big moments, both switchable
- 💾 Export and import backups as a JSON file, with validation and a preview before anything is replaced
- 📦 Installable and offline-capable (works with the server switched off once installed)
- ⚙️ Settings that save automatically
- 🧱 Saves in your browser (`localStorage`), with storage code isolated in `storage.js` so a real database can be swapped in later

## 🚀 Getting Started

**Requirements:** [Node.js](https://nodejs.org) 20 or newer

```bash
git clone https://github.com/0ssuk4wa/daily-quest.git
cd daily-quest
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173). This is the **development** version, for changing the code.

## 📦 Run it like an app

```bash
npm run app
```

This builds the app and serves it at **http://localhost:4173**, then opens your browser. On Linux and macOS you can also run `./start.sh` (after `chmod +x start.sh`), and on Windows double-click `start.bat`.

**Install it:** in a Chromium browser (Chrome, Chromium, Edge, Brave), click the install icon in the address bar, or find "Install Daily Quest" in the browser menu. The app then opens in its own window and keeps working even when the server is stopped. You only need `npm run app` again to pick up code changes.

**Important: your data does not move between the two versions.** Browsers keep `localStorage` per *origin* (address and port), so `localhost:5173` (dev) and `localhost:4173` (app) are separate. Use **Settings → Backup** to export from one and import into the other. The app's port is fixed on purpose, so your data stays put.

## 🎮 How the game works

| Rule | Details |
|---|---|
| **XP** | Each finished quest earns its XP. The XP is saved at the moment you finish, so editing or deleting a quest later never changes your history. |
| **Levels** | Level 2 at 100 XP, level 3 at 300, level 4 at 600, and so on. Seven level titles. |
| **Streak** | A day counts when you finish at least one quest. One missed day is forgiven. |
| **Perfect day** | +25 XP for finishing every quest scheduled that day. |
| **Comeback** | After a longer break, your first quest back earns +15 XP. No guilt, just vibes. |

All the numbers live at the top of `src/game.js`, so they're easy to tweak.

## 💾 Backups

Your data lives only in your browser, so back it up. In **Settings → Backup**:

- **Export** downloads one JSON file with your quests, history and settings.
- **Import** reads a backup file and shows a preview ("12 quests, 40 days, 1,350 XP") before changing anything. Confirming **replaces** everything currently in the browser.
- Imported files are checked and cleaned first: invalid quests are skipped, only `http(s)` links are kept, and files that aren't Daily Quest backups are refused.
- Reminders always come back **switched off** after an import, because notification permission belongs to each browser. Turn them on again in Settings.
- The file contains your name and GitHub username, so don't post it publicly.

## 🎉 Sounds and confetti

Every finished quest plays a short sound and shows a silly message. Level-ups, perfect days and comebacks each get their own jingle, plus a burst of confetti. Turn either off in **Settings → Fun**. If your computer is set to "reduce motion", confetti and tilting are disabled automatically.

## 🔔 How reminders work

Turn them on in **Settings → Reminders**. The browser asks for permission once.

- Each unfinished quest with a deadline gets at most **two reminders a day**: "coming up" (5 to 60 minutes before, your choice) and "overdue".
- If several are due at once, you get **one grouped notification** instead of a burst.
- **Quiet hours** (default 22:00 to 08:00) hold reminders back. They arrive afterwards, grouped.
- Reminders that were already sent are remembered for the day, so refreshing the page never repeats them.

## 🔒 Privacy and network

Everything is stored in your browser only. The only network requests the app makes go to GitHub's public API (`api.github.com`), to load your profile (name, picture, repo and follower counts) and your recent public push activity. It uses no token, caches the profile for 6 hours and the activity for 30 minutes, and sends nothing at all while the profile is switched off in Settings or no username is set. The handwriting font and the icons are bundled with the app, so no font or icon service is contacted. The offline helper (service worker) only saves the app's own files and never touches requests to other sites. Reminders, sounds and backups are created locally by your browser.

## 📁 Project Structure

```
├── index.html            # The single page the app loads into
├── start.sh / start.bat  # One-step launchers for `npm run app`
├── public/               # Copied into the build untouched
│   ├── icon.svg          # App icon (a doodled sword)
│   ├── manifest.webmanifest  # The app's "ID card" (name, colors, icon)
│   └── sw.js             # Service worker: offline support
└── src/
    ├── main.jsx              # Entry point: font, <App />, service worker registration
    ├── index.css             # Tailwind + the sketchbook styles (wobble, tilt, confetti)
    ├── App.jsx               # State, clock, actions, view switching
    ├── config.js             # Categories (labels, icons, colors)
    ├── dateUtils.js          # Date and time helpers
    ├── game.js               # Game rules: XP, levels, streaks, bonuses
    ├── stats.js              # Turns tasks + log into chart-ready data
    ├── dailyContent.js       # Quotes, Japanese words, English words
    ├── fun.js                # Synthesized sounds and confetti pieces
    ├── notifications.js      # Reminder rules + showing notifications
    ├── useReminders.js       # Checks for due reminders once a minute
    ├── useGithubProfile.js   # Fetches and caches your GitHub profile
    ├── useGithubActivity.js  # Fetches and summarizes your recent pushes
    ├── backup.js             # Building, downloading and validating backup files
    ├── storage.js            # All localStorage reading/writing
    ├── seedTasks.js          # Preloaded starter quests
    └── components/
        ├── Icon.jsx          # Hand-drawn SVG doodle icons
        ├── NavBar.jsx        # Sticky top bar: daily content + profile
        ├── Dashboard.jsx     # Card grid layout for the Today view
        ├── Card.jsx          # Reusable card box
        ├── BarChart.jsx      # Bar chart drawn with plain divs
        ├── StreakStrip.jsx   # Streak numbers + 7-day strip
        ├── StatsBar.jsx      # Level and XP progress bar
        ├── GithubCard.jsx    # Repos, followers, last push, 14-day chart
        ├── Confetti.jsx      # One burst of falling confetti
        ├── TodayList.jsx     # Today's quests, overdue highlighting
        ├── TaskForm.jsx      # Add/edit quest form
        ├── ManageList.jsx    # Edit/delete all quests
        ├── SettingsForm.jsx  # Profile and reminder settings (autosaved)
        ├── FunSettings.jsx   # Sound and confetti switches
        └── BackupSettings.jsx # Export / import backup, with preview
```

## 🧰 Tech Stack

| Tool | Why |
|---|---|
| [React](https://react.dev) | Builds the UI from reusable components |
| [Vite](https://vite.dev) | Dev server, bundler and preview server |
| [Tailwind CSS](https://tailwindcss.com) | Utility-class styling |
| [@fontsource/patrick-hand](https://fontsource.org/fonts/patrick-hand) | Handwriting font, bundled locally (works offline) |

The service worker and manifest are hand-written, so there's no PWA plugin.

## 🛠️ Customizing

- **Quests:** use the Manage tab, or edit the starters in `src/seedTasks.js`.
- **Categories:** add a line in `src/config.js` (label, emoji, icon name and colors).
- **Icons:** every icon is a few lines of SVG in `src/components/Icon.jsx`. Draw on a 24 by 24 grid, add an entry, and use it with `<Icon name="yourname" />`.
- **Quotes and words:** add entries to the lists in `src/dailyContent.js`. Each list repeats after 30 days.
- **Game rules:** change the bonuses, grace days and level curve in `src/game.js`.
- **Look and feel:** card colors are in `src/components/Dashboard.jsx`. Tilt, wobble and shadows are in `src/index.css`. Sounds and confetti colors are in `src/fun.js`.
- **App icon and colors:** `public/icon.svg` and `public/manifest.webmanifest`.
- **Profile, reminders, fun and backups:** change them in the Settings tab.
- **Testing dates:** set `DEBUG_DAY_OFFSET` in `src/App.jsx` to preview future days. Keep it `0` for normal use.
- **Forcing a fresh offline copy:** change the `CACHE` name in `public/sw.js` (for example `v1` to `v2`).

## 🗺️ Roadmap

- [x] **Basic checklist** with preloaded quests and links
- [x] **Days, time windows, categories**, and a smart "today only" view with overdue highlighting
- [x] **Gamification**: XP, levels, streaks, perfect-day bonus, gentle comeback mechanic
- [x] **Dashboard layout** with graphs (streak strip, week-ahead bars, completion rate)
- [x] **Daily navbar**: quote, Japanese word and English word of the day, optional profile
- [x] **GitHub stats card** (repos, followers, days since last push, 14-day push chart)
- [x] **Browser notifications** for approaching or missed quests
- [x] **Cartoon polish**: handwriting font, wobbly borders, tilted cards, confetti and sounds
- [x] **Export / import backup**
- [x] **Hand-drawn SVG doodle icons** to replace emoji
- [x] **Packaging**: installable offline app and launcher scripts
- [ ] In-app "Install" button
- [ ] Merge-style import (combine two computers' histories)
- [ ] GitHub contribution heatmap (needs an access token)

## ⚠️ Known Limitations

- Data is stored per browser, per computer, and per address. The dev version (port 5173) and the app (port 4173) keep separate data, so move it with a backup. Clearing site data erases progress, so export a backup now and then.
- There is no automatic sync between computers. Importing a backup **replaces** everything, so the last import wins.
- The built app can't be opened by double-clicking `dist/index.html`, because browsers block ES modules on `file://` pages. Use `npm run app`.
- Installing as an app works in Chromium browsers. Firefox on desktop doesn't install web apps. Phones can't reach `localhost` on your computer, so this is a desktop feature.
- The installed app only picks up code changes after you rebuild with `npm run app`.
- Completion rates for past days use your current quest list, so editing quests can shift old percentages slightly.
- The daily quotes and words are a hand-written starter set of 30 each. Double-check any Japanese words against a dictionary such as [jisho.org](https://jisho.org).
- The GitHub card counts **pushes**, not commits, and only sees **public** activity. It looks at your last 100 public events, and GitHub's activity feed can lag behind real time.
- GitHub's public API allows 60 requests per hour per IP. The app caches results and rate-limits its refresh button to stay well under that.
- Reminders only work while the app is open in a browser tab or installed window. Browsers may delay timers in background tabs by a minute or so, and your operating system's Do Not Disturb mode can hide notifications.
- Icons are SVG, but pop-up messages, notifications and the category dropdown still use emoji, which look different on every operating system. The handwriting font has no kanji, so Japanese text uses your system font.
- Sounds only play after your first click on the page, because browsers block audio before that.

## 📝 License

MIT. See [LICENSE](LICENSE).