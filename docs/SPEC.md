# SPEC.md — Functional & Technical Specification

## 1. Goals
1. Present Gee Tashu as a premium seating brand and showcase all 300+ models clearly.
2. Generate enquiries: quote requests (multi-product), calls, WhatsApp chats, catalogue downloads, showroom visits.
3. Serve four audiences: offices/corporates, institutions & government (GeM), architects/interior designers & dealers, home-office buyers.
4. Rank for "office chair manufacturer Meerut", "ergonomic chair", "executive chair", "mesh chair", "visitor chair", "school furniture", plus every model code.
5. A simple admin to manage products and enquiries.

**Non-goals (v1):** online payment/checkout, live stock, dealer portal, 3D configurator.

## 2. Sitemap
| Route | Purpose | Data |
|---|---|---|
| `/` | Home (DESIGN.md §7) | DB + static |
| `/collections` | All series + other furniture | `Series` |
| `/collections/[series]` | Series page with filters (back type) | `Series`, `Product` |
| `/products/[code]` | Product page (slug = lowercase code, e.g. `/products/ghd-1912`) | `Product` |
| `/spaces`, `/spaces/[space]` | Shop by space | `Space`, `Product` |
| `/ergonomics` | Ergonomics story + Ergo/Task Ergo products | static + `Product` |
| `/about` | Story, mission & vision, quality | static |
| `/projects` | Sectors served (client logos/projects later) | static / `Project` |
| `/gem` | Government buyers | static + `SiteSettings.gemUrl` |
| `/catalogue` | Download (gated by optional mobile number) | `CatalogueLead` |
| `/quote` | Quote list + request form | client state + `QuoteRequest` |
| `/contact` | Showroom, phones, map, form | `SiteSettings` |
| `/search` | Search by code, series or name | `Product` (text index) |
| `/privacy-policy`, `/terms` | Legal | static |
| `/admin/*` | Dashboard | all |

## 3. Data models (Mongoose)
All with `timestamps`. Content models have `isPublished` and `order`.

**Series** `{ slug, name /* "Diamond" */, number /* 1–10 */, positioning /* "Signature executive" */, headline /* catalogue line */, intro, codeRange?: string /* "19xx" */, heroImage?, cardImage, catalogPages: [from, to], category: "seating"|"tables"|"school"|"storage"|"visitor" }`

**Product** `{ code /* "GHD-1912", unique, exact */, slug /* "ghd-1912" */, series: ObjectId<Series>, backType: "high"|"mid"|"low"|"visitor"|"stool"|"sofa"|"lounge"|"table"|"desk"|"storage"|"other", seats?: number /* sofas */, images: { src, alt, kind: "main"|"detail"|"lifestyle" }[], catalogPage: number, spaces: string[] /* space slugs */, shortDescription? /* from series copy until real */, specs?: { label, value }[] /* only when supplied */, colours?: string[], featured: boolean, needsReview: boolean /* true until code + image mapping confirmed */ }`
Text index on code, series name, backType.

**Space** `{ slug, name, line, image, recommendedSeries: ObjectId[] }` — executive-cabins, workstations, home-office, meeting-visitor, training-education, cafeteria-lounge.

**QuoteRequest** `{ number /* 1001, 1002 … */, name, phone /* Indian mobile */, email?, company?, city, requirementType: "office"|"institution"|"government-gem"|"architect-designer"|"dealer"|"home", timeline?: "immediate"|"1-3-months"|"later", items: { product: ObjectId, code, qty }[], message?, consent: true, status: "new"|"contacted"|"quoted"|"won"|"lost", notes?, source, utm? }`

**ContactMessage** `{ name, phone, email?, message, consent, status }`
**CatalogueLead** `{ phone?, name?, consent? /* required with a phone */, downloadedAt }` (download works even if they skip the field)
**SiteSettings** (single) `{ phones: string[], whatsapp, email, address, mapUrl?, hours?, instagram, gemUrl?, catalogueUrl, stats: { value, label }[] }`
**AdminUser** `{ email, passwordHash, name, role }`

## 4. Building the product database from the catalogue
The catalogue's text is not machine-readable (codes are inside the page images), so products are created in two steps:
1. **Transcribe**: go through `docs/reference/catalogue-pages/p-004.jpg … p-113.jpg` and record every product: `code`, `page`, position on the page, `backType`, series. Output `src/data/products.json`.
2. **Match images**: match each code to its crop in `public/images/products/raw/` (the raw crops show the printed code under each chair; `crops.json` has page + bbox), then use the same filename from `products/clean/` for the site. Set `needsReview: false` only when code and image are certain.
Crops that hold two products, inset detail photos, or labels that weren't removed are listed in a review report for a human.

## 5. Quote flow
1. "Add to quote" on any product card or product page → stored in localStorage (`gt-quote`) and shown in the header bag count + QuoteDrawer.
2. `/quote` shows items with quantity steppers; the form asks for name, mobile, company, city, requirement type, timeline, message, consent; honeypot field.
3. `POST /api/quotes`: Zod → honeypot → rate limit (5 / 10 min / IP) → save → email to the sales inbox (Resend) with the item table → success screen with a WhatsApp button prefilled: "Hi Gee Tashu, I just sent quote request #1234 for GHD-1912 ×10 …".
4. Product page "Ask on WhatsApp" opens `wa.me` with "Hi, I'm interested in {code} ({Series} Series). Please share price and details."
5. Never show prices unless the client supplies them.

## 6. Admin
Auth.js credentials; middleware guards `/admin/**`. Quote requests (filters by status/type/date, item list, notes, CSV export, tel/WhatsApp links); contact messages; catalogue leads; products (edit code, series, back type, images, publish, `needsReview` queue); series and spaces; site settings. Revalidate affected pages after edits.

## 7. SEO
- Titles: home "Gee Tashu Furniture — Ergonomic Office & Executive Chairs, Meerut"; product "{code} {Series} Series {back type} chair | Gee Tashu"; series "{Series} Series — {positioning} chairs | Gee Tashu".
- JSON-LD: `Organization` + `LocalBusiness`/`FurnitureStore` (address, phones, Instagram `sameAs`), `Product` per model (name = code + type, brand, image; **no** `offers`/price unless supplied), `BreadcrumbList`, `ItemList` on series pages.
- `sitemap.ts` with every product URL; `robots.ts` disallows `/admin`, `/api`, `/quote`.
- OG image per series (cut-out on stone + logo), generated with `next/og`.

## 8. Performance & mobile
- Budgets (mid-range Android, 4G): LCP < 2.5s, INP < 200ms, CLS < 0.05, first-load JS < 170 KB gz.
- Hero image ≤ 160 KB (AVIF/WebP), `priority`. All grids lazy-load with fixed aspect boxes.
- Mobile-first components; MobileActionBar on all public pages; 16px inputs; `inputmode="numeric"` + `autocomplete="tel"` on phone.
- PWA manifest (theme `#22150C`, icons from the mark).

## 9. Non-functional
- Security: Zod everywhere, rate limiting, honeypot, security headers, secrets server-side.
- Privacy: consent checkbox; privacy policy (what's collected, why, retention, deletion contact) approved by the client. Not legal advice.
- Analytics events: `quote_add`, `quote_submit`, `call_click`, `whatsapp_click`, `catalogue_download`, `directions_click`.
- Lighthouse mobile ≥ 90 performance, ≥ 95 accessibility / SEO / best practices.

## 10. Environment variables
```
MONGODB_URI=
AUTH_SECRET=
AUTH_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=
QUOTE_NOTIFY_EMAIL=
QUOTE_FROM_EMAIL=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
NEXT_PUBLIC_GA_ID=
ADMIN_SEED_EMAIL=
ADMIN_SEED_PASSWORD=
```

## 11. Definition of done
Matches the references at 360, 390, 768, 1024 and 1440 · keyboard accessible, AA contrast · build, lint, typecheck and test pass · no invented content · reduced motion respected · PLAN.md ticked.
