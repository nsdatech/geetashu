import type { Series, SiteSettings, Space } from "@/lib/schemas";

/**
 * Menu links and the slices of catalogue data the layout shell needs.
 * The data itself comes from lib/queries (see app/(site)/layout.tsx); only
 * these fields are sent to the browser.
 */
export type ShellSettings = Pick<
  SiteSettings,
  "phones" | "whatsapp" | "address" | "instagram"
>;
export type NavSeries = Pick<Series, "slug" | "name" | "positioning"> & {
  image: string;
};
export type NavSpace = Pick<Space, "slug" | "name" | "line" | "image">;

export const toNavSeries = (s: Series): NavSeries => ({
  slug: s.slug,
  name: s.name,
  positioning: s.positioning,
  image: s.cardImage,
});

export const toNavSpace = (s: Space): NavSpace => ({
  slug: s.slug,
  name: s.name,
  line: s.line,
  image: s.image,
});

export const toShellSettings = (s: SiteSettings): ShellSettings => ({
  phones: s.phones,
  whatsapp: s.whatsapp,
  address: s.address,
  instagram: s.instagram,
});

/** Plain links in the header, after the Collections and Spaces menus. */
export const navLinks = [
  { href: "/ergonomics", label: "Ergonomics" },
  { href: "/about", label: "About" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/contact", label: "Contact" },
] as const;

export const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/ergonomics", label: "Ergonomics" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/projects", label: "Projects" },
  { href: "/gem", label: "GeM orders" },
  { href: "/contact", label: "Contact" },
] as const;

export const whatsappGreeting =
  "Hi Gee Tashu, I'd like to know more about your chairs.";
