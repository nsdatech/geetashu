# Gee Tashu Furniture — Website

Premium, mobile-first website for Gee Tashu Furniture (Meerut): 300+ ergonomic seating models across 10 series, built with Next.js + MongoDB + subtle GSAP.

## Local setup (after P0)
```bash
cp .env.example .env.local   # fill in MONGODB_URI etc.
npm install
npm run seed
npm run dev
```

Add the catalogue PDF (compressed to under ~10 MB) as `public/catalogue/gee-tashu-catalogue.pdf`.
