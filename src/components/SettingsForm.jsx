import { useState } from "react";
import { notificationsSupported, sendTest } from "../notifications";

// Edits the settings object. No Save button: every change goes straight
// up to App, which saves it automatically.
// `profile` = what we fetched from GitHub (or null), used for hints.
export default function SettingsForm({ settings, onChange, profile }) {
  // The browser's permission isn't React state, so we copy it into some.
  const [permission, setPermission] = useState(() =>
    notificationsSupported() ? Notification.permission : "unsupported"
  );

  function update(field, value) {
    onChange({ ...settings, [field]: value });
  }

  // Ticking the box asks for permission first. We only switch reminders on if it's granted.
  async function toggleReminders(checked) {
    if (!checked) {
      update("notificationsOn", false);
      return;
    }
    let result = permission;
    if (result !== "granted") {
      result = await Notification.requestPermission(); // the browser's pop-up appears here
      setPermission(result);
    }
    update("notificationsOn", result === "granted");
  }

  const off = !settings.showProfile;
  const cantNotify = permission === "unsupported" || permission === "denied";
  const inputClass =
    "w-full rounded border-2 border-black bg-white p-2 disabled:bg-gray-100 disabled:text-gray-400";

  return (
    <div className="space-y-6">
      {/* ---------- profile ---------- */}
      <div className="space-y-4 rounded border-2 border-black bg-white p-4">
        <h2 className="text-xl font-bold">Profile</h2>

        <label className="flex items-center gap-2 font-bold">
          <input
            type="checkbox"
            checked={settings.showProfile}
            onChange={(e) => update("showProfile", e.target.checked)}
            className="h-5 w-5"
          />
          Show my profile in the navbar
        </label>

        <label className="block">
          <span className="font-bold">Display name</span>
          <input
            value={settings.name}
            onChange={(e) => update("name", e.target.value)}
            disabled={off}
            className={inputClass}
            placeholder={profile?.name ?? "Leave empty to use your GitHub name"}
          />
          <span className="text-xs text-gray-500">
            {profile?.name
              ? `Empty = "${profile.name}" from GitHub.`
              : "Empty = your GitHub name, or your username if you haven't set one."}
          </span>
        </label>

        <label className="block">
          <span className="font-bold">GitHub username</span>
          <input
            value={settings.githubUsername}
            onChange={(e) => update("githubUsername", e.target.value)}
            disabled={off}
            className={inputClass}
            placeholder="e.g. 0ssuk4wa"
          />
          <span className="text-xs text-gray-500">
            Used to load your public profile picture, name and push activity from
            github.com. Nothing is requested while the profile is off.
          </span>
        </label>
      </div>

      {/* ---------- reminders ---------- */}
      <div className="space-y-4 rounded border-2 border-black bg-white p-4">
        <h2 className="text-xl font-bold">Reminders</h2>

        <label className="flex items-center gap-2 font-bold">
          <input
            type="checkbox"
            checked={settings.notificationsOn}
            onChange={(e) => toggleReminders(e.target.checked)}
            disabled={cantNotify}
            className="h-5 w-5"
          />
          Remind me about quests
        </label>

        {permission === "unsupported" && (
          <p className="text-sm text-red-600">This browser doesn't support notifications.</p>
        )}
        {permission === "denied" && (
          <p className="text-sm text-red-600">
            Notifications are blocked for this site. Allow them via the 🔒 icon next to
            the address bar, then reload the page.
          </p>
        )}

        <label className="block">
          <span className="font-bold">Remind me before a deadline</span>
          <select
            value={settings.leadMinutes}
            onChange={(e) => update("leadMinutes", Number(e.target.value))}
            className={inputClass}
          >
            {[5, 10, 15, 30, 60].map((m) => (
              <option key={m} value={m}>
                {m} minutes before
              </option>
            ))}
          </select>
        </label>

        <div>
          <span className="font-bold">Quiet hours</span>
          <div className="flex items-center gap-2">
            <input
              type="time"
              value={settings.quietStart}
              onChange={(e) => update("quietStart", e.target.value)}
              className={inputClass}
            />
            <span>to</span>
            <input
              type="time"
              value={settings.quietEnd}
              onChange={(e) => update("quietEnd", e.target.value)}
              className={inputClass}
            />
          </div>
          <span className="text-xs text-gray-500">
            No reminders in this window. They wait and arrive afterwards. Set both
            times the same to turn quiet hours off.
          </span>
        </div>

        <button
          onClick={sendTest}
          disabled={permission !== "granted"}
          className="rounded border-2 border-black bg-pink-300 px-3 py-1 font-bold disabled:border-gray-300 disabled:bg-gray-100 disabled:text-gray-400"
        >
          Send test notification
        </button>

        <p className="text-xs text-gray-500">
          Reminders only work while this page is open in a browser tab (it can be in the
          background). You get at most two per quest per day: "coming up" and "overdue".
        </p>
      </div>
    </div>
  );
}