/**
 * Builds src/data/products.json and docs/needs-review.md from
 * scripts/catalogue.txt and scripts/review-notes.ts.
 * Run `npm run products:build` after changing the transcription.
 */
import { readFile, writeFile } from "node:fs/promises";
import { z } from "zod";
import { productSchema, type Product } from "@/lib/schemas";
import seriesJson from "@/data/series.json";
import { spacesFor } from "@/lib/space-rules";
import { backTypeOf, parseCatalogue, positionOf } from "./catalogue";
import {
  altFor,
  codeQueries,
  cropProblems,
  skippedDetails,
} from "./review-notes";

type Crop = { file: string; page: number; bbox: number[] };

/** Shown on the home page (DESIGN.md §7). */
const featured = new Set(
  "GHD-1903 GHD-1907 GMD-1908 GMD-1910 GHD-1912 GL-9006 GL-9007 GL-9034 GL-9035 GL-9036 GL-9037".split(
    " ",
  ),
);

const clean = (file: string) => `/images/products/clean/${file}`;

function reviewDoc(products: Product[]) {
  const flagged = products.filter((p) => p.needsReview);
  const rows = flagged.map(
    (p) =>
      `| ${p.catalogPage} | ${p.code} | ${p.position ?? ""} | ${p.images[0]?.src.split("/").pop() ?? "none"} | ${p.reviewNote} |`,
  );
  const queries = products
    .filter((p) => codeQueries[p.code])
    .map((p) => `| ${p.catalogPage} | ${p.code} | ${codeQueries[p.code]} |`);

  return `# Products to review

Written by \`npm run products:build\`; do not edit by hand. Change
\`scripts/catalogue.txt\` or \`scripts/review-notes.ts\` and run it again.

Every code was compared with its catalogue page. ${products.length - flagged.length} of ${products.length} products
have a certain code and a clean image. The ${flagged.length} below have \`needsReview: true\`.
Most only need a new crop or photo without the printed text.

| Page | Code | Position | Crop | What to fix |
|---|---|---|---|---|
${rows.join("\n")}

## Codes to confirm with the client

Copied exactly as printed, but they may be misprints.

| Page | Code | Question |
|---|---|---|
${queries.join("\n")}
`;
}

async function main() {
  const entries = parseCatalogue(
    await readFile("scripts/catalogue.txt", "utf8"),
  );
  const crops: Crop[] = JSON.parse(
    await readFile("public/images/products/crops.json", "utf8"),
  );
  const boxes = new Map(crops.map((c) => [c.file, c.bbox]));

  const seating = new Map(
    seriesJson
      .filter((s) => s.category === "seating")
      .map((s) => [s.slug, s.name]),
  );
  const codesByCrop = new Map<string, string[]>();
  for (const { crop, code } of entries)
    if (crop) codesByCrop.set(crop, [...(codesByCrop.get(crop) ?? []), code]);

  const products = entries.map((entry, i): Product => {
    const { code, series, name, size, crop } = entry;
    const backType = backTypeOf(entry);
    const box = crop ? boxes.get(crop) : undefined;
    if (crop && !box) throw new Error(`${code}: no crop ${crop}`);

    const alt = altFor(entry, backType, seating.get(series));
    const details = entry.details.filter((file) => !skippedDetails.has(file));
    const sharedWith = crop
      ? (codesByCrop.get(crop) ?? []).filter((c) => c !== code)
      : [];
    const problems = [
      !crop && "No crop was made for this product; it needs a photo",
      sharedWith.length > 0 && `The crop also shows ${sharedWith.join(", ")}`,
      crop && cropProblems.get(crop),
    ].filter(Boolean);

    return {
      code,
      slug: code.toLowerCase(),
      name,
      series,
      backType,
      images: [
        ...(crop ? [{ src: clean(crop), alt, kind: "main" as const }] : []),
        ...details.map((file) => ({
          src: clean(file),
          alt: `${alt}, detail`,
          kind: "detail" as const,
        })),
      ],
      catalogPage: entry.page,
      position: entry.position ?? (box && positionOf(box)),
      spaces: spacesFor({ series, backType, name }),
      specs: size
        ? [
            {
              label: "Size",
              value: size.replaceAll("x", " × ").replace("mm", " mm"),
            },
          ]
        : undefined,
      featured: featured.has(code),
      needsReview: problems.length > 0,
      reviewNote: problems.join(". ") || undefined,
      order: i + 1,
      isPublished: true,
    };
  });

  z.array(productSchema).parse(products);
  await writeFile(
    "src/data/products.json",
    `${JSON.stringify(products, null, 2)}\n`,
  );

  await writeFile("docs/needs-review.md", reviewDoc(products));

  for (const s of seriesJson) {
    const count = products.filter((p) => p.series === s.slug).length;
    console.log(`${s.name.padEnd(18)}${count}`);
  }
  console.log(`${"Total".padEnd(18)}${products.length}`);
  console.log(
    `${"Needs review".padEnd(18)}${products.filter((p) => p.needsReview).length}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
