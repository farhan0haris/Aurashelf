# AuraShelf · LOTUS

A minimal, aesthetic web app for tracking **books and movies by mood**.

Build your own personal shelf — add items, rate them, track their status, mark
favorites, and filter your library by mood, genre, type, rating, or status.
Library metadata is stored in SQLite and uploaded covers on local disk. No account or external API is required.

> **Local, single-user application.** AuraShelf has no authentication or user isolation. Do not expose it on the public internet without adding access controls and persistent storage. Ephemeral serverless deployments are not suitable for durable SQLite data.

## LOTUS design

A botanical culture journal built around dark green `#0A3323`, moss `#839958`, beige `#F7F4D5`, rose `#D3968C` and midnight green `#105666`. Day mode uses cream surfaces; night mode uses forest surfaces and rose accents. CSS-based 3D books, film reels and lily pond elements require no graphics library.

## Features

- **Animated landing page** — a CSS 3D botanical book and film composition, plus
  features, CTA, and footer
- **Journal dashboard** — totals, completion percentage, average rating, mood distribution, favorites and recently added
- **Discover** — mood and media-type recommendations drawn from your existing unread/unwatched collection, ranked by favorites and rating
- **Cover fallback** — unavailable remote covers display mood-colored artwork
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
- No external API or hosted database required

## Getting started

Requirements: **Node.js 20.9+** (tested on Node 24).

```bash
npm install
npm run dev
```

Run `npm run lint` and `npm run build` before releasing changes.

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

All data lives in `data/` (gitignored). Uploaded covers are stored in `data/covers/` and served at `/covers/…`. To back up your shelf, stop the app and copy the entire `data/` directory, including any SQLite WAL/SHM files and covers. To reset the library, stop the app and move the entire directory to a safe backup location before restarting. Remote cover URLs are loaded by the browser and may contact third-party servers.

## License

MIT — use it, fork it, share it.