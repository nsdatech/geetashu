import settings from "@/data/settings.json";

/**
 * What the layout shell needs to know about the business and the menu.
 * TODO(P5): read series, spaces and settings through lib/queries.ts, so edits
 * made in the admin reach the header and footer.
 */
export type SiteSettings = {
  phones: string[];
  /** TODO(content): the client has not said which number is on WhatsApp. */
  whatsapp: string | null;
  address: { lines: string[] };
  instagram: string;
};

export const siteSettings: SiteSettings = {
  phones: settings.phones,
  whatsapp: settings.whatsapp,
  address: settings.address,
  instagram: settings.instagram,
};

export type NavSeries = {
  slug: string;
  name: string;
  positioning: string;
  image: string;
};

export type NavSpace = {
  slug: string;
  name: string;
  line: string;
  image: string;
};

const clean = (file: string) => `/images/products/clean/${file}.jpg`;

export const navSeries: NavSeries[] = [
  {
    slug: "diamond",
    name: "Diamond",
    positioning: "Signature executive",
    image: clean("p009-01"),
  },
  {
    slug: "platinum",
    name: "Platinum",
    positioning: "Luxury executive",
    image: clean("p012-01"),
  },
  {
    slug: "gold",
    name: "Gold",
    positioning: "Premium executive",
    image: clean("p040-00"),
  },
  {
    slug: "silver",
    name: "Silver",
    positioning: "Everyday executive",
    // Not p046-01 as in the prototype: that crop still shows its code label.
    image: clean("p046-00"),
  },
  {
    slug: "ergo",
    name: "Ergo",
    positioning: "Ergonomic mesh",
    image: clean("p059-01"),
  },
  {
    slug: "task-ergo",
    name: "Task Ergo",
    positioning: "Task & workstation",
    image: clean("p087-02"),
  },
  {
    slug: "divinity",
    name: "Divinity",
    positioning: "Visitor & conference",
    image: clean("p089-04"),
  },
  {
    slug: "training",
    name: "Training",
    positioning: "Training & education",
    image: clean("p093-03"),
  },
  {
    slug: "bistro",
    name: "Bistro",
    positioning: "Cafeteria & bar",
    image: clean("p098-04"),
  },
  {
    slug: "lounge",
    name: "Lounge",
    positioning: "Sofas & lounge",
    image: clean("p105-00"),
  },
];

export const navSpaces: NavSpace[] = [
  {
    slug: "executive-cabins",
    name: "Executive cabins",
    line: "High-back chairs with presence",
    image: clean("p004-01"),
  },
  {
    slug: "workstations",
    name: "Workstations",
    line: "Ergonomic mesh for focused work",
    image: clean("p059-01"),
  },
  {
    slug: "home-office",
    name: "Home office",
    line: "Comfort for work from home",
    image: clean("p087-00"),
  },
  {
    slug: "meeting-visitor",
    name: "Meeting & visitor",
    line: "Cantilever and four-leg chairs",
    image: clean("p046-02"),
  },
  {
    slug: "training-education",
    name: "Training & education",
    line: "Tablet-arm and stackable seating",
    image: clean("p093-00"),
  },
  {
    slug: "cafeteria-lounge",
    name: "Cafeteria & lounge",
    line: "Colour and comfort for shared spaces",
    image: clean("p098-00"),
  },
];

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
