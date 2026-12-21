"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GENRES, MOODS, STATUSES } from "@/lib/constants";

interface ToolbarProps {
  initial: {
    q?: string;
    type?: string;
    genre?: string;
    mood?: string;
    rating?: string;
    status?: string;
    favorite?: string;
    sort?: string;
  };
}

const SELECT_CLASS =
  "rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground transition-colors focus:border-accent";

export function ShelfToolbar({ initial }: ToolbarProps) {
  const router = useRouter();
  const [q, setQ] = useState(initial.q ?? "");
  const [type, setType] = useState(initial.type ?? "");
  const [genre, setGenre] = useState(initial.genre ?? "");
  const [mood, setMood] = useState(initial.mood ?? "");
  const [rating, setRating] = useState(initial.rating ?? "");
  const [status, setStatus] = useState(initial.status ?? "");
  const [favorite, setFavorite] = useState(initial.favorite === "1");
  const [sort, setSort] = useState(initial.sort ?? "recent");

  function buildParams(overrides: Record<string, string | undefined> = {}, nextFavorite = favorite) {
    const params = new URLSearchParams();
    const values: Record<string, string | undefined> = {
      q,
      type,
      genre,
      mood,
      rating,
      status,
      sort,
      ...overrides,
    };
    if (values.q?.trim()) params.set("q", values.q.trim());
    if (values.type) params.set("type", values.type);
    if (values.genre) params.set("genre", values.genre);
    if (values.mood) params.set("mood", values.mood);
    if (values.rating) params.set("rating", values.rating);
    if (values.status) params.set("status", values.status);
    if (values.sort && values.sort !== "recent") params.set("sort", values.sort);
    if (nextFavorite) params.set("favorite", "1");
    return params;
  }

  function navigate(overrides: Record<string, string | undefined> = {}, nextFavorite = favorite) {
    const params = buildParams(overrides, nextFavorite);
    const qs = params.toString();
    router.push(qs ? `/shelf?${qs}` : "/shelf");
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    navigate();
  }

  function update(field: string, value: string) {
    const setters: Record<string, (v: string) => void> = {
      type: setType,
      genre: setGenre,
      mood: setMood,
      rating: setRating,
      status: setStatus,
      sort: setSort,
    };
    setters[field](value);
    navigate({ [field]: value });
  }

  function toggleFavorite() {
    setFavorite(!favorite);
    navigate({}, !favorite);
  }

  function clearAll() {
    router.push("/shelf");
  }

  const hasFilters =
    q || type || genre || mood || rating || status || favorite || sort !== "recent";

  return (
    <div className="lotus-toolbar flex flex-col gap-4"><span className="lotus-kicker">REFINE YOUR COLLECTION</span>
      <form
        onSubmit={onSubmit}
        role="search"
        className="flex flex-wrap items-center gap-2.5"
      >
        <div className="relative min-w-[10rem] flex-1">
          <svg
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="search"
            name="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title…"
            aria-label="Search the shelf"
            className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-3.5 text-sm transition-colors placeholder:text-muted focus:border-accent"
          />
        </div>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            Clear
          </button>
        )}
      </form>

      <div className="flex flex-wrap items-center gap-2.5">
        <select
          name="type"
          value={type}
          onChange={(e) => update("type", e.target.value)}
          aria-label="Filter by type"
          className={SELECT_CLASS}
        >
          <option value="">All types</option>
          <option value="book">Books</option>
          <option value="movie">Movies</option>
        </select>

        <select
          name="genre"
          value={genre}
          onChange={(e) => update("genre", e.target.value)}
          aria-label="Filter by genre"
          className={SELECT_CLASS}
        >
          <option value="">All genres</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select
          name="mood"
          value={mood}
          onChange={(e) => update("mood", e.target.value)}
          aria-label="Filter by mood"
          className={SELECT_CLASS}
        >
          <option value="">All moods</option>
          {MOODS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.emoji} {m.label}
            </option>
          ))}
        </select>

        <select
          name="rating"
          value={rating}
          onChange={(e) => update("rating", e.target.value)}
          aria-label="Filter by rating"
          className={SELECT_CLASS}
        >
          <option value="">Any rating</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {"\u2605".repeat(n)} {n}+
            </option>
          ))}
        </select>

        <select
          name="status"
          value={status}
          onChange={(e) => update("status", e.target.value)}
          aria-label="Filter by status"
          className={SELECT_CLASS}
        >
          <option value="">Any status</option>
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={toggleFavorite}
          aria-pressed={favorite}
          className={
            favorite
              ? "rounded-xl px-3 py-2.5 text-sm font-medium text-rose-500 transition-colors"
              : "rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:text-foreground"
          }
        >
          <span aria-hidden="true">{favorite ? "\u2764\uFE0F" : "\u2661"}</span>{" "}
          Favorites
        </button>

        <span className="ml-auto flex items-center gap-2">
          <span className="hidden text-sm text-muted sm:inline">Sort</span>
          <select
            name="sort"
            value={sort}
            onChange={(e) => update("sort", e.target.value)}
            aria-label="Sort shelf"
            className={SELECT_CLASS}
          >
            <option value="recent">Recently added</option>
            <option value="oldest">Oldest first</option>
            <option value="rating">Highest rated</option>
            <option value="title">Title A–Z</option>
          </select>
        </span>
      </div>
    </div>
  );
}