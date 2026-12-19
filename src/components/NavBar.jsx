import { useState } from "react";

// Round profile picture. If there's no username, or the image fails to load,
// it shows a letter in a circle instead.
function Avatar({ username, name }) {
  const [broken, setBroken] = useState(false);

  if (username && !broken) {
    return (
      <img
        src={`https://github.com/${encodeURIComponent(username)}.png?size=80`}
        alt={`${name}'s profile picture`}
        onError={() => setBroken(true)} // image failed? switch to the fallback
        className="h-10 w-10 rounded-full border-2 border-black bg-gray-100 object-cover"
      />
    );
  }

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black bg-pink-200 text-lg font-bold">
      {Array.from(name)[0]?.toUpperCase()}
    </div>
  );
}

// A small labelled box for one "of the day" item
function Chip({ label, children }) {
  return (
    <div className="min-w-0 rounded border-2 border-black bg-yellow-50 px-3 py-2">
      <p className="text-[10px] font-bold uppercase tracking-wide text-gray-500">{label}</p>
      {children}
    </div>
  );
}

export default function NavBar({ quote, jp, en, dateLabel, settings }) {
  // Only matters on phones: is the daily row expanded?
  const [open, setOpen] = useState(false);

  const username = settings.githubUsername.trim();
  const displayName = settings.name.trim() || username || "Adventurer";

  return (
    // sticky + top-0 = stays pinned to the top while the page scrolls under it.
    // z-10 keeps it above the content.
    <header className="sticky top-0 z-10 border-b-2 border-black bg-white">
      <div className="mx-auto max-w-5xl px-6 py-3">
        {/* ----- top row: title, profile, phone toggle ----- */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold leading-tight">🗡️ Daily Quest</h1>
            <p className="text-xs text-gray-600">{dateLabel}</p>
          </div>

          <div className="flex items-center gap-3">
            {settings.showProfile && (
              <div className="flex items-center gap-2">
                <span className="hidden font-bold sm:inline">{displayName}</span>
                {/* key={username} gives a fresh Avatar (with a fresh "broken" state)
                    whenever the username changes */}
                <Avatar key={username} username={username} name={displayName} />
              </div>
            )}

            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="rounded border-2 border-black bg-white px-2 py-1 text-sm font-bold lg:hidden"
            >
              {open ? "▲" : "▼"} Daily
            </button>
          </div>
        </div>

        {/* ----- daily row -----
            Phone: hidden until you tap "Daily".
            Desktop (lg): always a 3-column grid. `lg:grid` beats `hidden` at that width. */}
        <div className={`mt-3 gap-2 lg:grid-cols-3 ${open ? "grid" : "hidden"} lg:grid`}>
          <Chip label="💬 Quote of the day">
            <p
              className="text-sm italic lg:line-clamp-2"
              title={`${quote.text} — ${quote.author}`} // full text on hover
            >
              “{quote.text}”{" "}
              <span className="not-italic text-gray-600">— {quote.author}</span>
            </p>
          </Chip>

          <Chip label="🇯🇵 Japanese word">
            <p className="flex flex-wrap items-baseline gap-x-2">
              {/* Big text: the kanji if there is one, otherwise the kana itself */}
              <span className="text-2xl font-bold">{jp.kanji ?? jp.kana}</span>
              {jp.kanji && <span>{jp.kana}</span>}
              <span className="text-xs text-gray-500">{jp.romaji}</span>
            </p>
            <p className="text-sm font-bold lg:truncate" title={jp.meaning}>
              {jp.meaning}
            </p>
          </Chip>

          <Chip label="🔤 English word">
            <p className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">{en.word}</span>
              <span className="text-xs text-gray-500">{en.pos}</span>
            </p>
            <p className="text-sm lg:truncate" title={en.meaning}>
              {en.meaning}
            </p>
          </Chip>
        </div>
      </div>
    </header>
  );
}