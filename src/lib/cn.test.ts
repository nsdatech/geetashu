import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("keeps a custom text size next to a text colour", () => {
    expect(cn("text-h2 text-ink")).toBe("text-h2 text-ink");
  });

  it("lets the last custom token win", () => {
    expect(cn("text-h2 rounded-card", "text-h3 rounded-pill")).toBe(
      "text-h3 rounded-pill",
    );
  });

  it("skips falsy values", () => {
    expect(cn("p-2", false, undefined, "p-4")).toBe("p-4");
  });
});
