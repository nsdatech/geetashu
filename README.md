# Gee Tashu Furniture — Website

Premium, mobile-first website for Gee Tashu Furniture (Meerut): 300+ ergonomic seating models across 10 series, built with Next.js + MongoDB + subtle GSAP.

## Start here
1. `CLAUDE.md`: rules, stack, structure
2. `docs/PLAN.md`: phases, checklist, questions for the client
3. `docs/PROMPTS.md`: prompts for Claude Code, in order
4. `docs/DESIGN.md`: brand, logo, colours, type, components, sections
5. `docs/SPEC.md`: routes, data models, quote flow, SEO
6. `docs/CONTENT.md`: real data from the catalogue + what still needs confirming
7. `docs/reference/`: approved design (desktop + mobile), prototype HTML, logo board, all 114 catalogue pages
8. `brand/logo/`: logo SVGs
9. `public/images/`: product crops (raw with code labels / clean) and lifestyle photos

## Local setup (after P0)
```bash
cp .env.example .env.local   # fill in MONGODB_URI etc.
npm install
npm run seed
npm run dev
```

Add the catalogue PDF (compressed to under ~10 MB) as `public/catalogue/gee-tashu-catalogue.pdf`.
