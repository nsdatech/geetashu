import { describe, expect, it } from "vitest";
import {
  catalogueLeadSchema,
  indianMobile,
  quoteRequestSchema,
} from "./schemas";

describe("indianMobile", () => {
  it.each(["9876543210", "+91 98765 43210", "098765-43210", "919876543210"])(
    "normalises %s",
    (value) => expect(indianMobile.parse(value)).toBe("9876543210"),
  );
  it.each(["", "12345", "1234567890", "+1 415 555 0100"])(
    "rejects %s",
    (value) => expect(indianMobile.safeParse(value).success).toBe(false),
  );
});

describe("quoteRequestSchema", () => {
  const valid = {
    name: "Asha Verma",
    phone: "9876543210",
    email: "",
    city: "Meerut",
    requirementType: "office",
    items: [{ code: "GHD-1912", qty: 10 }],
    consent: true,
  };

  it("treats empty optional fields as not given", () => {
    expect(quoteRequestSchema.parse(valid).email).toBeUndefined();
  });
  it("needs consent", () => {
    expect(
      quoteRequestSchema.safeParse({ ...valid, consent: false }).success,
    ).toBe(false);
  });
});

it("lets people download the catalogue without a number", () => {
  expect(catalogueLeadSchema.parse({ phone: "" }).phone).toBeUndefined();
});
