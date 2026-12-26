# PLAN.md — Build Plan

Tick boxes as you go. Each phase ends deployable. Build and check every UI task at 390px first.

## Phase 0 — Setup (Day 1)
- [x] Next.js app (TS strict, App Router, Tailwind v4, ESLint, `src/`, `@/*`)
- [x] Deps: `mongoose zod react-hook-form @hookform/resolvers gsap @gsap/react lucide-react clsx tailwind-merge next-auth bcryptjs resend`
- [x] Dev deps: `vitest tsx prettier prettier-plugin-tailwindcss`
- [x] Scripts: `typecheck`, `test`, `seed`, `products:build`
- [ ] MongoDB Atlas + `.env.local`; GitHub + Vercel previews
- [ ] Send the client the questions below and CONTENT.md §7

## Phase 1 — Brand, design system & layout (Days 2–4)
- [x] Tokens + fonts (Fraunces, Inter Tight) per DESIGN.md §3–5
- [x] Logo components from `brand/logo/` (Logo, LogoLight, Mark), favicon + PWA icons
- [x] UI primitives (DESIGN.md §6)
- [x] AnnouncementBar, Header (transparent → solid), MegaMenu, MobileNav, Footer, MobileActionBar
- [x] `/dev/ui` playground
- [x] Motion helpers: Reveal, ImageReveal

## Phase 2 — Product data (Days 5–8) ⭐
- [x] Models + Zod schemas (SPEC.md §3)
- [x] Series seed (10 series + 5 other categories) from CONTENT.md §3
- [x] Transcribe all product codes from `docs/reference/catalogue-pages/` into `src/data/products.json`
- [x] Match codes to crops; produce `needs-review.md` for uncertain items
- [x] Spaces seed + product → space tagging rules
- [x] `scripts/seed.ts` (idempotent), `lib/queries.ts`

## Phase 3 — Home page (Days 9–11)
- [x] Hero (image fades, product tag, stats)
- [x] Collections (5×2 / swipe row)
- [x] Diamond spotlight
- [x] Ergonomics
- [x] Spaces
- [x] Showroom banner, Trusted by + GeM badge
- [x] Lounge strip, Promise
- [x] Catalogue + quote form, contact cards
- [x] Motion; compare with references at all widths

## Phase 4 — Catalogue pages (Days 12–15)
- [x] `/collections`, `/collections/[series]` with back-type filters
- [x] `/products/[code]` with gallery, Add to quote, WhatsApp, related products
- [x] `/spaces`, `/spaces/[space]`
- [x] `/search`

## Phase 5 — Quote & enquiries (Days 16–17)
- [x] Quote store (localStorage) + header count + QuoteDrawer
- [x] `/quote` page + `POST /api/quotes` (Zod, honeypot, rate limit, email)
- [x] Contact form + catalogue download lead capture
- [x] Analytics events

## Phase 6 — Content pages (Days 18–19)
- [ ] `/about`, `/ergonomics`, `/projects`, `/gem`, `/catalogue`, `/contact`
- [ ] `/privacy-policy`, `/terms`, not-found, error

## Phase 7 — Admin (Days 20–22)
- [ ] Auth + guard + admin seed
- [ ] Quotes, messages, catalogue leads
- [ ] Products (edit, images, review queue), series, spaces, settings

## Phase 8 — SEO, QA, launch (Days 23–25)
- [ ] Metadata, JSON-LD, sitemap with all products, OG images
- [ ] Performance budget; Lighthouse mobile
- [ ] Accessibility pass
- [ ] Client sign-off on logo, copy, product data
- [ ] Domain, analytics, Search Console, Google Business Profile

## Questions for the client
1. Approve the new logo, or keep the current registered logo for now?
2. Approve the tagline "The Perfect Sitting System"?
3. Founding year (to replace "17+ years")?
4. Correct email (geetashu09@yahoo.in?), WhatsApp number, showroom hours, Google Maps link?
5. Original high-resolution product photos?
6. Specifications per series (materials, mechanism, base, arms, dimensions, warranty, colours)?
7. Show prices online, or enquiry only?
8. Certifications or test reports we can name?
9. Client logos / project photos we may show?
10. GeM listing link?
11. Domain and hosting access?
