import { describe, expect, it } from "vitest";
import { linkEvent, parseUtm } from "./analytics";
import { quoteSentMessage } from "./enquiry";
import { catalogueLeadSchema } from "./schemas";

describe("quoteSentMessage", () => {
  it("names the request and its models", () => {
    expect(quoteSentMessage(1234, [])).toBe(
      "Hi Gee Tashu, I just sent quote request #1234.",
    );
    expect(
      quoteSentMessage(1234, [
        { code: "GHD-1912", qty: 10 },
        { code: "GMD-1908", qty: 2 },
      ]),
    ).toBe(
      "Hi Gee Tashu, I just sent quote request #1234 for GHD-1912 ×10, GMD-1908 ×2.",
    );
  });

  it("shortens long lists", () => {
    const items = Array.from({ length: 20 }, (_, i) => ({
      code: `C${i}`,
      qty: 1,
    }));
    expect(quoteSentMessage(1, items)).toMatch(/C14 ×1 and 5 more\.$/);
  });
});

describe("catalogueLeadSchema", () => {
  it("only accepts a number with consent", () => {
    const phone = "9876543210";
    expect(catalogueLeadSchema.safeParse({ phone }).success).toBe(false);
    expect(
      catalogueLeadSchema.safeParse({ phone, consent: true }).success,
    ).toBe(true);
    expect(
      catalogueLeadSchema.safeParse({ phone: "", consent: false }).success,
    ).toBe(true);
  });
});

describe("analytics", () => {
  it("recognises contact links", () => {
    expect(linkEvent("tel:+917060010120")).toBe("call_click");
    expect(linkEvent("https://wa.me/917060010120?text=Hi")).toBe(
      "whatsapp_click",
    );
    expect(linkEvent("https://example.com/")).toBeNull();
  });

  it("keeps only utm values", () => {
    expect(parseUtm("?utm_source=google&name=Asha")).toEqual({
      utm_source: "google",
    });
    expect(parseUtm("?q=1912")).toBeUndefined();
  });
});
