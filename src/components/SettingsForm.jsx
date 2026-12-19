// Edits the settings object. No Save button: every change goes straight
// up to App, which saves it automatically.
// `profile` = what we fetched from GitHub (or null), used for hints.
export default function SettingsForm({ settings, onChange, profile }) {
  function update(field, value) {
    onChange({ ...settings, [field]: value });
  }

  const off = !settings.showProfile;
  const inputClass =
    "w-full rounded border-2 border-black bg-white p-2 disabled:bg-gray-100 disabled:text-gray-400";

  return (
    <div className="space-y-4 rounded border-2 border-black bg-white p-4">
      <h2 className="text-xl font-bold">Settings</h2>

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
          Used to load your public profile picture and name from github.com. Leave
          it empty for no picture. Nothing is requested while the profile is off.
        </span>
      </label>
    </div>
  );
}