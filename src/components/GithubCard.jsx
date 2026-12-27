import Card from "./Card";
import BarChart from "./BarChart";
import { useGithubProfile } from "../useGithubProfile";
import { useGithubActivity } from "../useGithubActivity";
import { addDays, daysBetween, todayKey } from "../dateUtils";

// "5 min ago", "3 h ago"
function ago(minutes) {
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  return `${Math.floor(minutes / 60)} h ago`;
}

export default function GithubCard({ settings, now }) {
  const username = settings.githubUsername.trim();
  // The same rule as the navbar: profile off or no username = no requests.
  const active = settings.showProfile && username !== "";

  // Hooks must always be called, so we pass "" when inactive (that means "do nothing")
  const profile = useGithubProfile(active ? username : "");
  const { data, failed, savedAt, refresh } = useGithubActivity(active ? username : "");

  if (!active) {
    return (
      <Card title="GitHub" icon="branch">
        <p className="text-gray-500">
          Turn on your profile and set a GitHub username in Settings to see your stats here.
        </p>
      </Card>
    );
  }

  // ----- numbers -----
  // The last 14 days, oldest first. Day-of-month numbers keep the labels short.
  const bars = Array.from({ length: 14 }, (_, i) => {
    const date = addDays(now, i - 13);
    return {
      label: i === 13 ? "•" : String(date.getDate()),
      value: data?.pushesByDay[todayKey(date)] ?? 0,
      highlight: i === 13,
    };
  });
  const totalPushes = bars.reduce((sum, b) => sum + b.value, 0);

  const daysSince = data?.lastPushAt
    ? daysBetween(todayKey(new Date(data.lastPushAt)), todayKey(now))
    : null;

  let sinceText = "none in recent activity";
  if (daysSince === 0) sinceText = "today";
  else if (daysSince === 1) sinceText = "yesterday";
  else if (daysSince !== null) sinceText = `${daysSince} days ago`;

  const minutesAgo = savedAt ? Math.max(0, Math.floor((now.getTime() - savedAt) / 60000)) : null;

  return (
    <Card title="GitHub">
      <div className="grid gap-4 md:grid-cols-3">
        {/* left: the numbers */}
        <div>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="font-bold underline"
          >
            @{username}
          </a>

          <div className="mt-2 flex gap-4 text-sm">
            <span>
              📁 <b>{profile?.publicRepos ?? "–"}</b> repos
            </span>
            <span>
              👥 <b>{profile?.followers ?? "–"}</b> followers
            </span>
          </div>

          <p className="mt-3 text-sm text-gray-600">Last push</p>
          <p className="text-2xl font-bold">{sinceText}</p>
          {data?.lastRepo && <p className="text-xs text-gray-500">in {data.lastRepo}</p>}

          {daysSince !== null && daysSince >= 2 && (
            <p className="mt-2 text-xs text-orange-600">
              It's been a few days. A tiny commit still counts!
            </p>
          )}
        </div>

        {/* right: the chart */}
        <div className="md:col-span-2">
          <BarChart data={bars} color="bg-green-400" highlightColor="bg-yellow-300" height={120} />
          <p className="mt-2 text-xs text-gray-500">
            Pushes per day, past 14 days · {totalPushes} total
          </p>
        </div>
      </div>

      {/* footer: status + refresh */}
      <div className="mt-3 flex items-center justify-between border-t-2 border-dashed border-gray-300 pt-2 text-xs text-gray-500">
        <span>
          {failed
            ? "Couldn't reach GitHub, showing your last saved copy."
            : minutesAgo === null
            ? "Loading..."
            : `Updated ${ago(minutesAgo)} · public activity only, can lag behind`}
        </span>
        <button
          onClick={refresh}
          disabled={minutesAgo !== null && minutesAgo < 1} // 1-minute cooldown protects the rate limit
          className="rounded border-2 border-black bg-white px-2 py-0.5 font-bold disabled:border-gray-300 disabled:text-gray-300"
        >
          ↻ Refresh
        </button>
      </div>
    </Card>
  );
}