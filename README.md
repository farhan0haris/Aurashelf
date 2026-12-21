# AuraShelf · LOTUS

A botanical culture journal for books, films and feelings.

## Features

- Personal library with create, edit, delete, favorites, notes, ratings and cover artwork.
- Mood garden and discovery recommendations from your unread/unwatched collection.
- Journal dashboard with mood distribution, completion and average rating.
- Search, filter and sort by type, genre, mood, minimum rating and status.
- Local image uploads compressed in the browser, plus remote image URLs.
- JSON export and restore, including uploaded cover data.
- Light and dark botanical themes with Cormorant Garamond, Manrope and CSS 3D artwork.

## Getting started

Use Node.js 22+.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For production, run `npm run build` and `npm start`, or deploy to Vercel.

## Storage and privacy

The current library uses browser localStorage, isolated by browser profile and site origin. There is no account, cloud synchronization or server database requirement. This makes the application usable on serverless hosting. Clearing browser data deletes your shelf; export JSON backups regularly using the Journal page. Restore replaces the current library after confirmation. Browser storage is not encrypted, and quotas vary; uploaded covers are compressed to reduce usage. Remote image URLs may contact third-party servers.

Older releases used SQLite and local uploaded files. Those files are not automatically migrated into browser storage. Keep a backup of the old data directory; the previous implementation remains in Git history. Preview and production domains have separate browser storage.

## Design

Dark green `#0A3323`, moss `#839958`, beige `#F7F4D5`, rose `#D3968C`, midnight green `#105666`.

## Technology

Next.js, TypeScript, React, Tailwind CSS, CSS 3D and browser storage.

## License

MIT.

## Animated scenery

The global animated meadow adapts the supplied [Still Sunset Meadow by Originkit](https://www.originkit.dev/components/still-sunset-meadow?preset=base), with a persistent root-layout canvas, theme-dependent sunset/midnight lighting, pointer events, capped resolution and a reduced-motion fallback. Verify the original component's redistribution terms before publishing.
