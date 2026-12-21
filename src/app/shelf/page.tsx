"use client";
import Link from "next/link";
import type { ShelfFilters } from "@/lib/items";
import {use} from "react";
import {useLibrary,filterItems} from "@/lib/browser-library";
import {LibraryLoading} from "@/components/library-loading";
import { ShelfToolbar } from "@/components/shelf-toolbar";
import { ShelfCard } from "@/components/shelf-card";
import { MOODS } from "@/lib/constants";
import { EmptyState } from "@/components/empty-state";

export default function ShelfPage(props: PageProps<"/shelf">) {
  const searchParams = use(props.searchParams);
  const {items:library,ready}=useLibrary();

  const filters: ShelfFilters = {
    q: typeof searchParams.q === "string" ? searchParams.q : undefined,
    type: typeof searchParams.type === "string" ? searchParams.type : undefined,
    genre:
      typeof searchParams.genre === "string" ? searchParams.genre : undefined,
    mood: typeof searchParams.mood === "string" ? searchParams.mood : undefined,
    rating:
      typeof searchParams.rating === "string" ? searchParams.rating : undefined,
    status:
      typeof searchParams.status === "string" ? searchParams.status : undefined,
    favorite:
      typeof searchParams.favorite === "string"
        ? searchParams.favorite
        : undefined,
    sort:
      typeof searchParams.sort === "string"
        ? (searchParams.sort as ShelfFilters["sort"])
        : undefined,
  };

  const items = filterItems(library,filters);
  const hasActiveFilters =
    filters.q ||
    filters.type ||
    filters.genre ||
    filters.mood ||
    filters.rating ||
    filters.status ||
    filters.favorite ||
    (filters.sort && filters.sort !== "recent");

  if(!ready)return <LibraryLoading/>;
  return (
    <div className="animate-fade-up flex flex-col gap-6">
      <header className="lotus-page-heading"><div><span className="lotus-kicker">02 / THE COLLECTION</span><h1>Stories on your shelf.</h1><p>Keep what resonates, rediscover what you love.</p></div><Link href="/shelf/new" className="lotus-button">New story +</Link></header><nav aria-label="Quick mood filters" className="flex flex-wrap gap-2"><Link href="/shelf" className="border border-border px-3 py-2 text-sm">All moods</Link>{MOODS.map(m=><Link key={m.value} href={"/shelf?mood="+m.value} aria-current={filters.mood===m.value?"page":undefined} className={"border border-border px-3 py-2 text-sm "+(filters.mood===m.value?"bg-foreground text-background":"bg-card")}>{m.emoji} {m.label}</Link>)}</nav>

      <ShelfToolbar key={JSON.stringify(filters)} initial={filters} />

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">
          {items.length} {items.length === 1 ? "item" : "items"}
        </p>
        <Link
          href="/shelf/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
        >
          <span aria-hidden="true" className="text-base leading-none">+</span>
          Add item
        </Link>
      </div>

      {items.length === 0 ? (
        hasActiveFilters ? (
          <EmptyState
            title="No matches"
            description="Nothing on your shelf matches those filters. Try clearing a couple of them."
            href="/shelf"
            actionLabel="Clear filters"
          />
        ) : (
          <EmptyState
            icon={"\u{1F4CB}"}
            title="Nothing on your shelf yet"
            description="Add your first book or movie to start building your mood-based library."
            href="/shelf/new"
            actionLabel="Add your first item"
          />
        )
      ) : (
        <div className="lotus-shelf-grid">
          {items.map((item) => (
            <ShelfCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}