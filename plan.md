# SD Studio — Tech Stack & Phased Implementation Plan

## Context

SD is a custom DTF-printing and laser-cutting studio (brand named after the
owner's partner, Susi Duarte) that needs a Hebrew/RTL marketing + portfolio
site now, architected to grow — without a rewrite — into a full product where
customers upload designs, edit them with an LLM-driven tool, preview them on
the physical product via AI, pay (Israeli market), and have orders shipped.

A static mockup (`gallery_2.html`, untracked in this repo — there is no
`gallery.html`) is the source of truth for the visual system: paper/ink
neutral palette, `--print` (DTF blue) / `--laser` (ember) accents, Frank Ruhl
Libre (display) + Assistant (body) + JetBrains Mono (specs), the "catalogued
specimen" gallery card treatment (index number, craft dot, mono spec line),
filterable gallery + lightbox, and a WhatsApp-first contact flow. It also
defines the gallery data shape already: `{n, t, craft, cl, mat, tech, price,
d, svg}`.

Stack was decided collaboratively (see conversation): **Next.js + Vercel +
Supabase (deferred) + Tailwind + a flat structured-data file for gallery
content in Phase 1.** This plan turns that into a build sequence, and shows
how each future roadmap item (uploads → AI editor → AI preview → payments →
shipping) attaches to this foundation additively.

## Final Stack Decisions

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15, App Router, TypeScript | Server Actions/API routes give every future backend feature (AI editor, payment webhooks, uploads) a natural home in the same app — no second backend to introduce later. |
| Hosting | Vercel | First-class Next.js support (zero-config deploys, preview URLs per PR, CDN, serverless/edge functions). Hobby tier for development; **Pro ($20/mo) once it's a live commercial site** — Hobby's terms are personal/non-commercial only. |
| Backend (DB/Storage/Auth) | Supabase | Bundles Postgres + file storage + auth behind one API. **Not provisioned in Phase 1** — nothing in the MVP needs a database yet. Added when Phase 2 (uploads/accounts) starts. |
| Gallery data (Phase 1) | Structured `data/gallery.ts` file, typed, matching the mockup's item shape | Zero infra, fastest to ship, and the data model carries forward unchanged into a DB table later (same fields become columns). |
| Styling | Tailwind CSS, theme configured from the mockup's CSS custom properties | Design tokens (colors/fonts/spacing) become one Tailwind config instead of hand-copied CSS per component; scales cleanly into Phase 2+ UI (editor, forms, admin). RTL handled via Tailwind's logical-property utilities + global `dir="rtl"`. |
| Package manager | pnpm | Fast, disk-efficient; no strong constraint either way, low-stakes default. |

## Repo & Project Setup

- Scaffold with `create-next-app` (TypeScript, App Router, Tailwind, ESLint, `src/` dir, import alias `@/*`).
- Root layout (`src/app/layout.tsx`) sets `<html lang="he" dir="rtl">`, loads the three Google Fonts, imports `globals.css`.
- Kebab-case file/folder naming throughout (per repo convention), e.g. `src/components/gallery-grid.tsx`, `src/components/nav-bar.tsx`.
- `package.json` description: "Website and web app for SD — a custom DTF printing & laser-cutting studio."

## Design Tokens → Tailwind Mapping

Port the mockup's `:root` custom properties into `tailwind.config.ts` `theme.extend`:

- `colors`: `paper`, `paper-2`, `ink`, `ink-soft`, `muted`, `line`, `print` (`#2447D6`), `laser` (`#B24A22`) — exact hex values from the mockup.
- `fontFamily`: `serif` → Frank Ruhl Libre, `sans` (default body) → Assistant, `mono` → JetBrains Mono.
- `maxWidth.wrap` → `1240px` to match `.wrap`.
- Keep the mockup's easing curve (`cubic-bezier(.22,.61,.36,1)`) as a custom `transitionTimingFunction`.

This keeps every future component (editor UI, admin panel, checkout) pulling from the same tokens instead of drifting.

## Data Model — Gallery Items (Phase 1)

`src/data/gallery.ts`:

```ts
export type Craft = "print" | "laser";

export interface GalleryItem {
  id: string;        // was `n` — zero-padded index, e.g. "01"
  title: string;      // `t`
  craft: Craft;
  craftLabel: string; // `cl`
  material: string;   // `mat`
  technique: string;  // `tech`
  price: string;       // `price` — display string for now, becomes structured pricing in Phase 5
  description: string; // `d`
  image: string;        // path/URL — Phase 1 uses static SVG/illustration assets, swappable for real photos later
}

export const GALLERY_ITEMS: GalleryItem[] = [ /* ported from mockup's ITEMS, re-branded copy */ ];
```

This shape is the one thing that must **not** need reshaping later — Phase 2+ moves it into a Supabase `products`/`gallery_items` table with the same fields as columns.

## Phase 1 Scope — Components & Pages

Single route (`/`) composed of components, each a faithful port of the mockup's section, converting vanilla-JS interactivity to React:

- `nav-bar.tsx` — sticky nav, scroll-triggered background/border (`useEffect` + scroll listener or `IntersectionObserver`), mobile menu toggle, WhatsApp CTA button.
- `hero.tsx` — headline, sub, CTAs, hero illustration.
- `capabilities.tsx` — DTF vs. laser two-up panel.
- `gallery-section.tsx` + `gallery-grid.tsx` + `gallery-card.tsx` — renders `GALLERY_ITEMS`, client-side filter state (`useState<Craft | "all">`), masonry-style CSS columns like the mockup.
- `lightbox.tsx` — modal driven by selected-item state, focus-trapped, closes on `Escape`/backdrop click/close button — carry over the mockup's keyboard accessibility.
- `about.tsx` — studio story section (dark panel), stats.
- `contact-section.tsx` — contact methods list + `contact-form.tsx` (controlled inputs, builds a `wa.me` link client-side exactly like the mockup's `waLink()` helper — port that helper to `src/lib/whatsapp.ts`).
- `site-footer.tsx`.
- `use-reveal-on-scroll.ts` hook — reimplements the mockup's `IntersectionObserver` reveal animation, respecting `prefers-reduced-motion` (Tailwind's `motion-reduce:` variant or a media-query check).

Images: keep the mockup's inline-SVG "specimen illustration" style as the Phase 1 art direction (it's part of the brand identity, not a placeholder to apologize for) — store as small React components under `src/components/illustrations/`, referenced by `GalleryItem.image` indirection so swapping in real photography later is a data change, not a component rewrite.

Quality floor carried over explicitly: responsive breakpoints from the mockup's `@media` rules, visible focus states on all interactive elements, full keyboard operability (filters, lightbox, form, nav), `prefers-reduced-motion` support, correct RTL (logical properties, no hardcoded left/right).

## Content Punch List (not a build blocker, needed before real launch)

- Real WhatsApp number, phone, email, Instagram handle (mockup has placeholders).
- Owner's name for the About section (mockup has a literal `[שם האב]` placeholder).
- Confirm "SD" as the Latin-letters wordmark styled in Frank Ruhl Libre (my Phase 1 default) vs. any alternative treatment.
- Real product photography, if/when available, to replace the specimen illustrations per item.

## Deployment

- GitHub repo `sd-studio`, connected to a Vercel project — every push to `main` deploys, every PR gets a preview URL.
- Vercel Hobby during development; move to Pro before treating it as the live commercial site.

## Roadmap — Phases 2–6

Each phase is additive on top of the Phase 1 Next.js app; none requires reshaping the Phase 1 data model or component structure.

**Phase 2 — User uploads.** Provision Supabase (Storage + Auth + Postgres). Add `auth.users`-linked `designs` table (owner, file ref, status). New `/upload` route + Supabase Auth (magic link or Google) gate. Gallery data model unchanged; uploads are a parallel `designs` table, not a reshape of `gallery_items`.

**Phase 3 — LLM + tools design editor.** New `/editor` route: a canvas UI (e.g. Konva/Fabric.js) driven by a Claude-powered agent with tool calls mapped to canvas operations (move/recolor/resize/text), served via a Next.js Server Action or API route calling the Anthropic API. Edit history/versions stored in Supabase (`design_versions` table), files in Supabase Storage. No change to Phase 1 routes.

**Phase 4 — AI preview on physical product.** Server route takes a `designs` record + a product template (shirt/wood panel/etc.) and calls an image-compositing/generation API, storing the result back to Storage and linking it to the design. Purely additive: new table (`previews`) + new route.

**Phase 5 — Payments (Israeli market).** Israeli-market processor (Tranzila / Cardcom / Grow / PayPlus — Stripe's ILS/Israel support is limited, evaluate at the time) integrated via a checkout Server Action + webhook route. New `orders`, `order_items`, `payments` tables; `GalleryItem.price` (display string) extends into structured SKU/variant pricing without touching the rest of the item shape.

**Phase 6 — Shipping / order management.** `shipments` table + order status fields; integration with an Israeli courier API or a manual fulfillment view in an admin panel (which itself becomes the natural home for the Phase-1-deferred "owner edits the gallery" admin UI, now that Supabase/auth already exist).

## Verification (Phase 1)

- `pnpm dev` — visually confirm RTL layout, fonts, and craft-accent colors match the mockup.
- Gallery filters (all/print/laser) toggle correctly; lightbox opens per card, closes via close button / backdrop click / `Escape`.
- Keyboard-only pass: tab through nav, filters, gallery cards, lightbox, and the contact form — visible focus ring at every stop.
- DevTools: emulate `prefers-reduced-motion: reduce` (animations disabled) and a mobile viewport (nav collapses to toggle menu, single-column gallery).
- Submit the contact form and confirm it opens a `wa.me` link with the expected pre-filled Hebrew message; same check for nav/contact-method WhatsApp links.
- `pnpm build` succeeds; push to a branch and confirm the Vercel preview deployment renders identically.
