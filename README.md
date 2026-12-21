<div align="center">

<img src="docs/artwork/lotus-banner.svg" width="100%" alt="AuraShelf LOTUS illustrated sunset meadow banner"/>

<br/>

# AuraShelf · LOTUS

**A personal culture journal for books, films and feelings.**

Collect slowly. Reflect deeply. Rediscover what moves you.

[![Next.js](https://img.shields.io/badge/Next.js-16-0A3323?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/) [![React](https://img.shields.io/badge/React-19-105666?style=for-the-badge&logo=react)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-839958?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Vercel](https://img.shields.io/badge/Vercel-D3968C?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/cultivators/aurashelf)

[Features](#features) · [Design](#design) · [Getting started](#getting-started) · [Storage](#storage--privacy)

</div>

## A collection with a feeling

AuraShelf organizes the books and films you want to remember around moods, not just titles. Build your own shelf, capture your thoughts, and find something that matches how you feel today.

<div align="center">
<img src="docs/artwork/lotus-journey.svg" width="100%" alt="Collect, reflect and rediscover workflow illustration"/>
</div>

## Features

<table>
<tr><td width="50%"><h3>01 · Personal shelf</h3>Save, edit and delete books and films. Track favorites, ratings, genres, notes and reading or watching status.</td><td width="50%"><h3>02 · Mood discovery</h3>Rediscover unread books and unwatched films from your own collection, ranked by favorites and ratings.</td></tr>
<tr><td><h3>03 · Culture journal</h3>Explore completion progress, mood distribution, average ratings and recently collected stories.</td><td><h3>04 · Search &amp; filters</h3>Find titles and notes; filter by genre, mood, status, media type and minimum rating.</td></tr>
<tr><td><h3>05 · Cover artwork</h3>Upload compressed local images or use remote cover URLs, with fallback artwork.</td><td><h3>06 · Your data</h3>Export and restore JSON backups. No account or external API key required.</td></tr>
</table>

## Design

<div align="center">
<img src="docs/artwork/lotus-themes.svg" width="100%" alt="Illustrated comparison of sunset light mode and moonlight dark mode"/>
<br/>
<sub>Concept illustrations of the visual identity — not live application screenshots.</sub>
</div>

LOTUS combines Cormorant Garamond, Manrope and Geist Mono with open editorial layouts, translucent reading surfaces and a site-wide animated pixel meadow. The active scenery is drawn using a single Canvas 2D renderer, with wind-driven plants, drifting clouds, cursor response and theme-dependent lighting. Reduced-motion preferences intentionally limit animation.

| Dark green | Moss | Beige | Rose | Midnight green |
|:---:|:---:|:---:|:---:|:---:|
| `#0A3323` | `#839958` | `#F7F4D5` | `#D3968C` | `#105666` |

## Getting started

Use Node.js 22 or later.

```bash
git clone https://github.com/farhan0haris/Aurashelf.git
cd Aurashelf
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```bash
npm run lint
npm test
npm run build
npm start
```

Deploy on Vercel without configuring a database or API key.

## Architecture

```mermaid
flowchart LR
    A[Next.js routes] --> B[Browser library]
    B --> C[(localStorage)]
    B --> D[Search and discovery]
    B --> E[Journal analytics]
    B --> F[JSON backup and restore]
    A --> G[Canvas 2D meadow]
```

## Storage & privacy

The library is stored in browser localStorage, isolated by browser profile and site origin. There is no account, cloud synchronization or server database requirement. Clearing site data removes your collection. Export backups from the Journal page regularly; restoring replaces your current library after confirmation. Storage is not encrypted and browser quotas vary. Uploaded covers are compressed, while remote cover URLs can contact third-party servers.

Older SQLite data is not migrated automatically. Keep a backup of the old data directory. Preview and production origins have separate collections.

## Credits & license

The meadow concept was inspired by [Still Sunset Meadow by Originkit](https://www.originkit.dev/components/still-sunset-meadow?preset=base). The active Canvas 2D implementation is distinct from the earlier supplied Three.js renderer, which has been removed from the current source tree and dependencies. Earlier Git history still contains that supplied component; its redistribution terms have not been independently verified. README artwork is original illustrative SVG artwork, not captured screenshots.

The original project README identifies the project license as MIT.

<div align="center">

**Keep what resonates.**

Made by [Farhan Haris](https://github.com/farhan0haris)

</div>

## Verification

GitHub Actions runs lint, unit regression tests, a production build and Chromium browser smoke tests. The browser checks include library operations, reload persistence, themes, backup/restore and measurable canvas frame changes. See Actions for actual results; these checks do not establish performance on every device.
