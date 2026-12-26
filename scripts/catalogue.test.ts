import { describe, expect, it } from "vitest";
import { seedProducts, seedSeries } from "@/lib/seed-data";
import { spacesFor } from "@/lib/space-rules";
import { backTypeOf, parseCatalogue, positionOf } from "./catalogue";

describe("parseCatalogue", () => {
  it("reads codes, crops, types, positions, names and sizes", () => {
    const [chair, desk, table] = parseCatalogue(
      `= diamond\n4: GHD-1901@01+00\n= school-furniture\n110: SF-14@-~middle-left "Desk with Chair"\n= center-tables\n108: GCT-01@00 [600x600x420mm]`,
    );
    expect(chair).toMatchObject({
      code: "GHD-1901",
      page: 4,
      crop: "p004-01.jpg",
      details: ["p004-00.jpg"],
    });
    expect(backTypeOf(chair)).toBe("high");
    expect(desk).toMatchObject({
      crop: null,
      position: "middle-left",
      name: "Desk with Chair",
    });
    expect(backTypeOf(desk)).toBe("desk");
    expect(table.size).toBe("600x600x420mm");
  });

  it("rejects anything it does not understand", () => {
    expect(() => parseCatalogue("= diamond\n4: GHD-1901")).toThrow(/:2:/);
  });
});

it("works out the position from the crop box", () => {
  expect(positionOf([93, 397, 431, 811])).toBe("middle-left");
  expect(positionOf([668, 908, 467, 782])).toBe("bottom-right");
});

it("puts visitor chairs of any series in the meeting space", () => {
  expect(spacesFor({ series: "gold", backType: "visitor" })).toEqual([
    "meeting-visitor",
  ]);
  expect(spacesFor({ series: "gold", backType: "high" })).toEqual([
    "executive-cabins",
  ]);
});

describe("products.json", () => {
  it("has unique codes and slugs", () => {
    for (const key of ["code", "slug"] as const)
      expect(new Set(seedProducts.map((p) => p[key])).size).toBe(
        seedProducts.length,
      );
  });

  it("keeps every product inside its series' catalogue pages", () => {
    const pages = new Map(seedSeries.map((s) => [s.slug, s.catalogPages]));
    const outside = seedProducts.filter((p) => {
      const [from, to] = pages.get(p.series) ?? [0, 0];
      return p.catalogPage < from || p.catalogPage > to;
    });
    expect(outside.map((p) => p.code)).toEqual([]);
  });

  it("gives every confirmed product a main image from its own page", () => {
    const wrong = seedProducts.filter((p) => {
      if (p.needsReview) return false;
      const page = String(p.catalogPage).padStart(3, "0");
      return (
        p.images[0]?.kind !== "main" ||
        !p.images[0].src.startsWith(`/images/products/clean/p${page}-`)
      );
    });
    expect(wrong.map((p) => p.code)).toEqual([]);
  });

  it("never uses one image for two confirmed products", () => {
    const srcs = seedProducts
      .filter((p) => !p.needsReview)
      .flatMap((p) => p.images.map((image) => image.src));
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  it("says why a product needs review", () => {
    for (const p of seedProducts)
      expect(Boolean(p.reviewNote), p.code).toBe(p.needsReview);
  });
});
