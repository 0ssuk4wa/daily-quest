# 🗡️ Daily Quest

A personal, gamified daily checklist dashboard that runs locally in your browser.
Built as a learning project with **Vite + React + Tailwind CSS**.

> **Status:** v0.7.0 (early prototype). See the [roadmap](#️-roadmap).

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
- ⚙️ Settings that save automatically
- 💾 Saves in your browser (`localStorage`), with storage code isolated in `storage.js` so a real database can be swapped in later

## 🚀 Getting Started

**Requirements:** [Node.js](https://nodejs.org) 20 or newer

```bash
git clone https://github.com/0ssuk4wa/daily-quest.git
cd daily-quest
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## 🎮 How the game works

| Rule | Details |
|---|---|
| **XP** | Each finished quest earns its XP. The XP is saved at the moment you finish, so editing or deleting a quest later never changes your history. |
| **Levels** | Level 2 at 100 XP, level 3 at 300, level 4 at 600, and so on. Seven level titles. |
| **Streak** | A day counts when you finish at least one quest. One missed day is forgiven. |
| **Perfect day** | +25 XP for finishing every quest scheduled that day. |
| **Comeback** | After a longer break, your first quest back earns +15 XP. No guilt, just vibes. |

All the numbers live at the top of `src/game.js`, so they're easy to tweak.

## 🔔 How reminders work

Turn them on in **Settings → Reminders**. The browser asks for permission once.

- Each unfinished quest with a deadline gets at most **two reminders a day**: "coming up" (5 to 60 minutes before, your choice) and "overdue".
- If several are due at once, you get **one grouped notification** instead of a burst.
- **Quiet hours** (default 22:00 to 08:00) hold reminders back. They arrive afterwards, grouped.
- Reminders that were already sent are remembered for the day, so refreshing the page never repeats them.

## 🔒 Privacy and network

Everything is stored in your browser only. The only network requests the app makes go to GitHub's public API (`api.github.com`), to load your profile (name, picture, repo and follower counts) and your recent public push activity. It uses no token, caches the profile for 6 hours and the activity for 30 minutes, and sends nothing at all while the profile is switched off in Settings or no username is set. Reminders are created locally by your browser and never leave your computer.

## 📁 Project Structure

```
src/
├── main.jsx              # Entry point, renders <App />
├── index.css             # Tailwind import
├── App.jsx               # State, clock, actions, view switching
├── config.js             # Categories (shared settings)
├── dateUtils.js          # Date and time helpers
├── game.js               # Game rules: XP, levels, streaks, bonuses
├── stats.js              # Turns tasks + log into chart-ready data
├── dailyContent.js       # Quotes, Japanese words, English words
├── notifications.js      # Reminder rules + showing notifications
├── useReminders.js       # Checks for due reminders once a minute
├── useGithubProfile.js   # Fetches and caches your GitHub profile
├── useGithubActivity.js  # Fetches and summarizes your recent pushes
├── storage.js            # All localStorage reading/writing
├── seedTasks.js          # Preloaded starter quests
└── components/
    ├── NavBar.jsx        # Sticky top bar: daily content + profile
    ├── Dashboard.jsx     # Card grid layout for the Today view
    ├── Card.jsx          # Reusable card box
    ├── BarChart.jsx      # Bar chart drawn with plain divs
    ├── StreakStrip.jsx   # Streak numbers + 7-day strip
    ├── StatsBar.jsx      # Level and XP progress bar
    ├── GithubCard.jsx    # Repos, followers, last push, 14-day chart
    ├── TodayList.jsx     # Today's quests, overdue highlighting
    ├── TaskForm.jsx      # Add/edit quest form
    ├── ManageList.jsx    # Edit/delete all quests
    └── SettingsForm.jsx  # Profile and reminder settings (autosaved)
```

## 🧰 Tech Stack

| Tool | Why |
|---|---|
| [React](https://react.dev) | Builds the UI from reusable components |
| [Vite](https://vite.dev) | Dev server and bundler |
| [Tailwind CSS](https://tailwindcss.com) | Utility-class styling |

No other dependencies.

## 🛠️ Customizing

- **Quests:** use the Manage tab, or edit the starters in `src/seedTasks.js`.
- **Categories:** add a line in `src/config.js`.
- **Quotes and words:** add entries to the lists in `src/dailyContent.js`. Each list repeats after 30 days.
- **Game rules:** change the bonuses, grace days and level curve in `src/game.js`.
- **Profile and reminders:** change them in the Settings tab.
- **Testing dates:** set `DEBUG_DAY_OFFSET` in `src/App.jsx` to preview future days. Keep it `0` for normal use.

## 🗺️ Roadmap

- [x] **Basic checklist** with preloaded quests and links
- [x] **Days, time windows, categories**, and a smart "today only" view with overdue highlighting
- [x] **Gamification**: XP, levels, streaks, perfect-day bonus, gentle comeback mechanic
- [x] **Dashboard layout** with graphs (streak strip, week-ahead bars, completion rate)
- [x] **Daily navbar**: quote, Japanese word and English word of the day, optional profile
- [x] **GitHub stats card** (repos, followers, days since last push, 14-day push chart)
- [x] **Browser notifications** for approaching or missed quests
- [ ] **Cartoon polish**: hand-drawn font, wobbly borders, tilted cards, doodle icons, confetti and sounds
- [ ] **Export / import backup**
- [ ] GitHub contribution heatmap (needs an access token)

## ⚠️ Known Limitations

- Data is stored per browser, per computer. Clearing site data erases progress.
- Completion rates for past days use your current quest list, so editing quests can shift old percentages slightly.
- The daily quotes and words are a hand-written starter set of 30 each. Double-check any Japanese words against a dictionary such as [jisho.org](https://jisho.org).
- The GitHub card counts **pushes**, not commits, and only sees **public** activity. It looks at your last 100 public events, and GitHub's activity feed can lag behind real time.
- GitHub's public API allows 60 requests per hour per IP. The app caches results and rate-limits its refresh button to stay well under that.
- Reminders only work while the app is open in a browser tab (it can be in the background). Browsers may delay timers in background tabs by a minute or so.
- Most mobile browsers don't support these notifications, so treat reminders as a desktop feature. Your operating system's Do Not Disturb mode can also hide them.

## 📝 License

MIT. See [LICENSE](LICENSE).