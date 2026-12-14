
export const seedTasks = [
  {
    id: "seed-wanikani",
    title: "WaniKani lessons & reviews",
    url: "https://www.wanikani.com",
    category: "japanese",
    days: [0, 1, 2, 3, 4, 5, 6], // every day
    time: "08:00",
    xp: 20,
    done: false,
  },
  {
    id: "seed-anki",
    title: "Anki flashcards",
    url: "https://ankiweb.net",
    category: "japanese",
    days: [0, 1, 2, 3, 4, 5, 6],
    time: "19:00",
    xp: 15,
    done: false,
  },
  {
    id: "seed-bunpro",
    title: "Bunpro grammar",
    url: "https://bunpro.jp",
    category: "japanese",
    days: [1, 3, 5], // Mon / Wed / Fri
    time: "18:00",
    xp: 15,
    done: false,
  },
  {
    id: "seed-fcc",
    title: "freeCodeCamp lesson",
    url: "https://www.freecodecamp.org",
    category: "coding",
    days: [1, 2, 3, 4, 5], // weekdays
    time: "10:00",
    xp: 25,
    done: false,
  },
  {
    id: "seed-exercism",
    title: "Exercism practice problem",
    url: "https://exercism.org",
    category: "coding",
    days: [2, 4, 6], // Tue / Thu / Sat
    time: "17:00",
    xp: 25,
    done: false,
  },
  {
    id: "seed-commit",
    title: "Make one GitHub commit",
    url: "https://github.com",
    category: "coding",
    days: [0, 1, 2, 3, 4, 5, 6],
    time: "21:00",
    xp: 20,
    done: false,
  },
];
