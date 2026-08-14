"use client";

import { useState, useTransition } from "react";
import { toggleFavoriteAction } from "@/actions";

export function FavoriteButton({
  id,
  favorite,
}: {
  id: number;
  favorite: boolean;
}) {
  const [isFavorite, setIsFavorite] = useState(favorite);
  const [pending, startTransition] = useTransition();

  function onClick() {
    startTransition(async () => {
      await toggleFavoriteAction(id);
      setIsFavorite((v) => !v);
    });
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      title={isFavorite ? "Remove from favorites" : "Add to favorites"}
      className={
        isFavorite
          ? "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-rose-500 transition-colors hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-60"
          : "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-muted transition-colors hover:text-rose-500 disabled:opacity-60"
      }
    >
      <svg
        className={`h-4 w-4 ${isFavorite ? "fill-current" : "fill-transparent stroke-current"}`}
        viewBox="0 0 24 24"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
      {isFavorite ? "Favorited" : "Favorite"}
    </button>
  );
}