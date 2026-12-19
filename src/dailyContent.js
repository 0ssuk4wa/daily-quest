// Quotes and words of the day. To add more, just add a line to a list.
// Every list cycles: with 30 entries you get a repeat after 30 days.
import { daysBetween, todayKey } from "./dateUtils";

export const QUOTES = [
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Fall seven times, stand up eight.", author: "Japanese proverb" },
  { text: "Even monkeys fall from trees.", author: "Japanese proverb" },
  { text: "Continuance is power.", author: "Japanese proverb" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
  { text: "Premature optimization is the root of all evil.", author: "Donald Knuth" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler" },
  { text: "Knowing is not enough; we must apply.", author: "Johann Wolfgang von Goethe" },
  { text: "Genius is one percent inspiration and ninety-nine percent perspiration.", author: "Thomas Edison" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Rome wasn't built in a day.", author: "Proverb" },
  { text: "The best time to plant a tree was twenty years ago. The second best time is now.", author: "Proverb" },
  { text: "One time, one meeting.", author: "Japanese saying (一期一会)" },
  { text: "I learned that courage was not the absence of fear, but the triumph over it.", author: "Nelson Mandela" },
  { text: "Do or do not. There is no try.", author: "Yoda" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Will Durant" },
  { text: "Seeing once is better than hearing a hundred times.", author: "Japanese proverb" },
  { text: "Sit on a stone for three years and it will grow warm.", author: "Japanese proverb" },
  { text: "Ever tried. Ever failed. No matter. Try again. Fail again. Fail better.", author: "Samuel Beckett" },
  { text: "Well begun is half done.", author: "Proverb" },
  { text: "Simplicity is prerequisite for reliability.", author: "Edsger Dijkstra" },
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "A smooth sea never made a skilled sailor.", author: "Proverb" },
  { text: "It is not because things are difficult that we do not dare; it is because we do not dare that they are difficult.", author: "Seneca" },
];

// kanji: null means the word has no kanji (e.g. katakana loanwords).
// kana = how it's read/written in kana. romaji = the same in Latin letters.
export const JAPANESE_WORDS = [
  { kanji: "勉強", kana: "べんきょう", romaji: "benkyou", meaning: "study", tag: "noun / する-verb" },
  { kanji: "頑張る", kana: "がんばる", romaji: "ganbaru", meaning: "to do one's best, to persevere", tag: "verb" },
  { kanji: "努力", kana: "どりょく", romaji: "doryoku", meaning: "effort", tag: "noun" },
  { kanji: "習慣", kana: "しゅうかん", romaji: "shuukan", meaning: "habit, custom", tag: "noun" },
  { kanji: "挑戦", kana: "ちょうせん", romaji: "chousen", meaning: "challenge", tag: "noun / する-verb" },
  { kanji: "成長", kana: "せいちょう", romaji: "seichou", meaning: "growth", tag: "noun / する-verb" },
  { kanji: "継続", kana: "けいぞく", romaji: "keizoku", meaning: "continuation", tag: "noun / する-verb" },
  { kanji: "目標", kana: "もくひょう", romaji: "mokuhyou", meaning: "goal, target", tag: "noun" },
  { kanji: "練習", kana: "れんしゅう", romaji: "renshuu", meaning: "practice", tag: "noun / する-verb" },
  { kanji: "毎日", kana: "まいにち", romaji: "mainichi", meaning: "every day", tag: "noun / adverb" },
  { kanji: "宝物", kana: "たからもの", romaji: "takaramono", meaning: "treasure", tag: "noun" },
  { kanji: "夢", kana: "ゆめ", romaji: "yume", meaning: "dream", tag: "noun" },
  { kanji: "笑顔", kana: "えがお", romaji: "egao", meaning: "smiling face, smile", tag: "noun" },
  { kanji: "友達", kana: "ともだち", romaji: "tomodachi", meaning: "friend", tag: "noun" },
  { kanji: "桜", kana: "さくら", romaji: "sakura", meaning: "cherry blossom", tag: "noun" },
  { kanji: "木漏れ日", kana: "こもれび", romaji: "komorebi", meaning: "sunlight filtering through trees", tag: "noun" },
  { kanji: "積ん読", kana: "つんどく", romaji: "tsundoku", meaning: "buying books and leaving them unread in a pile", tag: "noun" },
  { kanji: "一期一会", kana: "いちごいちえ", romaji: "ichigo ichie", meaning: "a once-in-a-lifetime encounter; treasure each moment", tag: "idiom" },
  { kanji: "絆", kana: "きずな", romaji: "kizuna", meaning: "bond, ties between people", tag: "noun" },
  { kanji: "元気", kana: "げんき", romaji: "genki", meaning: "healthy, energetic, in good spirits", tag: "na-adjective" },
  { kanji: "初心", kana: "しょしん", romaji: "shoshin", meaning: "beginner's mind, original intention", tag: "noun" },
  { kanji: "休憩", kana: "きゅうけい", romaji: "kyuukei", meaning: "break, rest", tag: "noun / する-verb" },
  { kanji: "発見", kana: "はっけん", romaji: "hakken", meaning: "discovery", tag: "noun / する-verb" },
  { kanji: "経験", kana: "けいけん", romaji: "keiken", meaning: "experience", tag: "noun / する-verb" },
  { kanji: "集中", kana: "しゅうちゅう", romaji: "shuuchuu", meaning: "concentration, focus", tag: "noun / する-verb" },
  { kanji: "冒険", kana: "ぼうけん", romaji: "bouken", meaning: "adventure", tag: "noun" },
  { kanji: null, kana: "プログラミング", romaji: "puroguramingu", meaning: "programming", tag: "noun (loanword)" },
  { kanji: null, kana: "バグ", romaji: "bagu", meaning: "bug (in software)", tag: "noun (loanword)" },
  { kanji: null, kana: "コーヒー", romaji: "koohii", meaning: "coffee", tag: "noun (loanword)" },
  { kanji: null, kana: "ゲーム", romaji: "geemu", meaning: "game", tag: "noun (loanword)" },
];

export const ENGLISH_WORDS = [
  { word: "ephemeral", pos: "adjective", meaning: "lasting for a very short time" },
  { word: "serendipity", pos: "noun", meaning: "finding something good by happy accident" },
  { word: "resilient", pos: "adjective", meaning: "able to recover quickly from difficulties" },
  { word: "meticulous", pos: "adjective", meaning: "showing great attention to detail" },
  { word: "ubiquitous", pos: "adjective", meaning: "seeming to be present everywhere" },
  { word: "eloquent", pos: "adjective", meaning: "fluent and persuasive in speaking or writing" },
  { word: "pragmatic", pos: "adjective", meaning: "dealing with things sensibly and realistically" },
  { word: "tenacious", pos: "adjective", meaning: "holding on firmly; not giving up" },
  { word: "ambiguous", pos: "adjective", meaning: "open to more than one interpretation" },
  { word: "diligent", pos: "adjective", meaning: "careful and hard-working" },
  { word: "candid", pos: "adjective", meaning: "truthful and straightforward" },
  { word: "lucid", pos: "adjective", meaning: "clearly expressed and easy to understand" },
  { word: "nuance", pos: "noun", meaning: "a subtle difference in meaning, tone or expression" },
  { word: "procrastinate", pos: "verb", meaning: "to put off doing something that needs to be done" },
  { word: "mundane", pos: "adjective", meaning: "ordinary and lacking excitement" },
  { word: "scrutinize", pos: "verb", meaning: "to examine something very closely" },
  { word: "ameliorate", pos: "verb", meaning: "to make something bad a little better" },
  { word: "wanderlust", pos: "noun", meaning: "a strong desire to travel" },
  { word: "petrichor", pos: "noun", meaning: "the pleasant smell of rain falling on dry ground" },
  { word: "quixotic", pos: "adjective", meaning: "extremely idealistic and unrealistic" },
  { word: "benevolent", pos: "adjective", meaning: "kind and well-meaning" },
  { word: "innate", pos: "adjective", meaning: "inborn; natural rather than learned" },
  { word: "perseverance", pos: "noun", meaning: "continuing to try despite difficulty" },
  { word: "conundrum", pos: "noun", meaning: "a confusing problem or question" },
  { word: "inevitable", pos: "adjective", meaning: "certain to happen; unavoidable" },
  { word: "gregarious", pos: "adjective", meaning: "fond of company; sociable" },
  { word: "zeal", pos: "noun", meaning: "great energy or enthusiasm for a cause" },
  { word: "pensive", pos: "adjective", meaning: "deep in thought, often quietly sad" },
  { word: "verbose", pos: "adjective", meaning: "using more words than needed" },
  { word: "nostalgia", pos: "noun", meaning: "a wistful longing for the past" },
];

// Picks today's entry from a list.
// n = days since the anchor date. n % length loops around the list.
// The extra "+ length) % length" keeps the result positive if n is ever negative.
const ANCHOR = "2026-01-01";

export function pickDaily(list, now) {
  const n = daysBetween(ANCHOR, todayKey(now));
  return list[((n % list.length) + list.length) % list.length];
}