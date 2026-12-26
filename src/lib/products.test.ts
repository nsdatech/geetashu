import { describe, expect, it } from "vitest";
import {
  alsoConsider,
  describeProduct,
  detailImage,
  mainImage,
  moreFromSeries,
  pickByCode,
  typeNoun,
} from "./products";
import type { Product } from "./schemas";

const image = (kind: "main" | "detail", src: string) => ({
  kind,
  src,
  alt: src,
});

const product = (code: string, over: Partial<Product> = {}): Product => ({
  code,
  slug: code.toLowerCase(),
  series: "diamond",
  backType: "high",
  images: [],
  catalogPage: 4,
  spaces: ["executive-cabins"],
  featured: false,
  needsReview: false,
  order: 0,
  isPublished: true,
  ...over,
});
const codes = (products: Product[]) => products.map((p) => p.code);

describe("product images", () => {
  it("prefers the main image wherever it is in the list", () => {
    const images = [image("detail", "/images/d"), image("main", "/images/m")];
    expect(mainImage({ images })?.src).toBe("/images/m");
    expect(detailImage({ images })?.src).toBe("/images/d");
  });

  it("copes with products that have no images", () => {
    expect(mainImage({ images: [] })).toBeUndefined();
    expect(detailImage({ images: [] })).toBeUndefined();
  });
});

describe("pickByCode", () => {
  it("keeps the requested order and skips unknown codes", () => {
    const products = [{ code: "A" }, { code: "B" }, { code: "C" }];
    expect(pickByCode(products, ["C", "X", "A"])).toEqual([
      { code: "C" },
      { code: "A" },
    ]);
  });
});

describe("related products", () => {
  const all = [
    product("D-1"),
    product("D-2", { order: 1 }),
    product("D-3", { order: 2 }),
    product("P-1", { series: "platinum" }),
    product("P-2", { series: "platinum" }),
    product("P-3", { series: "platinum", backType: "mid" }),
    product("G-1", { series: "gold" }),
    product("E-1", { series: "ergo", spaces: ["workstations"] }),
  ];

  it("continues through the series and wraps round, without the product", () => {
    expect(codes(moreFromSeries(all[1], all))).toEqual(["D-3", "D-1"]);
  });

  it("offers the same type for the same space, one per series first", () => {
    expect(codes(alsoConsider(all[0], all))).toEqual(["P-1", "G-1", "P-2"]);
    expect(codes(alsoConsider(all[1], all))).toEqual(["P-2", "G-1", "P-1"]);
  });
});

describe("wording", () => {
  const diamond = {
    name: "Diamond",
    category: "seating",
    positioning: "Signature executive",
  } as const;

  it("names types as people would say them", () => {
    expect(typeNoun(product("A"))).toBe("high-back chair");
    expect(typeNoun(product("A", { backType: "visitor" }))).toBe(
      "visitor chair",
    );
    expect(
      typeNoun(product("A", { backType: "other", series: "training" })),
    ).toBe("tablet-arm chair");
    expect(
      typeNoun(product("A", { backType: "table", name: "Iron Table" })),
    ).toBe("Iron Table");
  });

  it("describes a product only from its series and type", () => {
    expect(describeProduct(product("A"), diamond)).toBe(
      "A high-back chair from the Diamond Series. Signature executive seating by Gee Tashu.",
    );
    expect(
      describeProduct(product("A", { shortDescription: "Own copy." }), diamond),
    ).toBe("Own copy.");
  });
});
