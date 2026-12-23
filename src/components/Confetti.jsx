// Draws one burst of confetti. It only DISPLAYS the pieces App gives it.
// The animation itself lives in index.css (.confetti-piece).
export default function Confetti({ pieces }) {
  return (
    <div aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 0.55,
            backgroundColor: p.color,
            borderRadius: p.round ? "50%" : "2px",
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--drift": `${p.drift}px`, // a CSS variable the keyframes read
          }}
        />
      ))}
    </div>
  );
}