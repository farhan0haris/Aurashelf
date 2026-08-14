import { MOODS, MOOD_STYLES, moodEmoji, moodLabel } from "@/lib/constants";

export function MoodChip({ mood }: { mood: string | null }) {
  if (!mood) return null;
  const style = MOOD_STYLES[mood] ?? MOOD_STYLES.inspirational;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${style}`}
    >
      <span aria-hidden="true">{moodEmoji(mood)}</span>
      {moodLabel(mood)}
    </span>
  );
}

export function MoodOptions() {
  return (
    <>
      <option value="">Any mood</option>
      {MOODS.map((m) => (
        <option key={m.value} value={m.value}>
          {m.emoji} {m.label}
        </option>
      ))}
    </>
  );
}