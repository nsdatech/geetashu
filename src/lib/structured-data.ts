import { instagramHref } from "@/lib/contact";
import type { SiteSettings } from "@/lib/schemas";

/**
 * Public origin without a trailing slash. TODO(env): set NEXT_PUBLIC_SITE_URL to
 * the real domain; on Vercel the production domain is used until then.
 */
export function siteUrl() {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

/** Splits a last line like "Meerut – 250002, Uttar Pradesh" into its parts. */
export function postalAddress(lines: string[]) {
  const last = lines.at(-1)?.match(/^(.+?)\s*[–-]\s*(\d{6}),\s*(.+)$/);
  return {
    "@type": "PostalAddress",
    streetAddress: (last ? lines.slice(0, -1) : lines).join(", "),
    ...(last && {
      addressLocality: last[1],
      postalCode: last[2],
      addressRegion: last[3],
    }),
    addressCountry: "IN",
  };
}

/** Organization and its Meerut showroom. Unconfirmed details are left out. */
export function businessJsonLd(settings: SiteSettings) {
  const url = siteUrl();
  const shared = {
    name: "Gee Tashu Furniture",
    url,
    address: postalAddress(settings.address.lines),
    telephone: settings.phones.map((phone) => phone.replace(/[^\d+]/g, "")),
    ...(settings.email !== "TODO_VERIFY" && { email: settings.email }),
    sameAs: [instagramHref(settings.instagram)],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        ...shared,
        logo: `${url}/icons/icon-512.png`,
        description:
          "Maker of ergonomic executive, task, lounge and institutional seating in Meerut.",
      },
      {
        "@type": "FurnitureStore",
        "@id": `${url}/#showroom`,
        ...shared,
        image: `${url}/images/lifestyle/lifestyle-red-executive.jpg`,
        parentOrganization: { "@id": `${url}/#organization` },
        ...(settings.mapUrl && { hasMap: settings.mapUrl }),
      },
    ],
  };
}

/** For a <script type="application/ld+json">; "<" is escaped so data cannot close it. */
export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
