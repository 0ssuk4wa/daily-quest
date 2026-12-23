// Sounds and confetti. No React in here, just plain functions.

// ---------- SOUNDS (Web Audio API) ----------
// The browser's "audio context" is the speaker system. We make it on first use,
// which is always inside a click, because browsers block sound before a click.
let audio = null;

function getAudio() {
  if (!audio) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null; // very old browser: stay silent
    audio = new AudioCtx();
  }
  if (audio.state === "suspended") audio.resume();
  return audio;
}

// One beep. `startAfter` = seconds from now, `length` = how long it rings.
// The volume ramps up and down quickly so it doesn't click or pop.
function tone(freq, startAfter, length, type = "triangle", volume = 0.12) {
  const ctx = getAudio();
  if (!ctx) return;
  const start = ctx.currentTime + startAfter;

  const osc = ctx.createOscillator(); // makes the wave
  const gain = ctx.createGain(); // the volume knob
  osc.type = type;
  osc.frequency.value = freq; // pitch in Hz

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);

  osc.connect(gain);
  gain.connect(ctx.destination); // destination = your speakers
  osc.start(start);
  osc.stop(start + length + 0.05);
}

// Play a list of pitches one after another, `step` seconds apart
const notes = (list, step, length) => list.forEach((f, i) => tone(f, i * step, length));

// One sound per kind of moment. The names match the `kind` used in App.jsx.
export const sounds = {
  tick: () => notes([660, 880], 0.07, 0.15), // quest done: quick two-note pop
  untick: () => tone(300, 0, 0.12, "sine", 0.08), // un-ticked: soft low blip
  comeback: () => notes([440, 554, 659], 0.12, 0.3), // warm, gentle rise
  perfect: () => notes([523, 659, 784, 1047], 0.1, 0.28), // happy arpeggio
  level: () => notes([392, 523, 659, 784, 1047], 0.09, 0.3), // little fanfare
};

// ---------- CONFETTI ----------
const COLORS = ["#f472b6", "#facc15", "#38bdf8", "#4ade80", "#fb923c", "#a78bfa"];
const rand = (min, max) => min + Math.random() * (max - min);

// Makes `count` pieces with random looks. Call it from a click handler
// (not while drawing), because it uses randomness.
export function makeConfetti(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: rand(0, 100), // % across the screen
    size: rand(7, 13), // px
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    delay: rand(0, 0.5), // seconds before it starts falling
    duration: rand(1.8, 3.2), // seconds to fall
    drift: rand(-120, 120), // px it sways sideways
    round: Math.random() < 0.3, // some circles, mostly rectangles
  }));
}