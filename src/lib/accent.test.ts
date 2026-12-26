import { describe, expect, it } from "vitest";
import { parseAccent } from "./accent";

describe("parseAccent", () => {
  it("splits lines and accent words", () => {
    expect(parseAccent("Ten collections.\nOne standard of *comfort.*")).toEqual(
      [
        [{ text: "Ten collections.", accent: false }],
        [
          { text: "One standard of ", accent: false },
          { text: "comfort.", accent: true },
        ],
      ],
    );
  });

  it("handles an accent in the middle", () => {
    expect(parseAccent("the *human* body")[0].map((p) => p.accent)).toEqual([
      false,
      true,
      false,
    ]);
  });

  it("leaves a lone asterisk alone", () => {
    expect(parseAccent("2 * 3")).toEqual([[{ text: "2 * 3", accent: false }]]);
  });
});
