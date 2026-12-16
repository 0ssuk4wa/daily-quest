# 🗡️ Daily Quest

A personal, gamified daily checklist dashboard that runs locally in your browser.
Built as a learning project with **Vite + React + Tailwind CSS**.

## ✨ Features (v0.4.0)

- 📊 Dashboard with cards: today's quests, level, streak strip, week-ahead chart, XP per day, and 7-day completion rate
- 📉 Charts drawn with plain HTML (no chart library)

## 🚀 Getting Started

**Requirements:** [Node.js](https://nodejs.org) 20 or newer

```bash
git clone https://github.com/0ssuk4wa/daily-quest.git
cd daily-quest
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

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
├── storage.js            # All localStorage reading/writing
├── seedTasks.js          # Preloaded starter quests
└── components/
    ├── Dashboard.jsx     # Card grid layout for the Today view
    ├── Card.jsx          # Reusable card box
    ├── BarChart.jsx      # Bar chart drawn with plain divs
    ├── StreakStrip.jsx   # Streak numbers + 7-day strip
    ├── StatsBar.jsx      # Level and XP progress bar
    ├── TodayList.jsx     # Today's quests, overdue highlighting
    ├── TaskForm.jsx      # Add/edit quest form
    └── ManageList.jsx    # Edit/delete all quests
```

## 🧰 Tech Stack

| Tool | Why |
|---|---|
| [React](https://react.dev) | Builds the UI from reusable components |
| [Vite](https://vite.dev) | Dev server and bundler |
| [Tailwind CSS](https://tailwindcss.com) | Utility-class styling |

No other dependencies.

## 🗺️ Roadmap

- [x] **v0.1.0**: Basic checklist, preloaded tasks with links, persistence
- [x] **Days, time windows, categories**, and a smart "today only" view with overdue highlighting
- [x] **Gamification**: XP, levels, streaks, perfect-day bonus, gentle comeback mechanic
- [x] **Dashboard layout** with graphs (streak strip, week-ahead bars, completion rate)
- [ ] **Daily panel**: quote of the day, Japanese word of the day, English word of the day
- [ ] **GitHub stats card** (repos, recent pushes, days since last commit)
- [ ] **Browser notifications** for approaching or missed tasks
- [ ] **Cartoon polish**: hand-drawn font, wobbly borders, tilted cards, doodle icons
- [ ] Export / import backup

## ⚠️ Known Limitations

- Data is stored per browser, per computer. Clearing site data erases progress.

## 📝 License

MIT. See [LICENSE](LICENSE).
