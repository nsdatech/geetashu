import { z } from "zod";
import productsJson from "@/data/products.json";
import seriesJson from "@/data/series.json";
import settingsJson from "@/data/settings.json";
import spacesJson from "@/data/spaces.json";
import {
  productSchema,
  seriesSchema,
  settingsSchema,
  spaceSchema,
} from "@/lib/schemas";

/**
 * The catalogue as files, validated once. The seed script writes it to MongoDB;
 * lib/queries serves it directly while there is no database.
 */
const byOrder = <T extends { order: number }>(items: T[]) =>
  items.sort((a, b) => a.order - b.order);

export const seedSeries = byOrder(z.array(seriesSchema).parse(seriesJson));
export const seedSpaces = byOrder(z.array(spaceSchema).parse(spacesJson));
export const seedProducts = byOrder(z.array(productSchema).parse(productsJson));
export const seedSettings = settingsSchema.parse(settingsJson);
