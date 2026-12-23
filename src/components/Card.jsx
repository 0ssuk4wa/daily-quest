// The reusable box every dashboard section sits in.
// `color` is a FULL Tailwind class (like "bg-pink-100"), because Tailwind
// can't see class names that are built from pieces.
export default function Card({ title, children, color = "bg-white", className = "" }) {
  return (
    <section
      className={`sketch-shadow rounded border-2 border-black p-4 ${color} ${className}`}
    >
      {title && (
        <h2 className="mb-3 text-xl font-bold">
          <span className="doodle-underline">{title}</span>
        </h2>
      )}
      {children}
    </section>
  );
}