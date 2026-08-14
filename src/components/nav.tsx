"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { href: "/", label: "Home", match: (pathname: string) => pathname === "/" },
  {
    href: "/dashboard",
    label: "Dashboard",
    match: (pathname: string) => pathname === "/dashboard" || pathname === "/",
  },
  {
    href: "/shelf",
    label: "My Shelf",
    match: (pathname: string) =>
      pathname === "/shelf" || pathname.startsWith("/shelf/"),
  },
];

function isActive(link: (typeof LINKS)[number], pathname: string) {
  if (link.match) return link.match(pathname);
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          aria-label="AuraShelf home"
          className="flex shrink-0 items-center gap-2 rounded-lg font-semibold tracking-tight transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent">
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3.6 9 12 5l8.4 4L12 13 3.6 9Z" />
              <path d="M3.6 9v6L12 19l8.4-4V9" />
            </svg>
          </span>
          <span className="text-lg">AuraShelf</span>
        </Link>

        <nav
          className="flex items-center gap-1 sm:gap-1.5"
          aria-label="Main navigation"
        >
          <Link
            href="/shelf/new"
            className="mr-1 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85 sm:px-4"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span className="hidden lg:inline">Add Item</span>
          </Link>
          {LINKS.map((link) => {
            const active = isActive(link, pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "rounded-full bg-accent/12 px-3.5 py-1.5 text-sm font-medium text-accent transition-colors sm:px-4"
                    : "rounded-full px-3.5 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-border/60 hover:text-foreground sm:px-4"
                }
              >
                {link.label}
              </Link>
            );
          })}
          <span className="ml-1 hidden sm:block">
            <ThemeToggle />
          </span>
        </nav>

        <span className="sm:hidden">
          <ThemeToggle />
        </span>
      </div>
    </header>
  );
}