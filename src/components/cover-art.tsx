"use client";

import { useState } from "react";
import type { ShelfItem } from "@/lib/items";
import { moodEmoji } from "@/lib/constants";

const HUES: Record<string,[string,string]> = {
  calm:["#F7F4D5","#839958"],happy:["#F7F4D5","#D3968C"],romantic:["#D3968C","#F7F4D5"],
  dark:["#105666","#839958"],emotional:["#D3968C","#839958"],exciting:["#D3968C","#F7F4D5"],
  inspirational:["#839958","#F7F4D5"],mysterious:["#105666","#D3968C"]
};
const FALLBACK_HUES: [string,string][] = [["#F7F4D5","#839958"],["#D3968C","#F7F4D5"],["#839958","#F7F4D5"]];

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
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  if (item.coverUrl && failedUrl !== item.coverUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={item.coverUrl}
        alt={`Cover for ${item.title}`}
        loading="lazy"
        onError={() => setFailedUrl(item.coverUrl)}
        referrerPolicy="no-referrer"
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
        style={{ color: "#F7F4D5", textShadow: "0 1px 3px #0A3323" }}
        aria-hidden="true"
      >
        {item.mood ? moodEmoji(item.mood) : "\u{2728}"}
      </span>
      <span
        className="text-4xl font-bold tracking-tight select-none"
        style={{ color: "#0A3323", textShadow: "0 1px 2px #F7F4D5" }}
        aria-hidden="true"
      >
        {initial}
      </span>
    </div>
  );
}