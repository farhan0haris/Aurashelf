import type { Metadata } from "next";
import Link from "next/link";
import { HeroScene } from "@/components/hero-scene";

export const metadata: Metadata = {
  title: "Your stories. Your moods. Your shelf.",
  description:
    "AuraShelf is a minimal, mood-based shelf for the books and movies you love.",
};

const FEATURES = [
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m14.5-6.5-1.4 1.4M7.9 16.1l-1.4 1.4m0-11 1.4 1.4m7.2 7.2 1.4 1.4" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
    title: "Track by mood",
    body: "Eight moods — Calm, Happy, Dark, Mysterious and more — so every story finally has its right place.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    ),
    title: "Rate & remember",
    body: "Star ratings, personal notes, and a favorite flag keep the details you’ll want to come back to.",
  },
  {
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 6h16M4 12h10M4 18h7" />
        <circle cx="17" cy="18" r="2.5" />
        <circle cx="9" cy="12" r="2.5" />
        <circle cx="19" cy="6" r="2.5" />
      </svg>
    ),
    title: "Filter in a click",
    body: "Search, sort, and filter your shelf by type, genre, mood, rating, or status — instantly.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-24 sm:gap-32">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="grid items-center gap-12 py-10 sm:py-16 lg:grid-cols-2 lg:gap-6">
          <div className="relative z-10 flex max-w-xl flex-col gap-6">
            <span className="animate-rise inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-xs font-medium text-muted backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Track books &amp; movies by mood
            </span>

            <h1
              className="animate-rise text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              Your stories.
              <br />
              <span className="text-accent">Your moods.</span>
              <br />
              Your shelf.
            </h1>

            <p
              className="animate-rise max-w-md text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              AuraShelf is a calm, minimal home for the books and movies you
              love — organized by the mood you’re in. Add an item, rate it, and
              find it again the moment it fits the moment.
            </p>

            <div
              className="animate-rise flex flex-wrap items-center gap-3"
              style={{ animationDelay: "240ms" }}
            >
              <Link
                href="/shelf"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:opacity-85 hover:shadow-lg hover:shadow-black/10"
              >
                Explore My Shelf
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link
                href="/shelf/new"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3 text-sm font-medium backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Add an Item
              </Link>
            </div>

            <p
              className="animate-rise text-sm text-muted/80"
              style={{ animationDelay: "320ms" }}
            >
              No account needed · Your shelf stays on your device
            </p>
          </div>

          <div className="relative flex justify-center">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <HeroScene />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            A shelf that gets your mood
          </h2>
          <p className="max-w-md text-muted">
            Everything you love, organized around the feeling you’re after.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="group flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-110">
                {f.icon}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-12 text-center sm:py-16">
          <div
            className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-center gap-5">
            <h2 className="max-w-md text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready to start your shelf?
            </h2>
            <p className="max-w-md text-muted">
              Add your first book or movie and give it a mood — the rest falls
              into place.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/shelf/new"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:opacity-85"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Add your first item
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-accent/60 hover:text-accent"
              >
                View your dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}