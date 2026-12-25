import { useState } from "react";
import { buildBackup, downloadBackup, parseBackup } from "../backup";
import { loadLastBackup, saveLastBackup } from "../storage";
import { totalXp } from "../game";
import { daysBetween, todayKey } from "../dateUtils";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB. localStorage can't hold more than this anyway.
const NUDGE_AFTER_DAYS = 14;

export default function BackupSettings({ tasks, log, settings, now, onRestore }) {
  const [lastBackup, setLastBackup] = useState(() => loadLastBackup());
  const [pending, setPending] = useState(null); // a checked backup, waiting for your OK
  const [status, setStatus] = useState(null); // { ok, text } message under the buttons

  // ----- export -----
  function handleExport() {
    downloadBackup(buildBackup({ tasks, log, settings }));
    const stamp = new Date().toISOString();
    saveLastBackup(stamp);
    setLastBackup(stamp);
    setStatus({ ok: true, text: "Backup downloaded. Keep it somewhere safe!" });
  }

  // ----- import step 1: read and check the file (nothing changes yet) -----
  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = ""; // reset, so picking the same file again still works
    if (!file) return;

    setPending(null);
    setStatus(null);

    if (file.size > MAX_BYTES) {
      setStatus({ ok: false, text: "That file is too big to be a backup (over 5 MB)." });
      return;
    }

    try {
      const result = parseBackup(await file.text());
      if (result.ok) setPending(result);
      else setStatus({ ok: false, text: result.error });
    } catch {
      setStatus({ ok: false, text: "Couldn't read that file." });
    }
  }

  // ----- import step 2: you said yes -----
  function confirmImport() {
    onRestore(pending.data);
    const { quests, days } = pending.summary;
    let text = `Restored ${quests} quests and ${days} days of history.`;
    if (pending.skipped > 0) text += ` ${pending.skipped} invalid quest(s) were skipped.`;
    if (pending.notificationsWereOn) {
      text += " Reminders are switched off, so turn them back on in Reminders above.";
    }
    setStatus({ ok: true, text });
    setPending(null);
  }

  // ----- the gentle "back up soon" nudge -----
  const daysSince = lastBackup
    ? daysBetween(todayKey(new Date(lastBackup)), todayKey(now))
    : null;
  const hasProgress = Object.keys(log).length > 0;
  const needsNudge = hasProgress && (daysSince === null || daysSince >= NUDGE_AFTER_DAYS);

  let lastText = "never";
  if (daysSince === 0) lastText = "today";
  else if (daysSince === 1) lastText = "yesterday";
  else if (daysSince !== null) lastText = `${daysSince} days ago`;

  return (
    <div className="space-y-3 rounded border-2 border-black bg-white p-4">
      <h2 className="text-xl font-bold">Backup</h2>
      <p className="text-sm text-gray-600">
        Your quests, history and settings live only in this browser. A backup file lets
        you move to another computer or recover after clearing site data.
      </p>
      <p className="text-sm">
        Last backup: <b>{lastText}</b>
      </p>
      {needsNudge && (
        <p className="text-sm text-orange-600">
          You've got progress worth protecting. Download a backup!
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleExport}
          className="press sketch-shadow-sm rounded border-2 border-black bg-pink-300 px-3 py-1 font-bold"
        >
          ⬇ Export backup
        </button>

        {/* The real file input is hidden. The label is the pretty button that opens it. */}
        <label className="press sketch-shadow-sm cursor-pointer rounded border-2 border-black bg-yellow-200 px-3 py-1 font-bold">
          ⬆ Import backup
          <input type="file" accept=".json,application/json" onChange={handleFile} className="hidden" />
        </label>
      </div>

      {/* The preview: shown after a good file is chosen, before anything changes */}
      {pending && (
        <div className="space-y-2 rounded border-2 border-dashed border-black bg-yellow-50 p-3">
          <p className="font-bold">This backup contains:</p>
          <p className="text-sm">
            {pending.summary.quests} quests · {pending.summary.days} days of history ·{" "}
            {totalXp(pending.data.log)} XP
            {pending.exportedAt &&
              ` · made ${new Date(pending.exportedAt).toLocaleDateString()}`}
          </p>
          <p className="text-sm text-red-600">
            Importing <b>replaces</b> everything currently in this browser. Export first if
            you're not sure.
          </p>
          <div className="flex gap-2">
            <button
              onClick={confirmImport}
              className="press sketch-shadow-sm rounded border-2 border-black bg-pink-300 px-3 py-1 font-bold"
            >
              Replace my data
            </button>
            <button
              onClick={() => setPending(null)}
              className="press sketch-shadow-sm rounded border-2 border-black bg-white px-3 py-1 font-bold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {status && (
        <p className={`text-sm font-bold ${status.ok ? "text-green-700" : "text-red-600"}`}>
          {status.text}
        </p>
      )}
    </div>
  );
}