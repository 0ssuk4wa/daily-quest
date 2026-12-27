// Shared settings live here. Add a category = add a line.
//   emoji = used where only plain text works (like the form's dropdown)
//   icon  = a name from Icon.jsx, used everywhere else
//   badge = background color, `tint` = icon color
//
// Tailwind gotcha: write class names out IN FULL ("bg-pink-200").
// Never build them from pieces like `bg-${color}-200`.

export const CATEGORIES = {
  japanese: { label: "Japanese", emoji: "🇯🇵", icon: "torii", badge: "bg-pink-200", tint: "text-pink-600" },
  coding: { label: "Coding", emoji: "💻", icon: "code", badge: "bg-sky-200", tint: "text-sky-600" },
  health: { label: "Health", emoji: "💪", icon: "heart", badge: "bg-green-200", tint: "text-green-600" },
  other: { label: "Other", emoji: "⭐", icon: "star", badge: "bg-yellow-200", tint: "text-yellow-600" },
};