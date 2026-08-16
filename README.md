# Skyline Global Industries — Website

React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion. Built against
`ARCHITECTURE.md` and `DESIGN.md` in this repo.

## Status

Structure, routing, design tokens, layout, primitives, all 10 approved
routes, the product catalogue, credentials, contact form, and gallery are
implemented.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # typecheck + sitemap generation + production build
npm run preview   # serve the production build locally
npm run lint       # oxlint
```

**This zip has not been through `npm install` / `npm run build` in the
environment that assembled it (no network access there) — the commands
above have not been re-verified since the latest round of edits.** Run
`npm install && npm run build` as the first step and treat its output as
authoritative. See "Static checks performed" below for what *was* verified
without a real install.

## What's real vs. still open

**Real:** logo (client-provided image), category taxonomy, 52 of 55
confirmed product SKUs with real Cloudinary-hosted images (`src/data/products.ts`),
SECP Certificate of Incorporation **and** FBR Taxpayer Registration
Certificate (client-supplied, high-resolution — see note on the FBR one
below), confirmed phone/email/WhatsApp, confirmed social links (Instagram,
Facebook, TikTok), all catalogue-sourced marketing copy, a working contact
form wired to Formspree, and a Gallery page populated with real product
photography.

**Still open before this is a true production launch:**
- **SLGI-MG-13, SLGI-MG-14, SLGI-MG-15** — 3 of 15 Motorbike Glove images
  aren't in Cloudinary yet. Upload to the `products` folder with the same
  naming convention, then add to `products.ts`.
- **Tactical category needs a decision.** The original catalogue PDF prints
  `SLGI-TG-05` on two different gloves and never prints `SLGI-TG-04` at all
  (see `PRODUCT_VERIFICATION_REPORT.md` §2.1). The data currently in this
  zip has a clean `SLGI-TG-01`–`08` with no gap or duplicate — if that's
  because a real `TG-04` photo was sourced and confirmed, no action needed;
  if it was resolved by assumption rather than a confirmed source image,
  it's worth double-checking against the original catalogue before launch.
- **No dedicated factory/process photography.** The Home hero, Gallery, and
  Manufacturing page currently use product photography rather than actual
  factory/process shots. Swap in real photography under its own category
  in `Gallery.tsx` the moment it's available — the grid and lightbox don't
  need to change, just the image source.
- **Site domain is a placeholder** (`skylineglobalindustries.com`) in
  `src/lib/seo.ts` and `scripts/generate-sitemap.ts` — replace with the real
  domain before deploying, or SEO tags and the sitemap will point at the
  wrong URL.
- **Street address** beyond city/region/country is still unconfirmed.
- **FBR Taxpayer Registration Certificate** is registered to an individual
  ("Type of Person: Individual," a personal name), not the company entity —
  common for a new single-member company, but still a personal document.
  Its home-address field has been redacted in the image used on the site;
  every other field (name, registration number, dates) is untouched. See
  `src/data/credentials.ts` for the full reasoning. If the unredacted photo
  is genuinely wanted publicly, that's a deliberate call to make explicitly
  — don't just swap the source file back in without re-reading that note.
- **Contact form backend is Formspree** (`https://formspree.io/f/xoeankkr`),
  a third-party hosted form service, not infrastructure this project runs
  or maintains. Confirm that endpoint is the client's own Formspree account
  before launch.

See `ARCHITECTURE.md` §11 for the complete open-items list.

## Static checks performed (no network access, no `npm install`)

- Every `@/...` import across the codebase resolves to a real file (186
  checked, 0 missing).
- Every named import matches a real export in its target file (0 real
  mismatches after excluding false positives from `type`-prefixed inline
  imports).
- A best-effort `tsc --noEmit` pass with hand-written ambient shims for
  `react-router-dom`, `framer-motion`, `lucide-react`, `tailwind-merge`,
  `clsx`, and the two `@fontsource` packages (since none of those, nor
  `@types/react`, are installed in that offline environment). The only
  errors it surfaced were artifacts of those simplified shims (e.g. `key`
  prop and generic-call errors that only appear without real `@types/react`
  present) — nothing that looked like a real bug in this codebase's own
  code. This is a good sign, not a substitute for a real `npm run build`.
