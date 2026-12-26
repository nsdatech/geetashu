import { describe, expect, it } from "vitest";
import { clampQty, MAX_QTY, parseItems, withItem } from "./quote-store";

describe("parseItems", () => {
  it("reads a stored list", () => {
    const items = [
      { code: "GHD-1912", qty: 10 },
      { code: "GMD-1908", qty: 2 },
    ];
    expect(parseItems(JSON.stringify(items))).toEqual(items);
  });

  it("treats missing or corrupt data as empty", () => {
    expect(parseItems(null)).toEqual([]);
    expect(parseItems("{oops")).toEqual([]);
    expect(parseItems('{"a":1}')).toEqual([]);
    expect(parseItems('[null, 3, {"code":"A"}]')).toEqual([]);
  });
});

describe("withItem", () => {
  it("adds a new model and increases an existing one", () => {
    const one = withItem([], "GHD-1912", 2);
    expect(one).toEqual([{ code: "GHD-1912", qty: 2 }]);
    expect(withItem(one, "GHD-1912", 3)).toEqual([
      { code: "GHD-1912", qty: 5 },
    ]);
    expect(withItem(one, "GMD-1908", 1)).toHaveLength(2);
  });

  it("keeps quantities within the limits", () => {
    expect(clampQty(0)).toBe(1);
    expect(clampQty(NaN)).toBe(1);
    expect(clampQty(1e9)).toBe(MAX_QTY);
  });
});
