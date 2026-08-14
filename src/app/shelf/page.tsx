import Link from "next/link";
import { getItems, type ShelfFilters } from "@/lib/items";
import { ShelfToolbar } from "@/components/shelf-toolbar";
import { ShelfCard } from "@/components/shelf-card";
import { EmptyState } from "@/components/empty-state";

export default async function ShelfPage(props: PageProps<"/shelf">) {
  const searchParams = await props.searchParams;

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

  const items = getItems(filters);
  const hasActiveFilters =
    filters.q ||
    filters.type ||
    filters.genre ||
    filters.mood ||
    filters.rating ||
    filters.status ||
    filters.favorite ||
    (filters.sort && filters.sort !== "recent");

  return (
    <div className="animate-fade-up flex flex-col gap-6">
      <header className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-semibold tracking-tight">My Shelf</h1>
        <p className="text-muted">
          Every book and movie that fits your mood.
        </p>
      </header>

      <ShelfToolbar initial={filters} />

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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {items.map((item) => (
            <ShelfCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}