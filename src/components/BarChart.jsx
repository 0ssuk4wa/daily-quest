// A vertical bar chart made of plain <div>s.
// data = [{ label: "Mon", value: 3, highlight: false }, ...]
// Colors are passed in as FULL Tailwind class names (Tailwind can't see pieces).
export default function BarChart({
  data,
  color = "bg-pink-400",
  highlightColor = "bg-yellow-300",
  height = 140,
}) {
  // The tallest bar decides the scale. The `, 1` stops us dividing by zero.
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end">
          <span className="text-xs font-bold">{d.value}</span>
          {/* The bar: its height is a percentage of the column. 70% leaves room for the labels. */}
          <div
            className={`w-full rounded-t border-2 border-black ${
              d.highlight ? highlightColor : color
            }`}
            style={{ height: `${(d.value / max) * 70}%` }}
          />
          <span className="text-xs text-gray-600">{d.label}</span>
        </div>
      ))}
    </div>
  );
}