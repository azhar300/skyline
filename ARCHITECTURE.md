# ARCHITECTURE.md — Skyline Global Industries

**Companion to DESIGN.md.** Covers information architecture, user journeys, page-by-page structure, component architecture, product data architecture, responsive/animation/SEO/performance strategy, and project folder structure.

---

## 1. Information Architecture

```
/                          Home
/about                     About
/products                  Products (all, filterable by category)
/products/:category        Products (pre-filtered by category)
/products/:category/:slug  Product Detail
/oem-private-label         OEM & Private Label
/manufacturing             Manufacturing
/quality                   Quality & Commitment
/credentials               Credentials
/gallery                   Gallery
/contact                   Contact (Request a Quote)
```

- Header nav order: About · Products · OEM & Private Label · Manufacturing · Quality · Gallery · Contact — with "Request a Quote" as a persistent CTA button, not a nav link.
- Credentials is reachable from the footer and cross-linked from About/Quality, not a top-level header item — it supports trust, it doesn't need primary nav real estate.
- Breadcrumbs on Products/Product Detail: `Home / Products / [Category] / [Product Name]` — doubles as SEO breadcrumb schema (see §8).

---

## 2. User Journeys

### Journey A — International brand sourcing manager (highest-value visitor)
Goal: qualify Skyline as an OEM/private-label partner before ever emailing.
`Home (hero credibility) → OEM & Private Label → Manufacturing → Quality → Credentials → Contact (quote, Product Interest = "OEM / Private Label")`
Design implication: OEM & Private Label must stand fully on its own as a persuasive page, not a thin sub-section — it's the primary conversion path for the highest-value segment, referenced twice from Home.

### Journey B — Distributor/importer browsing by category
Goal: find products matching an existing product line, compare specs, request a quote on 1–3 specific items.
`Home or direct → Products → Category filter → Product Detail (spec review) → Contact (pre-filled Product Interest)`
Design implication: Product Detail must carry enough structured spec data (materials, sizes, MOQ) to answer "can I resell this" without an email round-trip. "Request Quote for This Product" CTA on every Product Detail page, pre-filling the Contact form's Product Interest field via query param (e.g., `/contact?product=slgi-mg-01`).

### Journey C — Returning/referred contact with a specific ask
Goal: reach a human fast.
`Any page → header CTA or footer contact block → Contact`
Design implication: Contact's WhatsApp/phone/email must be visible without scrolling on the Contact page, and the header CTA must be a one-click path from anywhere on the site.

### Journey D — Credibility-checker (procurement/compliance reviewer)
Goal: verify legitimacy before a buyer commits — often arrives via a shared link, not the homepage.
`Credentials → About → Gallery (factory) → back to buyer's own workflow`
Design implication: Credentials and About must work as standalone landing pages (full nav, no reliance on homepage context) since this persona may land here directly from an email attachment or LinkedIn share.

---

## 3. Page Structure

### 3.1 Home
1. **Hero** — headline "Premium Glove Manufacturing for Global Brands," supporting line (OEM / Private Label / Custom Manufacturing / International B2B Supply), Primary CTA "Explore Products," Secondary CTA "Request a Quote," supporting visual (product or factory shot, duotone treatment).
2. **Credibility strip** — credential/stat cards (§8.3 in DESIGN.md), catalogue-sourced only.
3. **Company introduction** — short editorial block, navy background, 8-col text measure.
4. **Product categories** — grid of category tiles (image + name + count), links into `/products/:category`.
5. **OEM / Private Label teaser** — 2-column: copy + capability highlights, CTA into `/oem-private-label`.
6. **Manufacturing teaser** — process highlights (only steps confirmed by catalogue), CTA into `/manufacturing`.
7. **Quality** — certifications/standards teaser, CTA into `/quality`.
8. **Featured products** — curated grid (`featured: true` from `products.ts`), 4–8 items.
9. **Credentials strip** — certification badges/logos, CTA into `/credentials`.
10. **Final CTA band** — full-width navy/cyan section, "Request a Quote," restated value prop.

### 3.2 About
Company narrative (catalogue-sourced) · positioning statement · leadership/values if catalogue supports it · link out to Manufacturing, Quality, Credentials as "learn more" cards rather than duplicating that content here.

### 3.3 Products
Sticky category filter bar (chips, §11 in DESIGN.md) · result count · responsive product grid (§4 in DESIGN.md) · empty-state handling if a category filter returns nothing · no pagination for ~40–50 items — single scrollable grid with lazy-loaded images is sufficient; add pagination only if catalogue count grows materially beyond that.

### 3.4 Product Detail
Breadcrumb · image gallery (main + thumbnails, if multiple images exist per product) · product name + code (`text-mono`) + category badge · short description · **spec table** (materials, sizes, colors, applications, MOQ — each field only rendered if populated) · "Request Quote for This Product" CTA · related products (same category, 3–4 items).

### 3.5 OEM & Private Label
What OEM/private-label means for a buyer (plain language) · capabilities list (catalogue-sourced) · process overview (design/sample/production/QC/ship — only stages catalogue confirms) · CTA into Contact with Product Interest = "OEM / Private Label."

### 3.6 Manufacturing
Facility/process narrative · equipment or capability highlights if catalogue supports specifics · photography-led (Gallery cross-link) · avoid invented capacity figures.

### 3.7 Quality & Commitment
Standards/testing approach (catalogue-sourced) · relationship to Credentials page (Quality = narrative, Credentials = the formal badge/certificate list — don't duplicate).

### 3.8 Credentials
Built entirely on the `CertificateCard` / `CertificateLightbox` system in DESIGN.md §18: a grid of certificate cards (thumbnail, issuing organization, title, reference number and dates where the source document shows them), each opening a lightbox with the full document and its metadata. Governed by the same section's eligibility rule — **only finalized, issued documents are ever placed here**; a submitted-but-unpaid application or any other in-progress registration is not a credential.

**Confirmed for launch (client sign-off):** SECP Certificate of Incorporation — Skyline Global Industries (SMC-Private) Limited, Corporate Unique Identification No. 0323878, issued 22-Jan-2026. One `CertificateCard`. Must be labeled and described as a **Certificate of Incorporation / legal company registration** — never as a quality, safety, or manufacturing-standard certification. See DESIGN.md §18.6.

**Confirmed excluded:** FBR Taxpayer Registration Certificate. Not built into a `CertificateCard`, not displayed anywhere on the site — the document identifies an individual taxpayer, not the company, and there is no authorization to publish that person's name/address.

Credentials page at launch therefore contains exactly one certificate card. That is the honest state of the evidence — do not pad the grid with placeholder cards, "coming soon" states, or invented certifications to make the page look fuller.

### 3.9 Gallery
Factory, process, and product photography grid · lightbox on click · organized by category tab (Factory / Process / Products) if volume warrants it, otherwise a single curated grid.

### 3.10 Contact
Quote request form (§10 in DESIGN.md) · WhatsApp / email / phone displayed prominently · physical address (Sialkot, Punjab, Pakistan) · optional embedded map · form pre-fill via `?product=slug` query param from Product Detail pages.

---

## 4. Component Architecture

```
src/components/
├── primitives/          # Button, Badge, Input, Select, Textarea, Chip, IconButton
├── layout/               # Header, MobileNav, Footer, Container, Section, PageHero
├── motion/               # ScrollReveal, StaggerGroup, CutLineDivider (wraps Framer Motion)
├── product/              # ProductCard, ProductGrid, CategoryFilter, ProductSpecTable,
│                         # ProductGallery, RelatedProducts
├── sections/             # HomeHero, CredibilityStrip, CategoryTiles, OEMTeaser,
│                         # ManufacturingTeaser, QualityTeaser, FeaturedProducts,
│                         # CredentialsStrip, FinalCTA
├── forms/                # QuoteRequestForm, FormField, FormSuccess
└── shared/                # Breadcrumbs, CredentialBadge, StatCard, SEO (meta/OG wrapper),
                          # CertificateCard, CertificateLightbox (see DESIGN.md §18)
```

Conventions:
- **`primitives/`** are pure, no business logic, fully reusable, styled directly off DESIGN.md tokens.
- **`sections/`** are Home-specific compositions — not reused elsewhere, so they're allowed to be less generic than primitives.
- **`product/`** components are the ones doing the heavy lifting of §5 below — they read from `products.ts`, never hardcode product content.
- Every component that renders on scroll wraps in `motion/ScrollReveal` rather than each component hand-rolling its own `whileInView` — keeps animation timing (§14 in DESIGN.md) centralized and consistent.

---

## 5. Product Architecture

### 5.1 Data shape (`src/data/products.ts`)

```ts
export type ProductCategory =
  | "motorbike-gloves"   // SLGI-MG-01–15
  | "rugby-gloves"       // SLGI-RAG-01–08 — client-confirmed name. Source catalogue
                          // uses two different labels for this category ("Football
                          // Gloves" on the overview tile, "Rugby American Gloves" on
                          // the product page) — neither is used; "Rugby Gloves" is final.
  | "golf-gloves"        // SLGI-GG-01–08
  | "fitness-gloves"     // SLGI-FG-01–08
  | "cycling-gloves"     // SLGI-CG-01–08
  | "tactical-gloves";   // SLGI-TG-01–08, corrected sequence — see §11
  // CONFIRMED FINAL LIST (client sign-off). Do not re-derive this from the
  // catalogue's page-4 overview, which still visually shows 8 tiles including
  // Safety Gloves and Leather Gloves — both are explicitly excluded: no
  // verified products exist for either, and none may be added or implied.

export interface Product {
  id: string;                 // stable internal id, e.g. "mg-01"
  productCode: string;        // catalogue code, e.g. "SLGI-MG-01"
  name: string;
  category: ProductCategory;
  slug: string;                // URL slug, e.g. "motorbike-gloves"
  image: string;                // primary image path
  images?: string[];            // optional gallery, if catalogue provides multiple shots
  shortDescription: string;     // card + meta description source
  description: string;          // full detail-page copy
  features?: string[];
  materials?: string[];
  sizes?: string[];
  colors?: string[];
  applications?: string[];
  moq?: string;                 // string, not number — catalogue MOQs are often "500 pairs" style
  featured?: boolean;
}
// LAUNCH DATA RULE (client-confirmed): the catalogue provides no reliable
// per-product data for materials, sizes, colors, applications, technical
// ratings, or individual MOQ. Leave these fields undefined for every product
// at launch — do not fill them with placeholder, inferred, or
// "typical for this category" values. shortDescription/description may
// contain concise, non-technical, non-claim-making copy (category + general
// intended use only) — never fabricated specs, certifications, or
// performance claims. ProductSpecTable's existing conditional-render
// behavior (only show populated fields) is what makes an almost-empty spec
// table correct, not a bug to work around.

export const products: Product[] = [
  // populated from the client-supplied catalogue — none invented.
];
```

- **Every optional field renders conditionally** in `ProductSpecTable` and `ProductCard` — a missing `sizes` array simply omits that row, it never falls back to placeholder text like "Various."
- `category` doubles as the filter key and the `/products/:category` route param — keep it kebab-case and stable, since it's also used in URLs and should stay SEO-stable once published.

### 5.2 Routing pattern

- `/products` — no filter, full grid.
- `/products/:category` — grid pre-filtered; invalid category → redirect to `/products` with all filters cleared (not a 404, since it's a filter state, not a resource).
- `/products/:category/:slug` — resolved via `products.find(p => p.category === category && p.slug === slug)`; genuinely missing product → real 404 page.
- All routes generated dynamically from the `products` array — **no per-product files, no per-product manually coded pages.** Adding a product means adding one object to `products.ts`.

### 5.3 Category filter logic

- Category list is derived from `products.ts` at build time (`[...new Set(products.map(p => p.category))]`) rather than hardcoded twice — prevents nav and data from drifting out of sync as the catalogue changes.
- Filter state lives in the URL (route param + optional query params for secondary filters like material/size if the catalogue supports faceting later), not just component state — makes filtered views shareable/bookmarkable, which matters for a B2B buyer forwarding a link internally.

---

## 6. Responsive Strategy

- Mobile-first Tailwind: base styles target `sm`, layer up with `md:` / `lg:` / `xl:` per the breakpoint table in DESIGN.md §4.
- Header collapses to hamburger + full-screen nav below `lg` (1024px) — B2B decision-makers frequently browse on tablet, so the collapse threshold is intentionally later than a typical consumer site's `md` breakpoint.
- Product grid: 1 → 2 → 3 → 4 columns across `sm → md → lg → xl` (matches DESIGN.md §4).
- Spec tables (Product Detail) convert from a two-column table (desktop) to stacked label/value rows (mobile) rather than a horizontally scrolling table.
- Images: `<img>` with `srcset`/`sizes` (or Vite's built-in asset handling) so mobile never downloads desktop-resolution product photography.
- Touch targets ≥44px on all interactive elements per DESIGN.md §16, verified explicitly on category filter chips and gallery thumbnails, which are the easiest to under-size.

---

## 7. Animation Strategy (Framer Motion)

Implements DESIGN.md §14 in code terms:

- **Page transitions:** simple opacity + 8px translateY fade between routes (200–250ms), not full route-change choreography — keeps navigation feeling instant for a buyer clicking through many product pages.
- **Scroll reveals:** shared `ScrollReveal` component using `whileInView` + `viewport={{ once: true, amount: 0.2 }}`, `variants` for fade/translateY, consumed by every section/card rather than reimplemented per component.
- **Stagger:** `StaggerGroup` wraps `ProductGrid`/`CredentialsStrip` children with `staggerChildren: 0.06–0.08`, capped so grids with 12+ visible items don't produce a visibly long cascade (cap total stagger delay budget, not per-item delay).
- **Hero sequence:** one `AnimatePresence`-orchestrated load: headline → subhead → CTAs → visual, defined once in `HomeHero`, not reused as a pattern elsewhere (per DESIGN.md, one orchestrated moment, not scattered effects).
- **Hover micro-interactions:** handled via CSS transitions/Tailwind where possible (cheaper than Framer Motion for simple hover states) — reserve Framer Motion for layout-affecting or scroll-triggered motion.
- **`prefers-reduced-motion`:** a single hook (`useReducedMotion` from Framer Motion) gates all entrance variants at the `ScrollReveal`/`StaggerGroup` level, so compliance is automatic for every consumer rather than re-checked per component.

---

## 8. SEO Strategy

- **URLs:** already SEO-clean by design (§1, §5.2) — kebab-case, human-readable, category-scoped.
- **Titles:** template `{Page/Product Name} | Skyline Global Industries` (Home uses `Skyline Global Industries | Premium Glove Manufacturer & Exporter, Sialkot`). Product Detail titles include the product code: `{Product Name} ({Product Code}) | Skyline Global Industries`.
- **Meta descriptions:** Product Detail sources from `shortDescription`; static pages get a hand-written 150–160 char description each — never auto-truncated body copy.
- **Open Graph:** shared `SEO` component sets `og:title`, `og:description`, `og:image` (product primary image or a default brand OG card for non-product pages), `og:type` (`product` for Product Detail via meta tags, `website` elsewhere).
- **Structured data:** `Organization` schema site-wide (name, logo, address, sameAs if catalogue confirms social links); `Product` schema on Product Detail pages (name, image, description, category — no fabricated `offers`/price/rating data, since this isn't e-commerce and no such data exists); `BreadcrumbList` schema matching the visible breadcrumb.
- **Sitemap/robots:** `sitemap.xml` generated at build time by iterating static routes + `products.ts` (so it never goes stale as products are added); `robots.txt` allows all, points to the sitemap.
- **Semantic HTML:** one `<h1>` per page (Product Detail's `<h1>` is the product name), `<nav>`/`<main>`/`<footer>` landmarks, product grid as a `<ul>` of cards for assistive tech and crawlers alike.

---

## 9. Performance Strategy

- **No CMS/backend** means every image is a build-time local asset — run all catalogue photography through a single optimization pass (WebP/AVIF with JPEG fallback) before import, rather than optimizing ad hoc per page.
- **Lazy loading:** all below-the-fold images (`loading="lazy"`), product grid images additionally deferred via intersection observer if the grid is long, hero image is the only eagerly-loaded image on the page (`fetchpriority="high"`).
- **Code splitting:** route-based splitting via React Router + `React.lazy` — Product Detail, Gallery, and Contact (form logic) split into separate chunks from the Home bundle, since a first-time visitor most often lands on Home or a Product page, not both.
- **Fonts:** Geist Sans + Geist Mono self-hosted (woff2, `font-display: swap`), subset to Latin if the catalogue content is English-only, preloaded for the two weights actually used above the fold (headline + body).
- **Minimal dependencies:** Framer Motion and Lucide React are the only non-trivial runtime dependencies beyond React/Router — resist adding a UI kit on top of Tailwind, since DESIGN.md's primitives cover the full surface needed.
- **Bundle budget (soft target):** initial JS ≤ 180KB gzipped for the Home route; enforced by keeping `products.ts` data itself lightweight (no embedded base64 images in the data file — paths only) and code-splitting per §above.
- **Animation cost:** entrance animations use `transform`/`opacity` only (GPU-composited), never animate `width`/`height`/`top`/`left` directly, per DESIGN.md's motion rules.

---

## 10. Project Folder Structure

```
skyline-global-industries/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── og/                        # default OG image(s)
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── router.tsx                  # route definitions incl. dynamic /products/:category/:slug
│   ├── data/
│   │   └── products.ts
│   ├── components/
│   │   ├── primitives/
│   │   ├── layout/
│   │   ├── motion/
│   │   ├── product/
│   │   ├── sections/
│   │   ├── forms/
│   │   └── shared/
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Products.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── OEMPrivateLabel.tsx
│   │   ├── Manufacturing.tsx
│   │   ├── Quality.tsx
│   │   ├── Credentials.tsx
│   │   ├── Gallery.tsx
│   │   ├── Contact.tsx
│   │   └── NotFound.tsx
│   ├── lib/
│   │   ├── seo.ts                  # meta/OG/JSON-LD helpers
│   │   ├── sitemap-data.ts         # shared source for build-time sitemap generation
│   │   └── utils.ts
│   ├── styles/
│   │   └── globals.css             # Tailwind entry + CSS variable tokens from DESIGN.md
│   └── assets/
│       ├── products/                 # optimized product imagery
│       └── editorial/                # factory/process/gallery imagery
├── DESIGN.md
├── ARCHITECTURE.md
├── tailwind.config.ts               # tokens mapped 1:1 from DESIGN.md §1–§6
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 11. Open Items

### Resolved by client decision
1. Category list confirmed at 6 (§5.1): Motorbike, Rugby, Golf, Fitness, Cycling, Tactical. Safety Gloves and Leather Gloves are confirmed excluded — no verified products exist for either.
2. Rugby Gloves is the confirmed category name (source catalogue was inconsistent between "Football Gloves" and "Rugby American Gloves" — neither is used).
3. Tactical Gloves numbering corrected: the catalogue's duplicate `SLGI-TG-05` label is a source error. The 8 physical products on that catalogue page map to `SLGI-TG-01` through `SLGI-TG-08` sequentially, one product per code — not treated as two separate TG-05 products.
4. Credentials resolved: SECP Certificate of Incorporation confirmed for use (labeled accurately as a legal registration document, not a quality certification — DESIGN.md §18.6). FBR Taxpayer Registration Certificate confirmed excluded entirely.
5. Per-product technical data confirmed unavailable and not to be invented (§5.1 launch data rule). Product records at launch carry only: product code, category, image, and non-technical description.

### Still open — resolve before or during build
1. **Individual product photography — mostly resolved.** The client uploaded real per-product images to Cloudinary (`products` asset folder, one image per SKU code). 52 of the 55 previously-expected product codes are confirmed present and wired into `products.ts`: all of Rugby (8), Golf (8), Fitness (8), Cycling (8), Tactical (8), and 12 of 15 Motorbike codes. **Still missing: SLGI-MG-13, SLGI-MG-14, SLGI-MG-15** — not in Cloudinary yet, not invented, not placeholder-filled. Upload those 3 to the same Cloudinary folder with the same naming convention and add them to `products.ts`.
2. **Contact channels.** Catalogue provides phone `+92 342 7189884` and email `skylineglobalindustries@gmail.com` only. Still need: confirmation the phone number is WhatsApp-reachable, a street address (catalogue gives city/province/country only), and whether any social channels exist.
3. **Certificate source file quality.** The SECP Certificate of Incorporation currently only exists embedded inside a marketing slide layout (catalogue page 11). Confirm whether that's sufficient for `CertificateLightbox`'s full-resolution view or whether a clean, uncropped source scan is available.
4. **Non-technical product descriptions.** In scope per client decision 7 but not yet written — one concise, claim-free description per product/category still needs drafting.

Everything else in this document and DESIGN.md is ready to build against as-is.
