/**
 * Writes src/data/*.json to MongoDB. Safe to run again and again.
 *
 *   npm run seed              adds what is missing, keeps edits made in the admin
 *   npm run seed -- --force   also overwrites existing content with the files
 *
 * Nothing is ever deleted, and enquiries are never touched.
 */
import { existsSync } from "node:fs";
import mongoose from "mongoose";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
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

const force = process.argv.includes("--force");

function assertConsistent() {
  const series = new Set(seedSeries.map((s) => s.slug));
  const spaces = new Set(seedSpaces.map((s) => s.slug));
  const problems: string[] = [];

  for (const [label, keys] of [
    ["series slug", seedSeries.map((s) => s.slug)],
    ["space slug", seedSpaces.map((s) => s.slug)],
    ["product code", seedProducts.map((p) => p.code)],
    ["product slug", seedProducts.map((p) => p.slug)],
  ] as const) {
    const repeated = keys.filter((key, i) => keys.indexOf(key) !== i);
    if (repeated.length) problems.push(`Repeated ${label}: ${repeated}`);
  }
  for (const p of seedProducts) {
    if (!series.has(p.series)) problems.push(`${p.code}: series ${p.series}?`);
    for (const s of p.spaces)
      if (!spaces.has(s)) problems.push(`${p.code}: space ${s}?`);
  }
  for (const space of seedSpaces)
    for (const s of space.recommendedSeries)
      if (!series.has(s)) problems.push(`${space.slug}: series ${s}?`);

  const images = [
    ...seedSeries.flatMap((s) => [s.cardImage, s.heroImage ?? []].flat()),
    ...seedSpaces.map((s) => s.image),
    ...seedProducts.flatMap((p) => p.images.map((i) => i.src)),
  ];
  for (const src of new Set(images))
    if (!existsSync(`public${src}`)) problems.push(`Missing image: ${src}`);

  if (problems.length) throw new Error(problems.join("\n"));
}

/** Upsert by a unique key: insert only, unless --force. */
function upsert(key: Record<string, string>, data: object) {
  return {
    updateOne: {
      filter: key,
      update: force ? { $set: data } : { $setOnInsert: data },
      upsert: true,
    },
  };
}

async function seedDatabase() {
  await connectToDatabase();
  await Promise.all(
    [SeriesModel, ProductModel, SpaceModel, SiteSettingsModel].map((m) =>
      m.init(),
    ),
  );

  const report = (
    name: string,
    r: { upsertedCount: number; modifiedCount: number },
  ) =>
    console.log(
      `${name}: ${r.upsertedCount} added, ${r.modifiedCount} updated`,
    );

  report(
    "series",
    await SeriesModel.bulkWrite(
      seedSeries.map((s) => upsert({ slug: s.slug }, s)),
    ),
  );

  const docs = await SeriesModel.find({}, { slug: 1, name: 1 }).lean();
  const bySlug = new Map(docs.map((doc) => [doc.slug, doc]));
  const seriesDoc = (slug: string) => {
    const doc = bySlug.get(slug);
    if (!doc) throw new Error(`Series ${slug} is not in the database`);
    return doc;
  };

  report(
    "spaces",
    await SpaceModel.bulkWrite(
      seedSpaces.map((s) =>
        upsert(
          { slug: s.slug },
          {
            ...s,
            recommendedSeries: s.recommendedSeries.map((x) => seriesDoc(x)._id),
          },
        ),
      ),
    ),
  );

  if (seedProducts.length) {
    report(
      "products",
      await ProductModel.bulkWrite(
        seedProducts.map((p) => {
          const series = seriesDoc(p.series);
          return upsert(
            { slug: p.slug },
            { ...p, series: series._id, seriesName: series.name },
          );
        }),
      ),
    );
  }

  report(
    "settings",
    await SiteSettingsModel.bulkWrite([upsert({ key: "site" }, seedSettings)]),
  );
}

async function main() {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");

  assertConsistent();
  console.log(
    `seed files valid: ${seedSeries.length} series, ${seedSpaces.length} spaces, ${seedProducts.length} products`,
  );

  if (!isDatabaseConfigured()) {
    // TODO(env): add MONGODB_URI to .env.local and run this again.
    console.warn("MONGODB_URI is not set: nothing was written to a database.");
    return;
  }
  await seedDatabase();
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
