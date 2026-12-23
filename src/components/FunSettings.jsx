import { sounds } from "../fun";

// The "Fun" box in Settings. Same autosave idea as the other settings.
export default function FunSettings({ settings, onChange, onTestConfetti }) {
  function update(field, value) {
    onChange({ ...settings, [field]: value });
  }

  return (
    <div className="space-y-3 rounded border-2 border-black bg-white p-4">
      <h2 className="text-xl font-bold">Fun</h2>

      <label className="flex items-center gap-2 font-bold">
        <input
          type="checkbox"
          checked={settings.sounds}
          onChange={(e) => update("sounds", e.target.checked)}
          className="h-5 w-5"
        />
        Sound effects
      </label>

      <label className="flex items-center gap-2 font-bold">
        <input
          type="checkbox"
          checked={settings.confetti}
          onChange={(e) => update("confetti", e.target.checked)}
          className="h-5 w-5"
        />
        Confetti on big moments
      </label>

      <div className="flex gap-2">
        <button
          onClick={sounds.perfect}
          className="press sketch-shadow-sm rounded border-2 border-black bg-pink-300 px-3 py-1 font-bold"
        >
          Test sound
        </button>
        <button
          onClick={onTestConfetti}
          className="press sketch-shadow-sm rounded border-2 border-black bg-yellow-200 px-3 py-1 font-bold"
        >
          Test confetti
        </button>
      </div>

      <p className="text-xs text-gray-500">
        Confetti only appears for level-ups, perfect days and comebacks. If your computer
        is set to "reduce motion", confetti stays hidden either way.
      </p>
    </div>
  );
}