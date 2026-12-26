/**
 * Builds src/data/products.json from scripts/catalogue.txt.
 * Run `npm run products:build` after changing the transcription.
 */
import { readFile, writeFile } from "node:fs/promises";
import { z } from "zod";
import { productSchema, type Product } from "@/lib/schemas";
import seriesJson from "@/data/series.json";
import { spacesFor } from "@/lib/space-rules";
import { backTypeOf, parseCatalogue, positionOf } from "./catalogue";

type Crop = { file: string; page: number; bbox: number[] };

/** Shown on the home page (DESIGN.md §7). */
const featured = new Set(
  "GHD-1903 GHD-1907 GMD-1908 GMD-1910 GHD-1912 GL-9006 GL-9007 GL-9034 GL-9035 GL-9036 GL-9037".split(
    " ",
  ),
);

async function main() {
  const entries = parseCatalogue(
    await readFile("scripts/catalogue.txt", "utf8"),
  );
  const crops: Crop[] = JSON.parse(
    await readFile("public/images/products/crops.json", "utf8"),
  );
  const boxes = new Map(crops.map((c) => [c.file, c.bbox]));

  const products = entries.map((entry, i): Product => {
    const { code, series, name, size, crop } = entry;
    const backType = backTypeOf(entry);
    const box = crop ? boxes.get(crop) : undefined;
    if (crop && !box) throw new Error(`${code}: no crop ${crop}`);

    return {
      code,
      slug: code.toLowerCase(),
      name,
      series,
      backType,
      images: [],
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
      needsReview: true,
      order: i + 1,
      isPublished: true,
    };
  });

  z.array(productSchema).parse(products);
  await writeFile(
    "src/data/products.json",
    `${JSON.stringify(products, null, 2)}\n`,
  );

  for (const s of seriesJson) {
    const count = products.filter((p) => p.series === s.slug).length;
    console.log(`${s.name.padEnd(18)}${count}`);
  }
  console.log(`${"Total".padEnd(18)}${products.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
