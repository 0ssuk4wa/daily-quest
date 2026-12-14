# 🗡️ Daily Quest

A personal, gamified daily checklist dashboard that runs locally in your browser.
Built as a learning project with **Vite + React + Tailwind CSS**.

> **Status:** v0.1.0 (early prototype). Basic checklist only. See the [roadmap](#-roadmap).

## ✨ Features (v0.1.0)

- ✅ Add, complete, and delete tasks
- 🔗 Preloaded starter quests with links to learning sites (WaniKani, Anki, Bunpro, freeCodeCamp, Exercism, GitHub)
- 💾 Saves automatically in your browser (`localStorage`), so tasks survive a refresh
- 🧱 Storage code is isolated in one file (`storage.js`) so a real database can be swapped in later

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
├── App.jsx               # Main component, owns the task state
├── storage.js            # All localStorage reading/writing
├── seedTasks.js          # Preloaded starter tasks
└── components/
    ├── AddTaskForm.jsx   # Input + Add button
    └── TaskList.jsx      # Task rows (checkbox, link, delete)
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
- [ ] **Days, time windows, categories**, and a smart "today only" view with overdue highlighting
- [ ] **Gamification**: XP, levels, streaks, perfect-day bonus, gentle comeback mechanic
- [ ] **Dashboard layout** with graphs (streak strip, week-ahead bars, completion rate)
- [ ] **Daily panel**: quote of the day, Japanese word of the day, English word of the day
- [ ] **GitHub stats card** (repos, recent pushes, days since last commit)
- [ ] **Browser notifications** for approaching or missed tasks
- [ ] **Cartoon polish**: hand-drawn font, wobbly borders, tilted cards, doodle icons
- [ ] Export / import backup

## ⚠️ Known Limitations

- Data is stored per browser, per computer. Clearing site data erases progress.
- Task completion currently doesn't reset daily (fixed with the completion log in the next milestone).

## 📝 License

MIT. See [LICENSE](LICENSE).
