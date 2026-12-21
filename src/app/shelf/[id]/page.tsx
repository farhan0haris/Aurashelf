"use client";
import {use} from "react";
import {useLibrary} from "@/lib/browser-library";
import {LibraryLoading} from "@/components/library-loading";
import Link from "next/link";


import { moodEmoji, moodLabel, statusLabel } from "@/lib/constants";
import { CoverArt } from "@/components/cover-art";
import { Stars } from "@/components/rating";
import { MoodChip } from "@/components/mood";
import { StatusChip } from "@/components/status";
import { FavoriteButton } from "@/components/favorite-button";
import { DeleteButton } from "@/components/delete-button";

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ItemDetailPage(
  props: PageProps<"/shelf/[id]">,
) {
  const { id } = use(props.params);
  const {items,ready}=useLibrary();
  const item=items.find(i=>i.id===Number(id));
  if(!ready)return <LibraryLoading/>;
  if(!item)return <div className="lotus-insight"><h1>Story not found.</h1><Link className="lotus-button" href="/shelf">Return to shelf</Link></div>;

  return (
    <div className="lotus-detail animate-fade-up flex flex-col gap-6">
      <Link
        href="/shelf"
        className="text-sm text-muted hover:text-foreground"
      >
        &larr; Back to shelf
      </Link>

      <div className="lotus-detail-panel flex flex-col gap-8 md:flex-row md:items-start">
        <div className="mx-auto w-full max-w-[13rem] shrink-0 md:mx-0 md:sticky md:top-24">
          <div className="aspect-[2/3] overflow-hidden rounded-2xl border border-border bg-card shadow-lg shadow-black/5 dark:shadow-black/30">
            <CoverArt item={item} className="h-full w-full" />
          </div>
          <div className="mt-3 flex justify-center gap-2 md:justify-start">
            <FavoriteButton id={item.id} favorite={item.favorite} />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-accent/10 px-3 py-0.5 text-xs font-semibold capitalize text-accent">
                {item.type}
              </span>
              {item.genre && (
                <span className="rounded-full border border-border px-3 py-0.5 text-xs text-muted">
                  {item.genre}
                </span>
              )}
            </div>

            <span className="lotus-kicker">04 / FROM YOUR COLLECTION</span><h1>
              {item.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <StatusChip status={item.status} />
              {item.mood && <MoodChip mood={item.mood} />}
              <span className="flex items-center gap-1.5 text-sm">
                <Stars value={item.rating} />
              </span>
            </div>

            {item.mood && (
              <p className="text-sm text-muted">
                Added for when you feel{" "}
                <span className="font-medium text-foreground">
                  {moodLabel(item.mood)}
                </span>{" "}
                <span aria-hidden="true">{moodEmoji(item.mood)}</span>
              </p>
            )}
          </div>

          {item.notes && (
            <section className="lotus-notes flex flex-col gap-2 border border-border bg-card p-5">
              <h2 className="text-sm font-semibold text-muted">Notes</h2>
              <p className="whitespace-pre-wrap text-[0.95rem] leading-relaxed">
                {item.notes}
              </p>
            </section>
          )}

          <p className="text-sm text-muted">
            {item.status !== "want" &&
              `Status: ${statusLabel(item.status)} — `}
            Added {formatDate(item.createdAt)}
            {item.updatedAt !== item.createdAt &&
              ` · Updated ${formatDate(item.updatedAt)}`}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              href={`/shelf/${item.id}/edit`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-border/60"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z" />
              </svg>
              Edit
            </Link>
            <DeleteButton id={item.id} />
          </div>
        </div>
      </div>
    </div>
  );
}