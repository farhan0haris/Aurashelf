import Link from "next/link";
import type { ShelfItem } from "@/lib/items";
import { CoverArt } from "./cover-art";
import { Stars } from "./rating";
import { MoodChip } from "./mood";
import { StatusChip } from "./status";

export function ShelfCard({ item }: { item: ShelfItem }) {
  return (
    <Link
      href={`/shelf/${item.id}`}
      className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-border">
        <CoverArt
          item={item}
          className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-2 top-2 rounded-full bg-background/85 px-2 py-0.5 text-xs font-medium capitalize text-foreground backdrop-blur">
          {item.type}
        </span>
        {item.favorite && (
          <span
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/85 text-rose-500 backdrop-blur"
            aria-label="Favorite"
          >
            <svg
              className="h-4 w-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-1 pb-1">
        <h3 className="line-clamp-2 font-semibold leading-snug">
          {item.title}
        </h3>
        {item.genre && (
          <p className="text-sm text-muted line-clamp-1">{item.genre}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1.5">
          <StatusChip status={item.status} />
          <Stars value={item.rating} />
        </div>
        {item.mood && <MoodChip mood={item.mood} />}
      </div>
    </Link>
  );
}