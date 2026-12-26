# DESIGN.md — Visual System

**Approved design:** `docs/reference/home-desktop-hero.jpg`, `home-desktop-full.jpg`, `home-mobile.jpg`.
**Exact values:** `docs/reference/home-prototype.html` is the working HTML/CSS of the design (desktop and mobile breakpoints). When this doc and the prototype disagree, the prototype wins.

Positioning: an Indian seating maker presented like a top international furniture brand. Reference mood: Herman Miller, Vitra, Steelcase, Humanscale. Warm, calm, confident; the chairs are the heroes.

## 1. Principles
1. **The chair is the hero.** Big product imagery, generous white space, very little decoration.
2. **Warm luxury.** Espresso, cognac and stone, taken from the catalogue cover's tan chair on dark brown.
3. **Editorial typography.** Light serif headlines with one italic cognac word; quiet sans for everything else.
4. **Every page leads to a quote.** "Add to quote", "Get a quote", call and WhatsApp are always close.
5. **Mobile is first-class.** Horizontal swipe rows, a sticky action bar, thumb-friendly controls.

## 2. Brand

### Logo (`brand/logo/`)
- **Mark:** a chair profile (backrest, seat, arm, column, base) drawn in a single cognac line inside an espresso circle, a refined take on the chair in the original logo.
- **Wordmark:** "GEE TASHU" in Fraunces 500, tracked +6%; "FURNITURE" in Inter Tight 500, tracked +62%, cognac.
- Files: `gee-tashu-logo.svg` (light backgrounds), `gee-tashu-logo-light.svg` (dark backgrounds), `gee-tashu-logo-stacked.svg` (square uses, social), `gee-tashu-mark.svg` / `-light.svg` (avatar, favicon, watermark), `favicon.svg`.
- Clear space = the height of the mark's circle ÷ 3 on all sides. Minimum sizes: horizontal 120px wide, mark 24px.
- Never recolour outside the palette, stretch, add effects, or put the dark logo on a dark photo.

### Tagline
"The Perfect Sitting System" (corrected from the catalogue's "A Perfect Sitting systems ..."). Used in small caps eyebrow style.

## 3. Colour tokens
```css
@theme {
  --color-esp-950: #1E140E;  /* darkest: footer, dark sections */
  --color-esp-900: #22150C;  /* hero background (matches the catalogue cover photo) */
  --color-esp-800: #2A1D15;  /* announcement bar, dark cards */
  --color-esp-700: #2E2119;  /* cards on dark */
  --color-cog-500: #B8794A;  /* cognac: primary buttons, italic accents, icons */
  --color-cog-700: #8F5A33;  /* cognac text on light (AA), eyebrows */
  --color-cog-300: #D9A57A;  /* cognac on dark (headline italics) */
  --color-cog-100: #E9D3BF;
  --color-ink:     #241A14;  /* body text */
  --color-muted:   #7A6B5F;
  --color-line:    #E0D5C7;
  --color-paper:   #FFFDF9;  /* page background */
  --color-sand:    #F6F1EA;  /* soft sections, form */
  --color-stone:   #EDE5DA;  /* product card background */
  --color-stone-2: #E4D9CB;  /* alternate product card */
  --color-on-dark: #F6F1EA;  /* text on espresso */
  --color-on-dark-muted: #B9A593;
}
```
Rules: one accent (cognac). No pure black, no pure white backgrounds (use paper). Product cards alternate stone / stone-2.

## 4. Typography
- **Display:** Fraunces 300 (and 300/400 italic), via `next/font/google` with `axes`/weights 300, 400. Letter-spacing −0.02 to −0.035em.
- **UI/body:** Inter Tight 400/500/600.

| Token | Mobile | Desktop | Use |
|---|---|---|---|
| `display` | 50px / 1.0 | 112px / .96 | Hero H1 ("Sit well. / Work *beautifully.*") |
| `h2` | 34px / 1.05 | 60px / 1.04 | Section titles, one italic cognac word |
| `h3-serif` | 22–25px | 25–27px | Card titles (series, spaces) |
| `stat` | 34px | 44px | Fraunces 300 numbers |
| `eyebrow` | 12px, +0.22em, uppercase, 600, with a 28px rule before | same | Section labels |
| `body` | 16px / 1.6 | 16–18px | Text |
| `small` | 13–14px | 13.5px | Card meta, codes |
Inputs are 16px on mobile.

## 5. Layout, shape, depth
- Container: `min(1320px, 100% - 48px)`; mobile `100% - 40px`.
- Section padding: `clamp(72px, 9vw, 128px)` vertical.
- Radii: pills 999px (all buttons) · inputs 14px · product cards 22px · large panels 28px · photo panels 28px.
- Shadows: almost none. Depth comes from colour blocks. Only the floating catalogue mock-up uses a shadow.
- Buttons: 52px tall (48px mobile), pill, 15px 500. Variants: `cognac` (filled), `espresso` (filled dark), `ghost-light` (outline on dark), `outline` (on light), text link with underline + arrow.

## 6. Components
| Component | Spec |
|---|---|
| AnnouncementBar | espresso-800, 13px, centred: "Now available on **GeM — Government e-Marketplace** · Bulk & institutional orders welcome" |
| Header | transparent over the dark hero (light logo, light links); becomes paper with dark logo + hairline after scrolling 40px. Nav: Collections ▾ (mega-menu with 10 series thumbnails), Spaces ▾, Ergonomics, About, Catalogue, Contact. Right: search, quote bag with count, "Get a Quote" cognac pill. Mobile: logo, quote bag, menu |
| MegaMenu | 5×2 grid of series: small stone tile with product cut-out + name + positioning |
| SeriesCard | stone tile, index number (01–10), product cut-out (multiply), Fraunces name, positioning line, round arrow button bottom-right; image lifts 4px + scales 1.05 on hover |
| ProductCard | stone tile, cut-out, code in Fraunces 18px (`GHD-1912`), back type in muted, "Add to quote" (+) icon button; on hover show second image if any |
| SpotlightProduct (pc) | sand row card: 86×96 stone thumbnail + code + type |
| DetailCallout | round 84px detail crop + bold title + muted line, between hairlines |
| ErgoFeature | number in italic cognac, Fraunces title, one-line muted text, hairline above |
| SpaceCard | stone/stone-2 tile, title + line + "Explore →", product cut-out right |
| SectorCell | bordered grid cell with lucide icon (cognac) + Fraunces label |
| GemBadge | bordered pill card: dark square "GeM" + "Available on GeM / Government e-Marketplace". Don't use the official GeM logo without permission |
| LoungeCard | on espresso: dark card with sand image well, name + type |
| QuoteDrawer | right drawer (bottom sheet on mobile) listing added products with quantity steppers and "Request quote" |
| MobileActionBar | fixed bottom, blurred paper: Call · WhatsApp · **Get a quote** (espresso), safe-area padding |

## 7. Homepage sections (see reference images)
| # | Section | Desktop | Mobile |
|---|---|---|---|
| 1 | Announcement bar | one line | wraps to 2 lines |
| 2 | Header | transparent on hero | logo · bag · menu |
| 3 | **Hero** | espresso-900; text left: eyebrow "A perfect sitting system", H1 "Sit well. / Work *beautifully.*", sub, Explore collections + Download catalogue, stats row (300+ models · 10 series · 17+ years · GeM). Right: `hero-cover-wide.jpg` full height with left + top fades; floating product tag "Diamond Series · GHD-1912 / Executive high-back" | chair image on top (440px, header over it), tag over the image, then text, full-width buttons, stats as 2×2 on espresso-800 |
| 4 | **Collections** | "Ten collections. / One standard of *comfort.*" + 10 SeriesCards (5×2) | horizontal snap row (72% cards) |
| 5 | **Diamond spotlight** | lifestyle photo (red chair) left with caption card; right: eyebrow, H2 "Begin the journey of *success* right now.", lead, 4 product rows (GHD-1903, GHD-1907, GMD-1908, GMD-1910), armrest DetailCallout, CTA | stacked |
| 6 | **Ergonomics** | sand; centred head "Engineered around the *human* body."; chair (Ergo, p076) centred on a soft white glow, 2 features each side | chair first, features stacked |
| 7 | **Spaces** | "Seating for every *space.*" 3×2 SpaceCards: Executive cabins, Workstations, Home office, Meeting & visitor, Training & education, Cafeteria & lounge | 1 column |
| 8 | **Showroom banner** | full-bleed quilted-office photo, left dark fade, "Designed for the best comfort at work." + Book a showroom visit | text at bottom over a bottom fade |
| 9 | **Trusted by** | left: H2 "The first choice of those who *furnish* India." + lead + GemBadge; right: 4×2 SectorCells | stacked, 2-column grid |
| 10 | **Lounge strip** | espresso; "Rest and *revive.*" + 6 LoungeCards | horizontal snap row |
| 11 | **Promise** | "Made to keep you *fresh*, every time." + 4 pillars (ergonomics, eco-friendly materials, tested quality, innovation) | stacked |
| 12 | **Catalogue + Quote** | espresso catalogue card (cover mock-up tilted) + sand quote form | stacked, mock-up hidden |
| 13 | **Contact info** | 3 bordered cards: Visit, Call, Instagram | stacked |
| 14 | **Footer** | espresso-950; light logo + line "The perfect sitting system, for every space."; Collections, Spaces, Company, Contact | 2 columns, extra bottom padding for the action bar |

## 8. Inner page templates
- **Collections index:** intro + 10 large SeriesCards + "Also from Gee Tashu" (tables, school furniture, almirahs, visitor chairs).
- **Series page:** dark or stone hero with series name in huge Fraunces, positioning line, a catalogue headline as subtitle, lifestyle image if available; filter chips (High-back, Mid-back, Low-back, Visitor); product grid (2 col mobile, 4 col desktop); CTA band.
- **Product page:** gallery left (large cut-out on stone, thumbnails), right: series eyebrow, code as H1 (Fraunces), back type, short description (from series copy), "Specifications on request" box until data exists, quantity + **Add to quote**, WhatsApp "Ask about this chair" (prefilled with the code), Download catalogue. Below: "More from the [Series]" row and "Also consider" (same back type, other series).
- **Spaces page:** hero line + recommended series + product grid filtered by space tags.
- **Quote page:** list with quantities, then form (name, mobile, company, city, requirement type, delivery timeline, message, consent).
- **GeM page:** for government buyers: "Available on GeM", how to order, link to the GeM listing (when provided), contact for tenders and bulk orders.
- **About, Ergonomics, Contact, Catalogue:** reuse the section patterns above.

## 9. Motion (GSAP, subtle)
| Where | What |
|---|---|
| Hero | H1 lines rise (y 40 → 0, 1s, `power3.out`, stagger .1); chair image fades in and scales 1.06 → 1 over 1.6s; tag fades in after 0.8s |
| Section heads | `<Reveal>` fade-up, once |
| Product/series cards | stagger fade-up .06s; hover handled by CSS |
| Photo panels | `<ImageReveal>`: clip-path inset reveal on scroll (once) |
| Header | colour swap after 40px |
Never: parallax on text, pinning, scroll-jacking, continuous loops. All off under reduced motion.

## 10. Imagery
- Product cut-outs from `public/images/products/clean/` on stone with `mix-blend-mode: multiply`. Center them; keep consistent visual height inside a card (max-height 230px desktop).
- Lifestyle photos only from `public/images/lifestyle/` (from the catalogue), until the client provides more.
- Alt text: "{Series} Series {code} {back type} chair".
- When the client sends originals, replace with transparent WebP/AVIF and remove the blend mode.

## 11. Mobile checklist
No horizontal overflow at 360px · tap targets ≥ 48px · inputs 16px · swipe rows use CSS scroll-snap with a visible peek · sticky MobileActionBar never covers content (page bottom padding) · images use `sizes` · hover effects only inside `@media (hover:hover)` · test on a real Android phone and an iPhone.

## 12. Accessibility
AA contrast (use `cog-700` for small cognac text on light; `cog-300` on dark) · visible focus ring `ring-2 ring-cog-500 ring-offset-2` · skip link · labelled form fields · mega-menu and drawer keyboard-accessible with Esc to close · `lang="en-IN"`.
