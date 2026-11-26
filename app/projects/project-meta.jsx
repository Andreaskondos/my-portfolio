// Helpers for turning the existing `description` strings into readable parts
// without changing the project data itself.
//
// "Some text. \n \n Tech used: A, B, C"  ->  { paragraphs: ["Some text."], tech: ["A","B","C"] }
export function parseDescription(description = "") {
  const [body = "", techRaw = ""] = description.split(/Tech used:/i);
  const paragraphs = body
    .split(/\n\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
  const tech = techRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  return { paragraphs, tech };
}

export function TechChips({ tech, limit = false, className = "" }) {
  if (!tech?.length) return null;
  const shown = limit ? tech.slice(0, limit) : tech;
  const rest = tech.length - shown.length;
  return (
    <ul
      className={`flex flex-wrap gap-1.5 ${className}`}
      aria-label="Technologies used"
    >
      {shown.map((t) => (
        <li
          key={t}
          className="px-2 py-0.5 text-[11px] leading-5 border rounded-full border-zinc-700 text-zinc-300 bg-zinc-900/60"
        >
          {t}
        </li>
      ))}
      {rest > 0 && (
        <li className="px-2 py-0.5 text-[11px] leading-5 border rounded-full border-zinc-800 text-zinc-500">
          +{rest}
        </li>
      )}
    </ul>
  );
}
