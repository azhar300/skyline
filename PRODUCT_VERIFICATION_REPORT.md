# Product Verification Report

**Source:** `SKYLINE_GLOBAL_INDUSTRIES_CATALOG.pdf` (client-supplied, 12 pages)
**Companion to:** `src/data/products.ts`
**Status:** Data extraction complete. Several items below need client input before this is production-ready — nothing has been silently guessed or corrected.

---

## 1. Product Inventory

| Category | Product Count | Product Codes |
|---|---|---|
| Cycling Gloves | 8 | `SLGI-CG-01` – `SLGI-CG-08` |
| MotorBike / Riding Gloves | 15 | `SLGI-MG-01` – `SLGI-MG-15` |
| Fitness / Gym Gloves | 8 | `SLGI-FG-01` – `SLGI-FG-08` |
| Rugby / American Football Gloves | 8 | `SLGI-RAG-01` – `SLGI-RAG-08` |
| Golf Gloves | 8 | `SLGI-GG-01` – `SLGI-GG-08` |
| Tactical / Working Gloves | 8 slots, 7 unique codes | `SLGI-TG-01, 02, 03, 05, 05, 06, 07, 08` (no `04`) |
| **Total** | **55 records / 54 unique product codes** | |

Every category above has a dedicated collection page in the catalogue with visible product photography and code labels. All 55 product image positions across all 6 pages are represented in `products.ts` — none were skipped.

---

## 2. Flagged Issues (not silently fixed)

### 2.1 Tactical / Working Gloves — duplicate code, missing code
The Tactical collection page shows 8 glove photos with 8 code labels, but the labels themselves are **not sequential**:

- Row 1: `SLGI-TG-01`, `SLGI-TG-02`, `SLGI-TG-03`, **`SLGI-TG-05`**
- Row 2: **`SLGI-TG-05`** (again), `SLGI-TG-06`, `SLGI-TG-07`, `SLGI-TG-08`

`SLGI-TG-04` does not appear anywhere in the catalogue, and `SLGI-TG-05` is printed on two visibly different gloves (a tan/khaki glove with black palm reinforcement, and a plain black glove). This is preserved exactly as printed — `products.ts` contains two records (`id: "tactical-05"` and `id: "tactical-05-dup2"`) both carrying `productCode: "SLGI-TG-05"`, rather than renumbering one of them to `04`. **This needs a client decision:** which glove is actually `04`/`05`, or whether the catalogue itself has a labeling error to correct at the source.

**Consequence to flag separately:** both duplicate records currently point to the same placeholder image path (`/products/tactical/SLGI-TG-05.webp`), which can't be right once real images exist — two different physical gloves cannot share one filename. This will need a disambiguating filename (e.g. `SLGI-TG-05-A.webp` / `-B.webp`) once the client resolves which code is correct.

### 2.2 "Football Gloves" vs "Rugby / American Football Gloves" — naming mismatch
The **Products Categories** overview page (catalogue page 4) has a tile labeled **"Football Gloves"** ("High-performance grip for peak game performance"). The actual collection page for that same product group is headed **"RUGBY AMERICAN GLOVES"** and every product code uses the prefix **`SLGI-RAG-`**. `products.ts` uses `"Rugby / American Football Gloves"` as the category label (matching the collection header and code prefix, which are the more specific source), but this doesn't exactly match the overview tile's wording. Flagging rather than picking one silently — worth confirming which name the client wants used site-wide.

### 2.3 Two categories named on the overview page with zero products behind them
The Products Categories page lists **8** category tiles: Golf, Cycling, MotorBike, Tactical, Football, **Safety**, Fitness, **Leather**. Only 6 of those have an actual collection page with photos and codes in the catalogue. **Safety Gloves** and **Leather Gloves** are named and given taglines ("Reliable hand protection for demanding work environments" / "Premium leather craftsmanship with lasting durability") but **no product photos, codes, or SKUs exist anywhere in the PDF for either.** No products were invented to fill these categories — they simply aren't in `products.ts`. If these are real product lines, the client needs to supply a catalogue page (or equivalent) for them.

### 2.4 Cycling Gloves wasn't in the brief's "known categories" list
The task brief's known-groups list (MotorBike, Fitness, Rugby/American Football, Golf, Tactical) didn't mention Cycling Gloves — but the catalogue has a full 8-product Cycling collection page with its own code prefix (`SLGI-CG-`). Included per the instruction to add categories that actually appear in the source. Flagging since it wasn't anticipated.

### 2.5 Duplicated tagline text (source artifact, not corrected)
On the Products Categories page, **Cycling Gloves** and **Tactical Gloves** both carry the identical tagline "Lightweight comfort with superior grip and control." — almost certainly a copy/paste leftover in the source template rather than an intentional statement that these two categories are equivalent. Noted, not altered.

---

## 3. Product Names — no source data

**No individual product names, model names, or per-SKU descriptions exist anywhere in the catalogue.** Every product is identified only by its code label next to its photo. Since `name` is a required field, each product's `name` was mechanically derived as `{Category Singular} {Number}` — e.g. `"Golf Glove 03"` for `SLGI-GG-03`. **These are not real product names** and shouldn't be treated as marketing copy; they exist only so the schema's required field isn't blank. If the client has actual model names for any SKUs, they should replace these directly.

## 4. Descriptions — written at category level, not per-SKU

Because the catalogue provides no per-product distinguishing facts (no materials, sizes, colors, applications, or MOQ per SKU — only a short tagline per *category* on the overview page), `shortDescription` is the same ~50-word text reused for every product within a category, built from that category's catalogue tagline plus the general OEM/manufacturing facts stated on the About and OEM & Private Label pages (Sialkot, Pakistan manufacturing; OEM and private-label availability; standard quality-control process). No technical claims (certifications, specific leather/material, protection level, abrasion rating, waterproofing, capacity, or performance figures) were added, since none are stated in the source. `description`, `features`, `materials`, `sizes`, `colors`, `applications`, `moq`, and `featured` are left **undefined** for all 55 products — there is nothing in the catalogue to populate them with, and none of it should be guessed.

---

## 5. Images

### 5.1 Delivered — MotorBike / Riding Gloves (15 of 15)
All 15 motorbike product photos were successfully located, extracted directly from the PDF, and **individually verified** against the catalogue layout (matched by on-page position, then visually cross-checked one by one against the original grid). These are real, correctly-matched, high-resolution (1254×1254 source) images — not placeholders. Delivered as WebP, named exactly per the requested convention:

```
public/products/motorbike/SLGI-MG-01.webp  …  SLGI-MG-15.webp
```

### 5.2 Not extracted — Cycling, Fitness, Rugby/American Football, Golf, Tactical (40 of 40)
For these five collection pages, the product-code labels are baked into small raster badge graphics rather than selectable text, which removes the position-matching method that worked for MotorBike. I attempted an alternative (matching by embedded-image extraction order) and it produced **wrong results** — a test run returned motorbike, golf, and fitness gloves mislabeled as cycling products. Rather than guess and risk shipping mismatched product photos, I stopped and did not populate these.

`products.ts` still contains the **correct reference path** for every one of these 40 products, following the requested convention exactly (e.g. `/products/golf/SLGI-GG-03.webp`), so the site can be wired up immediately — the files themselves just don't exist yet at those paths.

**What's needed to close this out — one of:**
1. The client supplies individual product photos per SKU directly (cleanest option), or
2. A manual pass matching each of the ~40 catalogue photos to its code by eye and cropping/exporting them (I can do this on request — it's just a slower, human-verified version of what worked for MotorBike, rather than the automated version that failed).

### 5.3 Folder structure
```
public/products/
├── motorbike/   ← 15 real files delivered
├── cycling/     ← empty, pending §5.2
├── fitness/     ← empty, pending §5.2
├── rugby/       ← empty, pending §5.2
├── golf/        ← empty, pending §5.2
└── tactical/    ← empty, pending §5.2 (+ §2.1 filename collision to resolve first)
```

---

## 6. Confirmed clean

- No products appear in the catalogue photography that are missing from `products.ts` — all 55 image/label positions across all 6 collection pages are accounted for.
- No categories or codes outside the ones listed above showed any duplication or gap.
- No certifications, materials, or technical specifications were stated anywhere in the catalogue at the product level, so none were added.

---

## 7. Summary of what needs a client decision

1. Resolve the `SLGI-TG-04`/duplicate-`05` labeling (§2.1).
2. Confirm "Football Gloves" vs "Rugby / American Football Gloves" as the category name to use (§2.2).
3. Confirm whether Safety Gloves and Leather Gloves are real product lines needing their own catalogue pages (§2.3).
4. Decide how to source the remaining 40 product images (§5.2).
5. Supply real product names and per-SKU specs if/when available, to replace the code-derived placeholders (§3, §4).
