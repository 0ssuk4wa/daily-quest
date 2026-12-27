// Doodle icons, drawn by hand as SVG paths on a 24 x 24 grid.
// Usage: <Icon name="flame" /> or <Icon name="star" size="1.4em" className="text-pink-500" />
//
// How to add your own: draw on a 24x24 grid, then write the shape as a path.
//   M x y = move the pen   L x y = straight line   C ... = curve   Z = close the shape
// Keep the lines a little wobbly. That's the whole style!

const ICONS = {
  sword: (
    <>
      <path d="M19.2 3.9 C14.5 8.6 10 13 6.1 17.1" />
      <path d="M5.4 12.7 L10.6 17.8" />
      <path d="M6.1 17.1 L3.4 20.6" />
      <path d="M19.2 3.9 L20.3 3.5 L19.9 4.8" />
    </>
  ),
  torii: (
    <>
      <path d="M3 6.6 C8 5.2 16 5.2 21 6.6" />
      <path d="M5.2 10.3 C9 9.8 15 9.8 18.8 10.3" />
      <path d="M7 10.4 L6.8 20" />
      <path d="M17 10.4 L17.2 20" />
      <path d="M12 6 L12 10" />
    </>
  ),
  code: (
    <>
      <path d="M8.5 7 L3.5 12 L8.5 17" />
      <path d="M15.5 7 L20.5 12 L15.5 17" />
      <path d="M13.6 5.5 L10.4 18.5" />
    </>
  ),
  heart: (
    <path d="M12 20 C5 15.2 3.2 11.6 3.6 8.6 C4 5.6 7.6 4.2 10 6.2 C11 7 11.6 7.8 12 8.6 C12.4 7.8 13 7 14 6.2 C16.4 4.2 20 5.6 20.4 8.6 C20.8 11.6 19 15.2 12 20 Z" />
  ),
  star: (
    <path d="M12 3.5 L14.5 9 L20.5 9.6 L16 13.6 L17.4 19.6 L12 16.5 L6.6 19.6 L8 13.6 L3.5 9.6 L9.5 9 Z" />
  ),
  flame: (
    <path d="M12 3.5 C12.8 7 16.5 8.5 16.5 13.2 C16.5 16.6 14.6 19.6 12 19.8 C9.2 19.6 7.5 17 7.5 14 C7.5 12 8.6 10.8 9.4 9.6 C9.8 11 10.6 11.6 11.2 11.6 C11.6 9 10.8 6 12 3.5 Z" />
  ),
  calendar: (
    <>
      <path d="M4.4 6.6 L19.6 6.4 L19.4 19.6 L4.6 19.4 Z" />
      <path d="M4.5 10.6 L19.5 10.4" />
      <path d="M8.5 4 L8.5 8" />
      <path d="M15.5 4 L15.5 8" />
    </>
  ),
  sparkles: (
    <>
      <path d="M10 4 C10.6 8.2 11.8 9.4 16 10 C11.8 10.6 10.6 11.8 10 16 C9.4 11.8 8.2 10.6 4 10 C8.2 9.4 9.4 8.2 10 4 Z" />
      <path d="M18 14.5 C18.2 16.2 18.8 16.8 20.5 17 C18.8 17.2 18.2 17.8 18 19.5 C17.8 17.8 17.2 17.2 15.5 17 C17.2 16.8 17.8 16.2 18 14.5 Z" />
    </>
  ),
  target: (
    <>
      <path d="M12 3.4 C16.8 3.2 20.7 7 20.6 12 C20.5 16.8 16.8 20.7 11.9 20.5 C7 20.4 3.3 16.7 3.5 11.8 C3.6 7.3 7.4 3.5 12 3.4 Z" />
      <path d="M12 7.6 C14.6 7.5 16.6 9.5 16.4 12 C16.3 14.5 14.4 16.5 11.9 16.4 C9.4 16.3 7.5 14.4 7.6 11.9 C7.7 9.6 9.6 7.7 12 7.6 Z" />
      <path d="M12 11.3 L12.1 12.3" />
    </>
  ),
  branch: (
    <>
      <circle cx="6" cy="5.2" r="2.2" />
      <circle cx="6" cy="18.8" r="2.2" />
      <circle cx="18" cy="8.2" r="2.2" />
      <path d="M6.1 7.5 L6 16.5" />
      <path d="M18 10.4 C18 14.6 12 13.4 6.2 16.6" />
    </>
  ),
  speech: (
    <path d="M4.4 5.6 L19.6 5.4 L19.5 15.6 L11 15.7 L6.8 19.4 L7 15.7 L4.5 15.6 Z" />
  ),
  book: (
    <>
      <path d="M12 6.5 C9.6 5 6.6 4.8 3.6 5.4 L3.6 18.4 C6.6 17.8 9.6 18 12 19.5 C14.4 18 17.4 17.8 20.4 18.4 L20.4 5.4 C17.4 4.8 14.4 5 12 6.5 Z" />
      <path d="M12 6.5 L12 19.5" />
    </>
  ),
  clock: (
    <>
      <path d="M12 3.6 C16.6 3.4 20.5 7.2 20.4 12 C20.3 16.7 16.6 20.5 11.9 20.4 C7.2 20.3 3.5 16.6 3.6 11.9 C3.7 7.3 7.4 3.7 12 3.6 Z" />
      <path d="M12 7.6 L12 12.2 L15.2 14" />
    </>
  ),
  check: <path d="M4.5 12.8 L9.6 17.6 L19.6 6.4" />,
};

// `size` is any CSS length. "1em" means "as big as the text around me".
export default function Icon({ name, size = "1.1em", className = "" }) {
  const drawing = ICONS[name];
  if (!drawing) return null; // unknown name: draw nothing instead of crashing

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none" // outline only
      stroke="currentColor" // use the surrounding text color
      strokeWidth="2"
      strokeLinecap="round" // rounded line ends = marker feel
      strokeLinejoin="round"
      aria-hidden="true" // the words next to it already say what it means
      className={`inline-block shrink-0 align-[-0.15em] ${className}`}
    >
      {drawing}
    </svg>
  );
}