import Icon from "./Icon";

// The reusable box every dashboard section sits in.
// `icon` is a name from Icon.jsx. `color` is a FULL Tailwind class (like "bg-pink-100"),
// because Tailwind can't see class names that are built from pieces.
export default function Card({ title, icon, children, color = "bg-white", className = "" }) {
  return (
    <section
      className={`sketch-shadow rounded border-2 border-black p-4 ${color} ${className}`}
    >
      {title && (
        <h2 className="mb-3 flex items-center gap-2 text-xl font-bold">
          {icon && <Icon name={icon} size="1.2em" />}
          {/* The wavy underline sits on the words only, not on the icon */}
          <span className="doodle-underline">{title}</span>
        </h2>
      )}
      {children}
    </section>
  );
}