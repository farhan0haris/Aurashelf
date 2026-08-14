import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <span className="text-5xl" aria-hidden="true">
        {"\u{1FAB6}"}
      </span>
      <h1 className="text-2xl font-semibold tracking-tight">
        This page drifted off the shelf
      </h1>
      <p className="max-w-sm text-muted">
        The item you are looking for doesn’t exist or was removed.
      </p>
      <Link
        href="/shelf"
        className="mt-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
      >
        Back to My Shelf
      </Link>
    </div>
  );
}