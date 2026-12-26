import { cacheLife, cacheTag } from "next/cache";
import type { z } from "zod";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import {
  productSchema,
  seriesSchema,
  settingsSchema,
  spaceSchema,
  type Product,
  type Series,
  type SiteSettings,
  type Space,
} from "@/lib/schemas";
import {
  seedProducts,
  seedSeries,
  seedSettings,
  seedSpaces,
} from "@/lib/seed-data";
import {
  ProductModel,
  SeriesModel,
  SiteSettingsModel,
  SpaceModel,
} from "@/models";

/**
 * Everything the public pages read. With MONGODB_URI set the data comes from
 * MongoDB, without it from src/data/*.json. Only published content is returned.
 * After an admin edit, call updateTag() with the matching tag below.
 */
export const tags = {
  series: "series",
  products: "products",
  spaces: "spaces",
  settings: "settings",
} as const;

/** Drops nulls and Mongo-only fields so documents match the Zod types. */
function clean<S extends z.ZodType>(schema: S, doc: object): z.infer<S> {
  return schema.parse(
    Object.fromEntries(Object.entries(doc).filter(([, v]) => v !== null)),
  );
}

const published = { isPublished: true };

/** All series and other categories, in catalogue order. */
export async function getAllSeries(): Promise<Series[]> {
  "use cache";
  cacheTag(tags.series);
  cacheLife("hours");

  if (!isDatabaseConfigured()) return seedSeries.filter((s) => s.isPublished);
  await connectToDatabase();
  const docs = await SeriesModel.find(published).sort({ order: 1 }).lean();
  return docs.map((doc) => clean(seriesSchema, doc));
}

/** Every published product, including those a person still has to check. */
async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(tags.products, tags.series);
  cacheLife("hours");

  if (!isDatabaseConfigured()) return seedProducts.filter((p) => p.isPublished);
  await connectToDatabase();
  const [docs, slugs] = await Promise.all([
    ProductModel.find(published).sort({ order: 1 }).lean(),
    seriesSlugs(),
  ]);
  return docs.flatMap((doc) => {
    const series = slugs.get(String(doc.series));
    return series ? [clean(productSchema, { ...doc, series })] : [];
  });
}

export async function getSpaces(): Promise<Space[]> {
  "use cache";
  cacheTag(tags.spaces, tags.series);
  cacheLife("hours");

  if (!isDatabaseConfigured()) return seedSpaces.filter((s) => s.isPublished);
  await connectToDatabase();
  const [docs, slugs] = await Promise.all([
    SpaceModel.find(published).sort({ order: 1 }).lean(),
    seriesSlugs(),
  ]);
  return docs.map((doc) =>
    clean(spaceSchema, {
      ...doc,
      recommendedSeries: doc.recommendedSeries.flatMap(
        (id) => slugs.get(String(id)) ?? [],
      ),
    }),
  );
}

export async function getSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag(tags.settings);
  cacheLife("hours");

  if (!isDatabaseConfigured()) return seedSettings;
  await connectToDatabase();
  const doc = await SiteSettingsModel.findOne({ key: "site" }).lean();
  // Not seeded yet: the file holds the same confirmed contact details.
  return doc ? settingsSchema.parse(doc) : seedSettings;
}

async function seriesSlugs() {
  const docs = await SeriesModel.find(published, { slug: 1 }).lean();
  return new Map(docs.map((doc) => [String(doc._id), doc.slug]));
}

/* ---------- Lookups built on the cached lists ---------- */

/**
 * Products the site may show. Those with an unconfirmed code or photo
 * (needsReview) are visible while developing and hidden in production.
 */
export async function getProducts() {
  const products = await getAllProducts();
  return process.env.NODE_ENV === "production"
    ? products.filter((p) => !p.needsReview)
    : products;
}

/** How many models of a series the filter above holds back. */
export async function getHiddenCount(series: string) {
  const [all, visible] = await Promise.all([getAllProducts(), getProducts()]);
  const count = (list: Product[]) =>
    list.filter((p) => p.series === series).length;
  return count(all) - count(visible);
}

/** The ten numbered seating series. */
export async function getSeatingSeries() {
  return (await getAllSeries()).filter((s) => s.category === "seating");
}

/** Tables, school furniture, almirahs and visitor chairs. */
export async function getOtherCategories() {
  return (await getAllSeries()).filter((s) => s.category !== "seating");
}

export async function getSeriesBySlug(slug: string) {
  return (await getAllSeries()).find((s) => s.slug === slug) ?? null;
}

export async function getProductBySlug(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug) ?? null;
}

export async function getProductsBySeries(series: string) {
  return (await getProducts()).filter((p) => p.series === series);
}

export async function getSpaceBySlug(slug: string) {
  return (await getSpaces()).find((s) => s.slug === slug) ?? null;
}

export async function getProductsBySpace(space: string) {
  return (await getProducts()).filter((p) => p.spaces.includes(space));
}
