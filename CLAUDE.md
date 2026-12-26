# CLAUDE.md — Gee Tashu Furniture Website

Read this first in every session, then the doc for your task:

| Doc | Read when |
|---|---|
| `docs/SPEC.md` | Building any feature, page, API or model |
| `docs/DESIGN.md` | Writing any UI, styles or animation |
| `docs/CONTENT.md` | Writing copy or seed data. **The only source of facts.** |
| `docs/PLAN.md` | Deciding what to build next; tick boxes when done |
| `docs/PROMPTS.md` | Human-facing prompt sequence |
| `docs/reference/` | `home-desktop-hero.jpg`, `home-desktop-full.jpg`, `home-mobile.jpg` (approved design), `home-prototype.html` (exact HTML/CSS), `logo-board.jpg`, `catalogue-pages/` (all 114 catalogue pages) |
| `brand/logo/` | Logo SVGs (outlined, no font needed) |
| `public/images/` | Product crops (raw with code labels, clean without), lifestyle photos |

## Project in one paragraph
A premium website for **Gee Tashu Furniture**, a Meerut-based maker of ergonomic office and institutional seating: 300+ models across 10 seating series (Diamond, Platinum, Gold, Silver, Ergo, Task Ergo, Divinity, Training, Bistro, Lounge) plus tables, school furniture, almirahs and visitor chairs, available on GeM. The look is a high-end furniture brand (in the spirit of Herman Miller, Vitra, Steelcase): warm espresso and cognac, an elegant serif, product photography on warm stone. It must be **excellent on mobile**. The business goal is **quote requests, calls and WhatsApp enquiries** from offices, institutions, architects, dealers and government buyers. There is no online payment in v1.

## Stack (don't swap without asking)
Next.js (App Router, latest stable) + TypeScript strict · Tailwind CSS v4 (`@theme` tokens) · MongoDB Atlas + Mongoose · GSAP + `@gsap/react` + ScrollTrigger (subtle) · Zod · React Hook Form · Auth.js (admin only) · Resend · lucide-react · Vitest · Vercel

## Folder structure
```
src/
  app/
    (site)/
      page.tsx                        # home
      collections/                    # all series
      collections/[series]/           # series page with product grid
      products/[code]/                # product page, URL is the model code in lowercase (ghd-1912)
      spaces/  spaces/[space]/        # shop by space
      ergonomics/  about/  catalogue/  projects/  contact/
      quote/                          # quote list (enquiry cart) + request form
      gem/                            # government buyers page
      privacy-policy/  terms/
    admin/                            # products, enquiries, content
    api/  quotes/  contact/  catalogue-lead/  auth/[...nextauth]/
    dev/                              # /dev/ui playground (blocked in production)
    layout.tsx globals.css sitemap.ts robots.ts manifest.ts
  components/
    ui/        # Button, Input, Select, Eyebrow, SectionHead, IconButton, Badge
    layout/    # AnnouncementBar, Header (transparent on dark hero), MobileNav, Footer, MobileActionBar
    sections/  # Hero, Collections, SeriesSpotlight, Ergonomics, Spaces, ShowroomBanner,
               # TrustedBy, LoungeStrip, Promise, CatalogueQuote, ContactInfo
    product/   # ProductCard, ProductGallery, AddToQuote, QuoteDrawer, SeriesCard
    motion/    # gsap.ts, Reveal, ImageReveal
  lib/  models/  data/
scripts/  seed.ts  build-products.ts
brand/logo/
docs/
```

## Commands
```bash
npm run dev          # add -- -H 0.0.0.0 to test on your phone
npm run build        # must pass before a task is done
npm run lint
npm run typecheck
npm run test
npm run seed
```

## Rules
1. **Mobile-first.** Base styles for 375px, `md:`/`lg:` for larger. Check 360, 390, 768, 1024 and 1440. Tap targets ≥ 48px, inputs 16px, no horizontal overflow except intended carousels. The MobileActionBar (Call · WhatsApp · Get a quote) shows on every public page below `md`.
2. **Facts come only from `docs/CONTENT.md`, the catalogue pages or the database.** Never invent specs, dimensions, materials, prices, warranties, certifications, client names or reviews. Missing data → hide the field, or show "Specifications on request".
3. **Model codes are copied exactly as printed** (e.g. `GHD-1912`). The product URL slug is the lowercase code.
4. **Product images:** use `public/images/products/clean/`. Display product cut-outs on warm stone backgrounds with `mix-blend-mode: multiply` (removes the white), or properly background-removed PNG/WebP if available. Never stretch; always `object-fit: contain`.
5. **Premium, not busy.** Lots of space, few colours, serif headlines, no gradients except the hero fades, no stock photos of people, no emoji.
6. Server Components by default; `"use client"` only for interactivity, the quote list and GSAP.
7. GSAP only in `components/motion/` or client components with `useGSAP({ scope })`. Honour `prefers-reduced-motion`. Set hidden states from JS.
8. No hardcoded colours, radii or shadows. Use the tokens from DESIGN.md.
9. Phones are `tel:` links; WhatsApp is `https://wa.me/91XXXXXXXXXX?text=...` (number from SiteSettings).
10. Validate every API input with Zod, rate-limit public POSTs, add a honeypot, never leak DB errors.
11. Personal data only with a consent checkbox linking to `/privacy-policy`; never log it in production.
12. Accessibility: landmarks, labels, focus rings, AA contrast (cognac text on light must use `cog-700`), alt text with the model code.
13. `next/image` for images, `next/font` for fonts. Logo from `brand/logo/` as inline SVG or `next/image`.
14. Small commits, conventional messages.
15. **Done means:** build, lint, typecheck and test pass; checked at mobile widths; PLAN.md box ticked; summary lists changes and any TODO(content).

## Services not connected yet (MongoDB, Resend, Upstash, analytics, etc.)
The owner will add all API keys and connection strings later. Until then:
- **A missing environment variable is NOT a blocker.** Never write `BLOCKED:` or stop for one, even if the prompt lists it as a reason to stop. Build the full integration, skip only the step that needs the live service (e.g. running `npm run seed`), add `TODO(env)` and continue.
- Build, lint, typecheck and tests must pass with no `.env.local`. Read env vars lazily, never throw at import time.
- With no `MONGODB_URI`, `lib/queries.ts` reads the catalogue from `src/data/*.json`, so every public page works. With it set, use MongoDB.
- With no database, form APIs return a clear 503 and the UI offers Call / WhatsApp instead. Never show a false success or drop an enquiry silently. Missing Resend must not fail a saved enquiry; missing Upstash falls back to an in-memory rate limit.
- Admin stays locked when auth or the database isn't configured. Never add default credentials or commit made-up secrets.
- In PLAN.md, tick code that is finished, but leave boxes for live setup (Atlas, Vercel) unticked. List untested live integrations in the phase summary.
