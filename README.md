# SD Studio

Website and web app for SD — a custom DTF printing & laser-cutting studio.

Hebrew/RTL marketing + portfolio site (Phase 1 of a multi-phase roadmap — see
`plan.md` for the full architecture decisions and phased plan). The visual
system (design tokens, layout, gallery data shape) is ported from
`gallery_2.html`, a static mockup kept in the repo as the source-of-truth
reference for anyone touching styling.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** (CSS-first theme in `src/app/globals.css`, tokens ported from the mockup)
- **Mock data** for the gallery in Phase 1 (`src/data/gallery.ts`) — no backend yet by design; see `plan.md` for when Supabase gets introduced.

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `src/app/` — root layout (fonts, RTL, metadata) and the single Phase 1 route.
- `src/components/` — page sections. Interactive pieces (`nav-bar`, `gallery-interactive`, `lightbox`, `contact-form`, `reveal`) are Client Components; the rest render on the server.
- `src/data/gallery.ts` — structured gallery content (typed `GalleryItem[]`), the thing a future admin panel/DB will manage instead of a flat file.
- `src/lib/whatsapp.ts` — the single `wa.me` link builder every contact path funnels through.

## Scripts

- `pnpm dev` — start the dev server
- `pnpm build` — production build
- `pnpm lint` — ESLint
