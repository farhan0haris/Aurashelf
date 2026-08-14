# AuraShelf

A minimal, aesthetic web app for tracking **books and movies by mood**.

Build your own personal shelf — add items, rate them, track their status, mark
favorites, and filter your library by mood, genre, type, rating, or status.
Everything is stored locally in a single SQLite file, so there are no accounts
to create and no external services to configure.

## Features

- **Animated landing page** — a 3D hero scene that follows the cursor, plus
  features, CTA, and footer
- **Dashboard** — totals, in-progress, completed, favorites, and recently added
- **My Shelf** — grid of all items with search, filter (type / genre / mood /
  rating / status / favorites) and sort (recent, oldest, rating, title)
- **Add / Edit** — title, type (book / movie), genre, mood, rating, status, cover
  (via URL *or* file upload), personal notes, favorite flag
- **Item details** — cover, metadata, mood, rating, status, notes, edit / delete
- **8 moods** — Calm · Happy · Romantic · Dark · Emotional · Exciting ·
  Inspirational · Mysterious
- **Light & dark mode** — with a manual toggle, remembers your choice
- **Responsive** — works on desktop, tablet, and mobile

## Tech

- [Next.js 16](https://nextjs.org) (App Router, TypeScript, Tailwind CSS v4)
- [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) for storage
- Zero external dependencies at runtime — no Supabase, no keys

## Getting started

Requirements: **Node.js 20.9+** (tested on Node 24).

```bash
npm install
npm run dev
```

Open http://localhost:3000. The database file (`data/aurashelf.db`) and any
uploaded cover images (`data/covers/`) are created automatically on first use.

## Production

```bash
npm run build
npm start
```

## Project structure

```
src/
├── actions.ts                 # Server actions (create / update / delete / favorite)
├── app/
│   ├── page.tsx               # Landing page (marketing hero, features, CTA)
│   ├── dashboard/             # Stats + recently added (+ loading skeleton)
│   ├── shelf/                 # My Shelf (search/filter/sort) (+ loading)
│   │   ├── new/               # Add item form
│   │   └── [id]/              # Item details (+ loading) + edit form
│   └── covers/[filename]/     # Serves uploaded cover images
├── components/                # UI components (nav, cards, form, badges, hero, …)
└── lib/
    ├── db.ts                  # SQLite connection + schema
    ├── items.ts               # Data access (CRUD, filters, stats)
    ├── covers.ts              # Cover upload / delete helpers
    ├── parse.ts               # Form → validated input
    └── constants.ts           # Moods, genres, statuses, styling
```

## Data

All data lives in `data/` (gitignored). Delete `data/aurashelf.db` to start
fresh. Covers uploaded from your device are stored in `data/covers/` and served
at `/covers/…`.

## License

MIT — use it, fork it, share it.