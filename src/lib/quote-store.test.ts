import { describe, expect, it } from "vitest";
import { countItems } from "./quote-store";

describe("countItems", () => {
  it("counts models, not quantities", () => {
    expect(
      countItems(
        JSON.stringify([
          { code: "GHD-1912", qty: 10 },
          { code: "GMD-1908", qty: 2 },
        ]),
      ),
    ).toBe(2);
  });

  it("treats missing or corrupt data as empty", () => {
    expect(countItems(null)).toBe(0);
    expect(countItems("{oops")).toBe(0);
    expect(countItems('{"a":1}')).toBe(0);
  });
});
