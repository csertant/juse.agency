<p align="center">
	<img src="src/app/favicon.ico" alt="fáma logo" width="100" />
</p>

# juse.agency

![GitHub Release](https://img.shields.io/github/v/release/csertant/juse.agency)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)

Creative agency website built with **Next.js 16**, **Tailwind CSS v4**, **Sanity**, and **pnpm**.

## Quick start

```bash
pnpm install
pnpm dev
```

Without `NEXT_PUBLIC_SANITY_PROJECT_ID`, the site serves typed placeholder fixtures from `src/lib/content/placeholder/fixtures.ts` and media from `public/seed/`. Replace any file in `public/seed/` with the same filename to swap placeholder visuals immediately.

## Sanity CMS

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET`, and `NEXT_PUBLIC_SITE_URL`.
2. Open `/studio` to edit projects, catalog items, filters, attribute keys, settings, about, and copyright copy.
3. Optional one-off seed (with a write token):
   ```bash
   SANITY_API_WRITE_TOKEN=... NEXT_PUBLIC_SANITY_PROJECT_ID=... pnpm exec tsx scripts/seed-sanity.ts
   ```
4. Configure a Sanity webhook pointing to `POST https://<your-domain>/api/revalidate` with header `x-revalidate-secret: <SANITY_REVALIDATE_SECRET>`.

## Scripts

- `pnpm dev` — start local dev server
- `pnpm build` — production build
- `pnpm start` — start production server
- `pnpm lint` — ESLint (includes 1px sharp-border guard)
- `pnpm exec tsc --noEmit` — TypeScript check
