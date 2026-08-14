import Link from "next/link";
import {
  countAll,
  countBy,
  countFavorites,
  getRecent,
} from "@/lib/items";
import { CoverArt } from "@/components/cover-art";
import { MoodChip } from "@/components/mood";
import { StatusChip } from "@/components/status";
import { Stars } from "@/components/rating";
import { EmptyState } from "@/components/empty-state";

export const dynamic = "force-dynamic";

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm text-muted">{label}</p>
        <p className="text-2xl font-semibold tabular-nums">{value}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const total = countAll();
  const books = countBy("type", "book");
  const movies = countBy("type", "movie");
  const current = countBy("status", "current");
  const completed = countBy("status", "completed");
  const favorites = countFavorites();
  const recent = getRecent(6);

  return (
    <div className="animate-fade-up flex flex-col gap-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Your shelf, at a glance
          </h1>
          <p className="max-w-xl text-muted">
            Books and movies for every mood you get yourself into.
          </p>
        </div>
        {total > 0 && (
          <Link
            href="/shelf/new"
            className="inline-flex w-fit items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:opacity-85"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add item
          </Link>
        )}
      </header>

      {total === 0 ? (
        <EmptyState
          title="Your shelf is empty"
          description="Start building it — add a book or movie, pick a mood, and give it a rating."
          href="/shelf/new"
          actionLabel="Add your first item"
        />
      ) : (
        <>
          <section
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
            aria-label="Library statistics"
          >
            <StatCard
              label="Total items"
              value={total}
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.6 9 12 5l8.4 4L12 13 3.6 9Z" />
                  <path d="M3.6 9v6L12 19l8.4-4V9" />
                </svg>
              }
            />
            <StatCard
              label="Books"
              value={books}
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15Z" />
                  <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
                </svg>
              }
            />
            <StatCard
              label="Movies"
              value={movies}
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="18" rx="2" />
                  <path d="M7 3v18M17 3v18M2 8h5M17 8h5M2 16h5M17 16h5" />
                </svg>
              }
            />
            <StatCard
              label="In progress"
              value={current}
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              }
            />
            <StatCard
              label="Completed"
              value={completed}
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              }
            />
            <StatCard
              label="Favorites"
              value={favorites}
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              }
            />
          </section>

          {recent.length > 0 && (
            <section className="flex flex-col gap-4">
              <div className="flex items-end justify-between">
                <h2 className="text-xl font-semibold tracking-tight">
                  Recently added
                </h2>
                <Link
                  href="/shelf"
                  className="text-sm font-medium text-accent hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
                {recent.map((item, i) => (
                  <Link
                    key={item.id}
                    href={`/shelf/${item.id}`}
                    className="group flex flex-col gap-2 rounded-2xl border border-border bg-card p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30"
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-border">
                      <CoverArt
                        item={item}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-col gap-1 px-0.5">
                      <p className="line-clamp-2 text-sm font-medium leading-snug">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-2">
                        <StatusChip status={item.status} />
                      </div>
                      <MoodChip mood={item.mood} />
                      <Stars value={item.rating} />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}