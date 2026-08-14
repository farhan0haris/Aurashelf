import type { ShelfItem } from "@/lib/items";
import { moodEmoji } from "@/lib/constants";

const HUES: Record<string, [string, string]> = {
  calm: ["#d1fae5", "#a7f3d0"],
  happy: ["#fef3c7", "#fde68a"],
  romantic: ["#ffe4e6", "#fecdd3"],
  dark: ["#e4e4e7", "#d4d4d8"],
  emotional: ["#e0e7ff", "#c7d2fe"],
  exciting: ["#ffedd5", "#fed7aa"],
  inspirational: ["#ede9fe", "#ddd6fe"],
  mysterious: ["#f3e8ff", "#e9d5ff"],
};

const FALLBACK_HUES: [string, string][] = [
  ["#f1f5f9", "#e2e8f0"],
  ["#fce7f3", "#fbcfe8"],
  ["#dcfce7", "#bbf7d0"],
  ["#fff7ed", "#fed7aa"],
  ["#fef9c3", "#fde047"],
];

function hueFor(
  item: Pick<ShelfItem, "title" | "mood">,
): [string, string] {
  const byMood = item.mood ? HUES[item.mood] : undefined;
  if (byMood) return byMood;
  let hash = 0;
  for (let i = 0; i < item.title.length; i++) {
    hash = (hash * 31 + item.title.charCodeAt(i)) | 0;
  }
  return FALLBACK_HUES[Math.abs(hash) % FALLBACK_HUES.length];
}

export function CoverArt({
  item,
  className = "",
}: {
  item: Pick<ShelfItem, "title" | "coverUrl" | "mood">;
  className?: string;
}) {
  if (item.coverUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.coverUrl}
        alt={`Cover for ${item.title}`}
        loading="lazy"
        className={`${className} object-cover`}
      />
    );
  }

  const [from, to] = hueFor(item);
  const initial = item.title.trim().charAt(0).toUpperCase() || "?";
  return (
    <div
      role="img"
      aria-label={`Cover for ${item.title}`}
      className={`${className} flex flex-col items-center justify-center gap-2`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <span
        className="text-3xl select-none"
        style={{ color: "rgba(0,0,0,0.35)" }}
        aria-hidden="true"
      >
        {item.mood ? moodEmoji(item.mood) : "\u{2728}"}
      </span>
      <span
        className="text-4xl font-bold tracking-tight select-none"
        style={{ color: "rgba(0,0,0,0.4)" }}
        aria-hidden="true"
      >
        {initial}
      </span>
    </div>
  );
}