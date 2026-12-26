import { describe, expect, it } from "vitest";
import { instagramHref, telHref, whatsappHref } from "./contact";

describe("telHref", () => {
  it("strips spaces", () => {
    expect(telHref("+91 70600 10120")).toBe("tel:+917060010120");
  });
});

describe("whatsappHref", () => {
  it("accepts numbers with or without the country code", () => {
    const expected = "https://wa.me/919876543210?text=Hi%20there";
    expect(whatsappHref("+91 98765 43210", "Hi there")).toBe(expected);
    expect(whatsappHref("98765 43210", "Hi there")).toBe(expected);
    expect(whatsappHref("098765 43210", "Hi there")).toBe(expected);
  });

  it("returns null when there is no usable number", () => {
    expect(whatsappHref(null, "Hi")).toBeNull();
    expect(whatsappHref("", "Hi")).toBeNull();
    expect(whatsappHref("TODO_VERIFY", "Hi")).toBeNull();
    expect(whatsappHref("12345", "Hi")).toBeNull();
  });
});

describe("instagramHref", () => {
  it("drops a leading @", () => {
    expect(instagramHref("@gee_tashu_furniture")).toBe(
      "https://www.instagram.com/gee_tashu_furniture",
    );
  });
});
