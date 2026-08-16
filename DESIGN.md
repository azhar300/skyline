# DESIGN.md — Skyline Global Industries Design System

**Project:** Skyline Global Industries — B2B Manufacturer/Exporter Website
**Stack:** React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lucide React
**Status:** Design system spec — pre-implementation

> This document is the single source of truth for visual and interaction design. It contains no invented company facts, statistics, or credentials — only design tokens and rules. Copy that appears in examples below is placeholder/illustrative and must be replaced with catalogue-sourced content during build.

---

## 0. Design Intent

Skyline is a manufacturer, not a retailer. The design should read like a **technical, precision-engineered export catalogue** rather than a consumer storefront — closer in spirit to an industrial spec sheet than an e-commerce theme. Every recurring motif in the system is drawn from the actual craft of glove-making (pattern cutting, stitch lines, grading rulers, spec tables) rather than generic SaaS decoration.

Two things carry the personality of the site:

1. **A restrained navy/cyan palette** used with high-contrast precision, not gradients.
2. **A "cut-line" system** — thin ruled dividers with tick marks, referencing pattern-cutting and grading lines — used sparingly as the one signature device (see §17).

Everything else stays quiet: large whitespace, disciplined type, real photography.

---

## 1. Color System

### 1.1 Core tokens (fixed — client-specified, do not alter)

| Token | Hex | Role |
|---|---|---|
| `--color-primary-navy` | `#001337` | Header, footer, dark sections, primary text on light |
| `--color-deep-navy` | `#003269` | Secondary dark surface, gradients base, hover on navy |
| `--color-blue` | `#003F83` | Primary interactive color (links, secondary buttons, icons) |
| `--color-cyan` | `#0E92B5` | Primary accent — CTAs, active states, highlights |
| `--color-teal` | `#3A91A3` | Secondary accent — supporting highlights, chart/data accents |
| `--color-gold` | `#DFAA4E` | Rare accent only — credential seals, "Est." markers, premium badges |
| `--color-white` | `#FFFFFF` | Primary surface, text-on-dark |
| `--color-bg-soft` | `#F5F7FA` | Section background alternation |
| `--color-text-dark` | `#0B1117` | Body text on light surfaces |
| `--color-text-muted` | `#64748B` | Secondary/supporting text, captions |
| `--color-border` | `#E2E8F0` | Hairline borders, dividers, card outlines |

### 1.2 Derived tones (needed for states — computed from core tokens)

| Token | Hex (approx) | Use |
|---|---|---|
| `--color-cyan-hover` | `#0C7E9E` | Cyan button/link hover (−10% lightness) |
| `--color-cyan-tint-10` | `#E6F4F8` | Cyan-tinted background (badges, active nav pill) |
| `--color-navy-tint-05` | `#F1F4F8` | Very subtle navy-tinted section background |
| `--color-blue-tint-10` | `#E5EBF3` | Selected/active card background |
| `--color-gold-tint-15` | `#FBF3E4` | Credential badge background |
| `--color-border-dark` | `#1B2A44` | Borders on navy surfaces |
| `--color-text-on-navy-muted` | `#8FA3C4` | Secondary text on navy sections |
| `--color-success` | `#1E8E5A` | Form success state |
| `--color-error` | `#C0392B` | Form error / validation state |

### 1.3 Distribution rule (60 / 30 / 10, adapted)

- **~60% White / Soft Background (`#FFFFFF`, `#F5F7FA`)** — the canvas. B2B buyers scan for facts; the page must feel light and fast to read, not heavy.
- **~30% Navy / Blue (`#001337`, `#003269`, `#003F83`)** — structure: header, footer, section headers, dark editorial breaks, text.
- **~10% Cyan / Teal (`#0E92B5`, `#3A91A3`)** — action and emphasis only: CTAs, links, active filters, chart accents, icon highlights.
- **Gold is a rounding error, not a color band.** Use it only for: credential/certification badges, a single "Est. [year]" or heritage mark if the catalogue supports one, and premium-tier labels (e.g. "Private Label"). Never as a background fill, never on buttons, never for more than one element per screen.

### 1.4 Hard constraints

- No purple, no violet, no magenta gradients.
- No neon or saturated gradient meshes. Gradients, where used at all, are navy→deep-navy or cyan→teal, both low-contrast and directional (135°), never rainbow.
- Dark sections use `--color-primary-navy` or `--color-deep-navy` as flat fills or a two-stop navy gradient — never black (`#000`).

### 1.5 Accessibility / contrast

- Body text (`--color-text-dark` on white/soft-bg) → contrast ratio 15.8:1 (AAA).
- `--color-text-muted` on white → 4.6:1 (AA for normal text, use ≥14px).
- White text on `--color-primary-navy` → 17.9:1 (AAA).
- White text on `--color-cyan` → 2.7:1 — **fails AA**. Never place white body text directly on cyan; use cyan only for icons, borders, or large bold headline text (≥24px bold clears AA-large at 3:1), or darken to `--color-cyan-hover` for text-bearing buttons.
- Gold text/icons on white → 2.1:1 — decorative use only, never for text conveying meaning.

---

## 2. Typography

### 2.1 Typeface pairing

| Role | Family | Fallback stack |
|---|---|---|
| Display / Headings | **Geist Sans** | `Inter, -apple-system, "Segoe UI", sans-serif` |
| Body | **Geist Sans** (same family, lighter weights) | same |
| Technical / Data (product codes, specs, MOQ, badges, form labels) | **Geist Mono** | `"JetBrains Mono", ui-monospace, monospace` |

**Rationale:** A single grotesk family (Geist) keeps the system quiet and premium rather than "two competing personalities." The deliberate choice is the **mono face for technical content** — product codes (`SLGI-MG-01`), sizes, materials %, MOQ figures, and spec-table values are set in Geist Mono. This borrows the visual language of a manufacturing spec sheet / packing list, which is the one typographic signature tied directly to the industrial-export subject matter, and it gives buyers an instant visual cue for "this is a hard fact" vs. "this is marketing copy." Inter remains the safe system fallback if Geist fails to load.

### 2.2 Type scale (8px-aligned, fluid between breakpoints)

| Token | Mobile | Desktop | Weight | Line-height | Letter-spacing | Use |
|---|---|---|---|---|---|---|
| `text-display` | 40px | 72px | 700 | 1.05 | −0.02em | Hero headline only |
| `text-h1` | 32px | 56px | 700 | 1.1 | −0.015em | Page titles |
| `text-h2` | 26px | 40px | 700 | 1.15 | −0.01em | Section titles |
| `text-h3` | 22px | 28px | 600 | 1.25 | −0.005em | Card / subsection titles |
| `text-h4` | 18px | 20px | 600 | 1.3 | 0 | Small headers, form section titles |
| `text-body-lg` | 18px | 19px | 400 | 1.6 | 0 | Intro/lede paragraphs |
| `text-body` | 16px | 16px | 400 | 1.65 | 0 | Default body |
| `text-body-sm` | 14px | 14px | 400 | 1.6 | 0 | Captions, helper text |
| `text-eyebrow` | 13px | 13px | 600 | 1.2 | 0.08em | Uppercase section labels |
| `text-mono` | 13px | 14px | 500 | 1.4 | 0.01em | Product codes, specs, badges (Geist Mono) |
| `text-button` | 15px | 15px | 600 | 1 | 0.01em | Button labels |

### 2.3 Usage rules

- Only **one** `text-display` per page (hero).
- Eyebrow labels (`text-eyebrow`) always precede an `h2`, set in `--color-cyan` or `--color-teal`, uppercase, paired with the cut-line tick (§17) — never used alone as decoration.
- Never justify body text. Left-align everything except centered short-form hero copy.
- Max body paragraph measure: 68–75 characters (`max-width: 65ch` on long-form text blocks).
- Product codes, dimensions, and quantities are **always** `text-mono`, even inline in prose (e.g., "Model `SLGI-MG-01` ships in cartons of 50 pairs").

---

## 3. Spacing System (8px base)

| Token | Value | Typical use |
|---|---|---|
| `space-1` | 4px | Icon-to-label gap, tight inline spacing |
| `space-2` | 8px | Base unit; badge padding |
| `space-3` | 12px | Form field internal padding |
| `space-4` | 16px | Card internal padding (mobile), gap between related elements |
| `space-6` | 24px | Card internal padding (desktop), grid gutters (mobile) |
| `space-8` | 32px | Grid gutters (desktop), gap between card and text block |
| `space-12` | 48px | Gap between sub-sections |
| `space-16` | 64px | Section vertical padding (mobile) |
| `space-24` | 96px | Section vertical padding (desktop) |
| `space-32` | 128px | Major section breaks (Home page only) |

Rule: **never use an off-scale value.** If a spacing need falls between tokens, round up to the next token rather than introducing e.g. `18px`.

---

## 4. Layout, Containers, Grid

| Breakpoint | Min-width | Container max-width | Columns | Gutter |
|---|---|---|---|---|
| `sm` (mobile) | 0 | 100% (16px side padding) | 4 | 16px |
| `md` (tablet) | 768px | 720px | 8 | 24px |
| `lg` (laptop) | 1024px | 960px | 12 | 24px |
| `xl` (desktop) | 1280px | 1200px | 12 | 32px |
| `2xl` (wide) | 1536px | 1360px | 12 | 32px |

- Global page container: `max-width: 1360px`, centered, `padding-inline: clamp(16px, 4vw, 32px)`.
- Editorial/dark sections (About narrative, Manufacturing story) may use a narrower 8-col text container (`max-width: 760px`) inside the full-bleed dark background for readability.
- Product grid: 1 col (mobile) → 2 col (md) → 3 col (lg) → 4 col (xl), using CSS grid with `auto-rows: 1fr` so card heights stay aligned.

---

## 5. Radius

| Token | Value | Use |
|---|---|---|
| `radius-xs` | 2px | Badges, tags, mono chips |
| `radius-sm` | 6px | Inputs, small buttons |
| `radius-md` | 10px | Cards, buttons (default) |
| `radius-lg` | 16px | Feature panels, image frames, modals |
| `radius-full` | 999px | Pills (nav active state, filter chips) |

Deliberately restrained — this is not a rounded-everything consumer app. Product photography frames use `radius-md` at most; large `radius-lg`/`2xl` "bubbly" cards are explicitly avoided per brief.

---

## 6. Shadows / Elevation

| Token | Value | Use |
|---|---|---|
| `shadow-xs` | `0 1px 2px rgba(11,17,23,0.04)` | Inputs, hairline cards |
| `shadow-sm` | `0 2px 8px rgba(0,19,55,0.06)` | Default card resting state |
| `shadow-md` | `0 8px 24px rgba(0,19,55,0.10)` | Card hover, dropdown menus |
| `shadow-lg` | `0 16px 40px rgba(0,19,55,0.14)` | Modal, quote-request panel, sticky header on scroll |
| `shadow-focus` | `0 0 0 3px rgba(14,146,181,0.35)` | Focus ring (see §15) |

Shadows are always navy-tinted (never pure black) to stay in-palette. No colored/cyan glow shadows on hover — that reads as generic SaaS.

---

## 7. Buttons

| Variant | Background | Text | Border | Hover | Use |
|---|---|---|---|---|---|
| **Primary** | `--color-cyan` | White | none | `--color-cyan-hover`, `shadow-md` | Main conversion action ("Request a Quote") |
| **Secondary** | Transparent | `--color-primary-navy` | 1.5px `--color-primary-navy` | fill navy 8%, border stays | "Explore Products", secondary CTAs |
| **On-dark** | Transparent | White | 1.5px `rgba(255,255,255,0.4)` | fill white 10% | Buttons on navy hero/sections |
| **Ghost/Text** | none | `--color-blue` | none | underline + `--color-cyan` | Inline "Learn more →" links |
| **Disabled** | `#E2E8F0` | `--color-text-muted` | none | none | Form submit while invalid |

- Height: 48px (default), 56px (hero CTAs), 40px (compact/inline).
- Padding: `space-6` horizontal minimum.
- Radius: `radius-md`.
- Icon-in-button: Lucide icon 18px, `space-2` gap, trailing arrow (`ArrowRight`) on primary CTAs only, animates `translateX(2px)` on hover.
- Never more than one Primary button visible per viewport section — Secondary/Ghost for everything else.

---

## 8. Cards

### 8.1 Generic card
- Background: white. Border: 1px `--color-border`. Radius: `radius-md`. Shadow: `shadow-sm` → `shadow-md` on hover, with a 1px translateY(-2px) lift (150ms).
- Padding: `space-6` (mobile) / `space-8` (desktop).

### 8.2 Product card
- Image area: fixed aspect ratio `4:5`, `object-fit: cover`, subtle navy duotone overlay at 0% opacity → 8% on hover (see §13).
- On image, top-left: category badge (§12). Top-right (on hover only): quick-view icon button.
- Below image: `text-eyebrow` category label (cyan) → product name (`text-h4`) → product code (`text-mono`, muted) → 1-line short description (`text-body-sm`, muted, clamped).
- Footer row: MOQ chip + "View Details →" ghost link, split left/right.
- Hover state: card lifts (`shadow-md`), image scales `1.03` (400ms ease-out, overflow hidden on parent), border color shifts to `--color-cyan` at 40% opacity.

### 8.3 Credential / stat card
- Flat, no shadow, 1px border, `radius-sm`. Icon (Lucide, 24px, `--color-cyan`) top, label (`text-eyebrow`) below, value only if catalogue-sourced (`text-h3`).
- Used in Credentials page and Home credibility strip. **No invented numbers** — if the catalogue provides no quantifiable stat, use a qualitative credential label instead (e.g., certification name, not a fabricated count).

---

## 9. Navigation

### 9.1 Header (sticky)
- Height: 88px at top of page → shrinks to 64px on scroll (`shadow-sm` appears), background white → white/95% + backdrop-blur(8px) on scroll.
- Logo left. Nav center/right: About · Products · OEM & Private Label · Manufacturing · Quality · Gallery · Contact.
- Active link: `--color-cyan` text + 2px underline offset 6px.
- Primary CTA ("Request a Quote") always visible top-right as a compact Primary button, even in mobile header.
- Mobile: hamburger → full-screen navy overlay panel, nav items in `text-h3`, staggered fade-up entrance (Framer Motion, 40ms stagger).

### 9.2 Footer
- Background `--color-primary-navy`, text white/`--color-text-on-navy-muted`.
- 4-column grid (desktop) → stacked accordion (mobile): Company / Products (category links) / Resources (OEM, Quality, Credentials, Gallery) / Contact (address, WhatsApp, email, phone icons).
- Bottom bar: copyright, "Manufactured & Exported from Sialkot, Pakistan," social icons (only if catalogue confirms active channels), thin `--color-border-dark` divider above.
- One restrained cut-line tick divider (§17) between the link grid and bottom bar — the only place the motif appears in gold, at 1px, low emphasis.

---

## 10. Forms (Quote Request)

- Label above field, `text-body-sm` weight 600, `--color-text-dark`.
- Input: 48px height, `radius-sm`, 1px `--color-border`, `space-4` horizontal padding, `text-body`.
- Focus: border → `--color-cyan`, `shadow-focus` ring, label color → `--color-blue`.
- Error: border → `--color-error`, helper text below in `--color-error` `text-body-sm`, error icon (Lucide `AlertCircle`) inline.
- Success (post-submit): full-panel confirmation state, cyan check icon, navy heading, no auto-redirect — B2B users expect a written confirmation on-screen plus (ideally) an email echo.
- Field types needed: Name, Company, Email, Phone/WhatsApp, Country (select, searchable), Product Interest (select, populated from `products.ts` categories), Quantity, Message (textarea, 4 rows default, autogrow).
- Multi-column layout on desktop (2-col grid for short fields: Name/Company, Email/Phone, Country/Product Interest), single column on mobile. Message field always full-width.

---

## 11. Badges / Tags

| Type | Style | Example |
|---|---|---|
| Category badge | `radius-xs`, `--color-blue-tint-10` bg, `--color-blue` text, `text-mono` 11px uppercase | `RIDING GLOVES` |
| OEM/Private Label tag | `radius-full`, `--color-cyan` 10% bg, `--color-cyan-hover` text | `OEM Available` |
| Credential/cert badge | `radius-xs`, `--color-gold-tint-15` bg, gold border 1px, gold icon | Certification name (catalogue-sourced only) |
| MOQ chip | `radius-full`, transparent, 1px `--color-border`, `text-mono` muted | `MOQ: 500 pairs` (value from catalogue) |

All badges: fixed height 24–28px, never wrap to two lines — truncate with ellipsis if needed rather than growing the card.

---

## 12. Iconography

- Library: Lucide React exclusively — no mixed icon sets.
- Default stroke width: 1.75px. Size scale: 16 / 18 / 20 / 24 / 32px only.
- Color: inherits text color by default; `--color-cyan` for interactive/accent icons; white on navy surfaces.
- Category icons (Products page filters) should be literal and restrained (e.g., a glove-outline-adjacent icon or simple geometric mark per category) — never decorative illustration.

---

## 13. Imagery Treatment

- Product photography: neutral/light background as provided in catalogue; if backgrounds are inconsistent, standardize with a soft `--color-bg-soft` matte, not pure white, to avoid a cutout/stock-photo look.
- Editorial/factory photography (Manufacturing, About): apply a consistent navy duotone overlay at low opacity (`--color-primary-navy` at 15–20% multiply blend) to unify shots from different sources and reinforce brand color even in photography.
- Hover reveal pattern for feature images: subtle `scale(1.03)` + overlay opacity fade-out (from 20%→0%) — the image "comes into focus" on interaction.
- No stock photography of generic hands-shaking / globe-with-lines B2B clichés. If real factory/product imagery is limited, prefer macro/detail shots (stitching, material texture, packaging) over generic corporate stock.

---

## 14. Motion & Animation Rules

- Library: Framer Motion.
- Durations: **150ms** micro (hover/focus), **300ms** standard (card reveal, image scale), **500ms** entrance (section on scroll), **700ms max** for hero sequence — nothing site-wide exceeds 700ms.
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-expo-ish) for entrances; `ease-in-out` for hover state toggles.
- Scroll reveals: fade + `translateY(16px)→0`, triggered once at 20% viewport intersection, staggered 60–80ms per sibling in grids (product cards, credential cards) — cap stagger groups at 6 items, batch further items with no additional delay.
- Hero: one orchestrated load sequence only (headline → subhead → CTAs → supporting visual, ~80ms stagger), not scattered per-element animation.
- **Respect `prefers-reduced-motion`:** all transform/opacity entrance animations collapse to instant or 100ms opacity-only fade; no exceptions.
- No parallax scrolling, no scroll-jacking, no infinite marquees except an optional slow (40s+ loop) credential/logo strip if the catalogue provides partner/buyer logos.

---

## 15. Interaction States

| State | Rule |
|---|---|
| Hover (buttons/links) | Color shift + 150ms ease; primary buttons also get `shadow-md` |
| Hover (cards) | `translateY(-2px)`, `shadow-md`, 200ms |
| Active/pressed | `scale(0.98)`, 80ms, no shadow change |
| Focus-visible | Always show `shadow-focus` ring — never `outline: none` without a replacement |
| Disabled | 50% opacity, `cursor: not-allowed`, no hover transform |
| Loading (form submit) | Button label replaced with inline spinner (Lucide `Loader2`, spin animation), button stays same width (no layout shift) |

---

## 16. Accessibility Rules

- All interactive elements keyboard-reachable in logical DOM order; visible focus ring per §15 on every focusable element, including custom filter chips and card links.
- Color is never the only signal — form errors pair icon + text + border; category filters pair active color with a filled/pill state, not color alone.
- All `<img>` require descriptive `alt` text sourced from catalogue product names/categories, not filenames.
- Heading hierarchy strictly sequential per page (one `h1`, nested `h2`/`h3`, no skipped levels) — critical since this doubles as the SEO structure.
- Minimum touch target 44×44px on mobile for all buttons/links, including card "View Details" links.
- Forms: every input programmatically associated with its `<label>` (not placeholder-as-label); error messages linked via `aria-describedby`.
- Animation respects `prefers-reduced-motion` (§14) as a hard requirement, not a nice-to-have.

---

## 17. Signature Element: The Cut-Line System

A single recurring device drawn from glove pattern-cutting and grading rulers, used with restraint:

- **Section rule:** a 1px horizontal line in `--color-border` (light sections) or `--color-border-dark` (dark sections), with 3–5 short perpendicular tick marks (4px tall, 2px stroke, `--color-cyan`) spaced along it at irregular "grading" intervals — evokes a cutting-pattern guideline, not a ruler grid.
- **Eyebrow pairing:** every `text-eyebrow` label sits to the right of one short tick-rule segment (~24px), not a full-width line — keeps it a punctuation mark, not decoration.
- **Image corner marks:** on product image hover only, four small L-shaped corner brackets (like technical crop marks) fade in around the image frame at 60% opacity — reinforces "precision-manufactured" without adding clutter.
- **Where it must NOT appear:** inside body paragraphs, on every card border, or more than once per section. It is punctuation, used maybe 3–5 times per page, never a repeating pattern/texture fill.

---

## 18. Certificate / Credential Card System

A dedicated pattern for presenting official, catalogue/client-provided certificates and registrations to international B2B buyers. This governs the Credentials page (see ARCHITECTURE.md §3.8) and any credential references elsewhere on the site.

### 18.1 Eligibility rule (read first)

**Only fully issued, finalized credential documents populate this system.** A submitted-but-unpaid application, a pending registration, a draft, or an internal portal screenshot is not a credential and must never be built into a `CertificateCard` — no matter how official-looking the source document is. If what's on hand is a pending/in-progress document, it stays out of the site entirely until a final, issued version exists. This is a hard content rule, not a styling preference.

### 18.2 `CertificateCard`

| Element | Spec |
|---|---|
| Thumbnail | Portrait `3:4` frame (certificates are typically A4), `object-fit: contain` on a `--color-bg-soft` mat rather than `cover` — never crop a certificate to fill a frame. |
| Border/accent | 1px `--color-border`, with a thin `--color-gold` top rule (2px) — the one place a solid gold line is acceptable, since this is the "formal document" context §1.3 reserves gold for. |
| Issuing organization | `text-eyebrow`, `--color-cyan` |
| Certificate title | `text-h4` |
| Reference / certificate number | `text-mono`, muted — **rendered only if the source document itself shows one.** Never generated, never "TBD." |
| Issue date / expiry date | `text-body-sm`, muted — each line renders independently; if only one of the two is visible on the source document, show only that one. |
| Scope / standard | `text-body-sm`, quoted/verbatim from the certificate where stated (e.g., an ISO standard number) — not paraphrased into broader marketing language. |
| Action | Ghost link "View Certificate →" opens `CertificateLightbox` |

Any field with no source data is **omitted entirely** — the card never fills gaps with "N/A," "Available on request," or similar.

### 18.3 `CertificateLightbox`

- Full-resolution certificate image (or embedded PDF page) on open, metadata panel alongside (desktop) or below (mobile) repeating the fields from §18.2 at full size.
- Standard modal behavior: `Escape` to close, focus-trapped, `shadow-lg`, backdrop at `--color-primary-navy` 60% opacity.
- "Download PDF" action only if the source file is a distributable PDF (not for a raw screenshot).

### 18.4 Source-document hygiene

Before any scan or screenshot becomes a `CertificateCard` thumbnail:

- Crop out browser chrome, portal URLs, account/profile info, application or case IDs, fee/payment amounts, and any other operational detail that isn't part of the certificate itself. A credential should read as a certificate, not as a screenshot of a web application mid-process.
- Redact anything sensitive that isn't needed to establish the credential's validity (per the brief: *do not display sensitive information unnecessarily*).
- If a reference/verification number is genuinely part of the certificate (e.g., a certificate serial number meant to be quoted by a verifier), it may be shown in `text-mono` — this is different from an internal application ID and should not be confused with one.

### 18.5 What this section is not for

Not a place for aspirational badges, "as seen in" logos, or capability claims — those belong to their respective content sections (Manufacturing, Quality) written in prose, clearly distinguished from primary-source documents. The Credentials page's entire authority rests on only ever showing real, finalized, verifiable documents.

### 18.6 Legal registration vs. quality certification — do not conflate

Not every credential card makes the same claim. A government company-registration document (e.g. a Certificate of Incorporation) proves the business is a legally registered legal entity. It says nothing about product quality, manufacturing standards, or testing. A quality/testing certification (e.g. an ISO standard, if one is obtained later) proves something else entirely. `CertificateCard`'s issuing-organization and title fields must state plainly which kind of document is shown (e.g. "Certificate of Incorporation," "Securities and Exchange Commission of Pakistan") and copy anywhere on the site must never summarize a legal-registration document in language that implies a quality or manufacturing standard was met. This is not a hypothetical: the only certificate confirmed for launch (ARCHITECTURE.md §3.8) is a Certificate of Incorporation, and Quality page (§3.7) copy must not cite it as if it were a quality mark.

---

## 19. Design Guardrails (recap)

**Do:** navy/blue/cyan-dominant palette exactly as specified · Geist Sans + Geist Mono for technical content · 8px spacing discipline · generous whitespace · real photography with consistent duotone treatment · restrained cut-line motif · orchestrated, brief motion.

**Don't:** black-and-gold luxury styling · purple/violet/neon gradients · glassmorphism · oversized rounded "bubble" cards · numbered-step markers where content isn't actually sequential · invented statistics or credentials · stock-photo B2B clichés · animation on every element · white text on raw cyan backgrounds.
