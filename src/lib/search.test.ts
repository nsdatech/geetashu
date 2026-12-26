import { describe, expect, it } from "vitest";
import { searchProducts, type SearchItem } from "./search";

const item = (code: string, group: string, type: string, keywords = "") =>
  ({
    code,
    group,
    type,
    keywords,
    slug: code.toLowerCase(),
    alt: code,
  }) satisfies SearchItem;

const items = [
  item("GHD-1901", "Diamond Series", "High-back", "Signature executive"),
  item("GHD-1912", "Diamond Series", "High-back", "Signature executive"),
  item("GVG-3005", "Gold Series", "Visitor chair", "Premium executive"),
  item("GL-9014", "Lounge Series", "Sofa", "Sofas & lounge"),
  item("GB-8007", "Bistro Series", "Cafeteria chair", "Cafeteria & bar"),
  item("GB-8007-N", "Bistro Series", "Stool", "Cafeteria & bar"),
];
const find = (query: string) => searchProducts(items, query).map((i) => i.code);

describe("searchProducts", () => {
  it("finds codes however they are typed", () => {
    for (const query of ["GHD-1912", "ghd 1912", "ghd1912", "1912"])
      expect(find(query)).toEqual(["GHD-1912"]);
    expect(find("ghd")).toEqual(["GHD-1901", "GHD-1912"]);
  });

  it("puts an exact code first", () => {
    expect(find("gb-8007")).toEqual(["GB-8007", "GB-8007-N"]);
  });

  it("finds series and types, alone or together", () => {
    expect(find("diamond")).toHaveLength(2);
    expect(find("high back")).toHaveLength(2);
    expect(find("gold visitor")).toEqual(["GVG-3005"]);
    expect(find("sofas")).toEqual(["GL-9014"]);
    expect(find("diamond 1901")).toEqual(["GHD-1901"]);
  });

  it("returns nothing for an empty or unknown query", () => {
    expect(find("  ")).toEqual([]);
    expect(find("diamond sofa")).toEqual([]);
    expect(find("xyz")).toEqual([]);
  });
});
