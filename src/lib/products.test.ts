import { describe, expect, it } from "vitest";
import { detailImage, mainImage, pickByCode } from "./products";

const image = (kind: "main" | "detail", src: string) => ({
  kind,
  src,
  alt: src,
});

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
