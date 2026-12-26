# PROMPTS.md — Prompt Sequence for Claude Code

Run in order. Attach `docs/reference/home-desktop-full.jpg` (and `home-mobile.jpg`) for visual tasks. Check on your phone with `npm run dev -- -H 0.0.0.0`. Start a fresh session (`/clear`) for each phase.

To run a whole phase in one go, paste:
```
Read CLAUDE.md and docs/PROMPTS.md. Do every prompt in the "<Phase name>" section in order
without waiting for me. Skip prompts whose boxes are ticked in docs/PLAN.md. After each one:
run build, lint and typecheck, fix errors, tick docs/PLAN.md and git commit. Stop and summarise
when the section is done.
```

---

## Setup

### P0 — Scaffold
```
Read CLAUDE.md and docs/PLAN.md Phase 0. Scaffold Next.js (latest, App Router, TypeScript
strict, Tailwind v4, ESLint, src/, @/*) in this folder without overwriting CLAUDE.md,
README.md, .env.example, docs/, brand/ or public/. Install the deps and dev deps from PLAN.md.
Add scripts typecheck, test (vitest), seed (tsx scripts/seed.ts), products:build
(tsx scripts/build-products.ts). Create the folder structure from CLAUDE.md with minimal
placeholders so the build passes. Run build, lint, typecheck.
```

## Brand & design system

### P1 — Tokens & fonts
```
Read DESIGN.md §2–5 and open docs/reference/home-prototype.html for exact values. Set up
the Tailwind v4 @theme tokens, Fraunces (300, 400, italics) + Inter Tight (400–600) via
next/font, cn() helper, lang="en-IN", focus ring, skip link, paper background.
```

### P2 — Logo & primitives
```
Create components/brand/Logo.tsx (variants: dark, light, stacked, mark) that inline the SVGs
from brand/logo/. Set public/favicon.svg, generate PWA icons from the mark, and app/manifest.ts
(theme #22150C). Then build the UI primitives in DESIGN.md §6 (Button variants, Eyebrow,
SectionHead with italic-accent support, IconButton, Input, Select, Textarea, Checkbox) and a
/dev/ui page showing all of them.
```

### P3 — Layout shell
```
Build AnnouncementBar, Header (transparent with the light logo over dark heroes, switches to
paper + dark logo after 40px scroll; nav with Collections mega-menu of 10 series thumbnails
and Spaces dropdown; search, quote bag with count, Get a Quote), MobileNav (full-screen
drawer, focus trap, Esc), Footer (DESIGN.md §7 row 14) and MobileActionBar (Call, WhatsApp,
Get a quote; safe-area padding). Contact data from SiteSettings seed / CONTENT.md.
Check 360, 390, 768, 1440.
```

### P4 — Motion helpers
```
Create components/motion/gsap.ts, <Reveal> (fade-up, optional child stagger, once) and
<ImageReveal> (clip-path inset reveal, once). Reduced motion = final state; visible without JS.
```

## Product data ⭐

### P5 — Models & series
```
Read SPEC.md §3 and CONTENT.md §1–3. Create Mongoose models and Zod schemas. Seed
src/data/series.json with the 10 seating series (number, name, slug, positioning, a headline
from CONTENT.md §3, catalogPages, cardImage from the homepage design) and the 5 other
categories (center tables, school furniture, office almirahs, visitor chairs, office tables).
Seed spaces.json (6 spaces) and settings.json (contact details; email marked TODO_VERIFY).
Write an idempotent scripts/seed.ts and typed cached getters in lib/queries.ts.
```

### P6 — Transcribe the catalogue
```
Read SPEC.md §4. Go through docs/reference/catalogue-pages/p-004.jpg to p-113.jpg one page at a
time (open each image). For every product printed on the page, record: code (exactly as
printed), page, series (from the page header/tab), backType (from the code letter: H high,
M mid, L low, V visitor; stools, sofas, tables etc. by what you see), and its approximate
position (top-left, top-right, middle, bottom-left, bottom-right). Skip lifestyle pages
(p10, p45, p54, p83). Save as src/data/products.json. If a code is unreadable, add it with
code "UNREADABLE-pPPP-N" and needsReview: true. Work in batches of 10 pages, saving after each
batch, and report the count per series at the end.
```

### P7 — Match images to codes
```
Using public/images/products/crops.json and the raw crops in public/images/products/raw/
(each shows the printed code under the chair), match every product in src/data/products.json
to its crop file by page and position (open the crops to confirm the code). Set
images[0].src to /images/products/clean/<same file>. Mark needsReview: true when unsure, when
a crop contains two products or a detail inset, or when the clean image still shows a label.
Write docs/needs-review.md listing every uncertain item with its page. Then run npm run seed.
```

## Home page

### P8 — Hero & collections
```
Attach docs/reference/home-desktop-hero.jpg and home-mobile.jpg; use home-prototype.html for
markup. Build Hero (espresso-900, hero-cover-wide.jpg with left/top fades, H1 with italic
cognac word, CTAs, floating product tag linking to /products/ghd-1912, stats row; mobile:
image on top, tag over it, text below, 2×2 stats) and Collections (10 SeriesCards from the DB,
5×2 desktop, swipe row on mobile). Add the hero GSAP intro.
```

### P9 — Remaining home sections
```
Attach docs/reference/home-desktop-full.jpg. Build in components/sections, using lib/queries:
SeriesSpotlight (Diamond: lifestyle photo, 4 product rows, armrest detail callout), Ergonomics
(4 features around the Ergo chair), Spaces (6 cards), ShowroomBanner, TrustedBy (sectors +
GeM badge), LoungeStrip (6 lounge items from the DB), Promise (4 pillars from the mission),
CatalogueQuote (catalogue card + quote form shell), ContactInfo. Wrap in <Reveal>. Compare
with the references at 390 and 1440 and list differences.
```

### P10 — Home metadata
```
Assemble app/(site)/page.tsx. Add metadata, Organization + FurnitureStore JSON-LD (address,
phones, Instagram sameAs). Report first-load JS and check SPEC.md §8 budgets.
```

## Catalogue pages

### P11 — Series & product pages
```
Build /collections, /collections/[series] (hero, filter chips by backType, product grid 2/4
columns, CTA band) and /products/[code] (gallery, code as H1, series, back type,
"Specifications on request" unless specs exist, quantity + Add to quote, WhatsApp button
prefilled with the code, related products). generateStaticParams for all published products,
Product JSON-LD without offers, breadcrumbs. Hide products with needsReview in production.
```

### P12 — Spaces & search
```
Build /spaces, /spaces/[space] and /search (search by code, series, back type; instant results
as you type, works on mobile). Header search opens a full-screen search on mobile.
```

## Quote & enquiries

### P13 — Quote list & API
```
Read SPEC.md §5. Build the quote store (localStorage gt-quote), header bag count, QuoteDrawer
(bottom sheet on mobile), /quote page with steppers and the form, POST /api/quotes (Zod,
honeypot, rate limit, save, Resend email with an item table), success screen with a prefilled
WhatsApp button. Also POST /api/contact and the catalogue download with optional mobile
capture (POST /api/catalogue-lead). Fire analytics events.
```

## Content pages

### P14 — About, ergonomics, GeM, catalogue, contact, legal
```
Build /about (story, mission & vision from CONTENT.md), /ergonomics, /projects (sectors; client
logos later), /gem (how government buyers can order; GeM link from settings), /catalogue,
/contact (map embed lazy-loaded), /privacy-policy and /terms ("Pending client approval"),
not-found and error pages. Reuse home section patterns.
```

## Admin

### P15 — Admin
```
Read SPEC.md §6. Auth.js credentials + bcrypt, admin seed, middleware. Pages: quotes (filters,
items, notes, CSV, tel/WhatsApp links), messages, catalogue leads, products (edit, image
picker from /images/products/clean, needsReview queue, publish), series, spaces, settings.
Server actions with Zod; revalidate pages after edits. Mobile-friendly tables (cards on small screens).
```

## QA

### P16 — SEO & QA
```
Add sitemap.ts (all products), robots.ts, OG images per series (next/og), security headers.
Then QA against SPEC.md §8–11 and DESIGN.md §11–12 at 360/390/768/1024/1440: overflow, tap
targets, contrast, keyboard, reduced motion, Lighthouse mobile, broken links. List every
TODO(content), TODO_VERIFY and needsReview item as a checklist for the client. Remove /dev/ui.
```

---

## Mini-prompts
- **Match the design:** "Compare this section with docs/reference/home-desktop-full.jpg (and home-mobile.jpg). List differences, then fix them."
- **Premium check:** "Review this page like a senior designer at Herman Miller. Point out anything that looks cheap or cluttered (spacing, type sizes, too many colours, misaligned images) and fix it."
- **Mobile check:** "Review at 360 and 390px against DESIGN.md §11. Fix overflow, tap targets, font sizes, and anything under the MobileActionBar."
- **New photos arrived:** "High-res product photos are in public/images/products/originals/ named by code. Replace the images for those products, remove mix-blend-mode where the photos are transparent, and report what changed."
- **Specs arrived:** "Specs for the {Series} Series are in docs/specs-{series}.md. Add them to the products and show them on the product page."
