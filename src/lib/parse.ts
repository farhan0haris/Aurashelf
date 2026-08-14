import {
  MOODS,
  GENRES,
  STATUSES,
  type ItemType,
  type Status,
} from "./constants";
import type { ItemInput } from "./items";

export const TITLE_MAX = 200;
export const NOTES_MAX = 4000;

export type ParseResult =
  | { input: ItemInput }
  | { error: string };

export function parseInput(formData: FormData): ParseResult {
  const title = (formData.get("title") as string)?.trim() ?? "";
  const type = formData.get("type") as ItemType;
  const genre = (formData.get("genre") as string)?.trim() || null;
  const mood = (formData.get("mood") as string)?.trim() || null;
  const ratingRaw = formData.get("rating") as string;
  const status = (formData.get("status") as Status) || "want";
  const notes = (formData.get("notes") as string)?.trim() || null;
  const coverUrlRaw = (formData.get("coverUrl") as string)?.trim() || null;
  const favorite = formData.get("favorite") === "on";

  if (!title) return { error: "Title is required." };
  if (title.length > TITLE_MAX)
    return { error: `Title must be ${TITLE_MAX} characters or fewer.` };
  if (type !== "book" && type !== "movie")
    return { error: "Please choose a valid type." };
  if (!STATUSES.some((s) => s.value === status))
    return { error: "Please choose a valid status." };
  if (mood && !MOODS.some((m) => m.value === mood))
    return { error: "Please choose a valid mood." };
  if (genre && !GENRES.includes(genre as (typeof GENRES)[number]))
    return { error: "Please choose a valid genre." };

  let rating: number | null = null;
  if (ratingRaw) {
    rating = Number(ratingRaw);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5)
      return { error: "Rating must be between 1 and 5 stars." };
  }

  let coverUrl: string | null = null;
  if (coverUrlRaw) {
    try {
      const url = new URL(coverUrlRaw);
      if (url.protocol !== "http:" && url.protocol !== "https:")
        return { error: "Cover URL must start with http:// or https://." };
      coverUrl = url.toString();
    } catch {
      return { error: "Cover URL is not valid." };
    }
  }

  if (notes && notes.length > NOTES_MAX)
    return { error: `Notes must be ${NOTES_MAX} characters or fewer.` };

  return {
    input: {
      title,
      type,
      genre,
      mood,
      rating,
      status,
      coverUrl,
      notes,
      favorite,
    },
  };
}