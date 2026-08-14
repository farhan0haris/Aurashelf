export const MOODS = [
  { value: "calm", label: "Calm", emoji: "\u{1F33F}" },
  { value: "happy", label: "Happy", emoji: "\u{1F60A}" },
  { value: "romantic", label: "Romantic", emoji: "\u{1F940}" },
  { value: "dark", label: "Dark", emoji: "\u{1F311}" },
  { value: "emotional", label: "Emotional", emoji: "\u{1F4A7}" },
  { value: "exciting", label: "Exciting", emoji: "\u{26A1}" },
  { value: "inspirational", label: "Inspirational", emoji: "\u{2728}" },
  { value: "mysterious", label: "Mysterious", emoji: "\u{1F52E}" },
] as const;

export type Mood = (typeof MOODS)[number]["value"];

export const GENRES = [
  "Fiction",
  "Non-Fiction",
  "Fantasy",
  "Sci-Fi",
  "Romance",
  "Mystery",
  "Thriller",
  "Horror",
  "Adventure",
  "Drama",
  "Comedy",
  "Documentary",
  "Biography",
  "History",
  "Science",
  "Self-Help",
  "Poetry",
  "Other",
] as const;

export const STATUSES = [
  { value: "want", label: "Want to Read/Watch" },
  { value: "current", label: "Reading/Watching" },
  { value: "completed", label: "Completed" },
] as const;

export type Status = (typeof STATUSES)[number]["value"];
export type ItemType = "book" | "movie";

export const STATUS_STYLES: Record<Status, { dot: string; label: string }> = {
  want: { dot: "bg-amber-400", label: "text-amber-700 dark:text-amber-300" },
  current: { dot: "bg-sky-400", label: "text-sky-700 dark:text-sky-300" },
  completed: {
    dot: "bg-emerald-400",
    label: "text-emerald-700 dark:text-emerald-300",
  },
};

export const MOOD_STYLES: Record<string, string> = {
  calm: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  happy: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  romantic:
    "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
  dark: "bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300",
  emotional:
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300",
  exciting: "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
  inspirational:
    "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
  mysterious:
    "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
};

export function moodLabel(value: string): string {
  return MOODS.find((m) => m.value === value)?.label ?? value;
}

export function moodEmoji(value: string): string {
  return MOODS.find((m) => m.value === value)?.emoji ?? "\u{2728}";
}

export function statusLabel(value: string): string {
  return STATUSES.find((s) => s.value === value)?.label ?? value;
}