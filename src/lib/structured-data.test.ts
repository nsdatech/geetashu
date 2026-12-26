import { afterEach, describe, expect, it, vi } from "vitest";
import { settingsSchema } from "./schemas";
import {
  businessJsonLd,
  postalAddress,
  serializeJsonLd,
  siteUrl,
} from "./structured-data";
import settings from "@/data/settings.json";

afterEach(() => vi.unstubAllEnvs());

describe("siteUrl", () => {
  it("drops trailing slashes and works with nothing set", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com/");
    expect(siteUrl()).toBe("https://example.com");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    expect(siteUrl()).toBe("http://localhost:3000");
  });
});

describe("postalAddress", () => {
  it("splits the city line", () => {
    expect(postalAddress(settings.address.lines)).toMatchObject({
      streetAddress:
        "A-43, Major Dhyanchand Nagar, Behind Shopprix Mall, Delhi Road",
      addressLocality: "Meerut",
      postalCode: "250002",
      addressRegion: "Uttar Pradesh",
    });
  });

  it("keeps an address it cannot split whole", () => {
    expect(postalAddress(["Some road", "Meerut"])).toEqual({
      "@type": "PostalAddress",
      streetAddress: "Some road, Meerut",
      addressCountry: "IN",
    });
  });
});

describe("businessJsonLd", () => {
  it("never publishes the unverified email", () => {
    const json = serializeJsonLd(
      businessJsonLd(
        settingsSchema.parse({ ...settings, email: "TODO_VERIFY" }),
      ),
    );
    expect(json).not.toContain("TODO_VERIFY");
    expect(json).toContain("+917060010120");
  });

  it("escapes markup", () => {
    expect(serializeJsonLd({ a: "</script>" })).not.toContain("<");
  });
});
