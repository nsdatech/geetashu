import type { BackType, Product, Series } from "@/lib/schemas";

export const backTypeLabels: Record<BackType, string> = {
  high: "High-back",
  mid: "Mid-back",
  low: "Low-back",
  visitor: "Visitor chair",
  stool: "Stool",
  sofa: "Sofa",
  lounge: "Lounge chair",
  table: "Table",
  desk: "Desk",
  storage: "Storage",
  other: "Furniture",
};

type WithImages = Pick<Product, "images">;

/** The cut-out to show on cards; undefined when a product has no image yet. */
export function mainImage({ images }: WithImages) {
  return images.find((image) => image.kind === "main") ?? images[0];
}

export function detailImage({ images }: WithImages) {
  return images.find((image) => image.kind === "detail");
}

/** Products for the given codes, in that order. Unknown codes are left out. */
export function pickByCode<P extends Pick<Product, "code">>(
  products: P[],
  codes: readonly string[],
): P[] {
  const byCode = new Map(products.map((product) => [product.code, product]));
  return codes.flatMap((code) => byCode.get(code) ?? []);
}

/** Series (or anything else with a slug) in the order of the given slugs. */
export function pickBySlug<T extends { slug: string }>(
  items: T[],
  slugs: readonly string[],
): T[] {
  return slugs.flatMap((slug) => items.find((i) => i.slug === slug) ?? []);
}

/* ---------- Wording ---------- */

/** Plural labels for the filter chips. */
const filterLabels: Record<BackType, string> = {
  high: "High-back",
  mid: "Mid-back",
  low: "Low-back",
  visitor: "Visitor",
  stool: "Stools",
  sofa: "Sofas",
  lounge: "Lounge chairs",
  table: "Tables",
  desk: "Desks",
  storage: "Storage",
  other: "Other",
};

/** What the "other" models of a series are; read from the catalogue pages. */
const otherTypes: Record<string, { one: string; many: string }> = {
  training: { one: "Tablet-arm chair", many: "Tablet-arm chairs" },
  bistro: { one: "Cafeteria chair", many: "Chairs" },
};

type Typed = Pick<Product, "backType" | "name" | "series">;

/** Short type under a code: the printed name if there is one, else "High-back". */
export function typeLabel({ backType, name, series }: Typed) {
  if (name) return name;
  if (backType === "other" && otherTypes[series]) return otherTypes[series].one;
  return backTypeLabels[backType];
}

export function filterLabel({ backType, series }: Typed) {
  if (backType === "other" && otherTypes[series])
    return otherTypes[series].many;
  return filterLabels[backType];
}

/** Filter chips for a list of products, high-back first. */
export function typeGroups(products: Typed[]) {
  const order = Object.keys(filterLabels);
  const sorted = products.toSorted(
    (a, b) => order.indexOf(a.backType) - order.indexOf(b.backType),
  );
  return [...new Set(sorted.map(filterLabel))];
}

/** The type as a noun for sentences and titles: "high-back chair". */
export function typeNoun(product: Typed) {
  if (product.name) return product.name;
  const label = typeLabel(product).toLowerCase();
  return ["high", "mid", "low"].includes(product.backType)
    ? `${label} chair`
    : label;
}

/** "Diamond Series", but plain "Office Tables" for the other categories. */
export function seriesLabel({
  name,
  category,
}: Pick<Series, "name" | "category">) {
  return category === "seating" ? `${name} Series` : name;
}

/** The product's own text, or one built only from its series and type. */
export function describeProduct(
  product: Typed & Pick<Product, "shortDescription">,
  series: Pick<Series, "name" | "category" | "positioning">,
) {
  if (product.shortDescription) return product.shortDescription;
  const label = seriesLabel(series);
  if (series.category !== "seating")
    return `${typeLabel(product)} from the Gee Tashu ${label.toLowerCase()} range.`;
  return `A ${typeNoun(product)} from the ${label}. ${series.positioning} seating by Gee Tashu.`;
}

/* ---------- Cards and grids ---------- */

/** The few fields a product card needs, so grids send little to the browser. */
export type ProductCardItem = {
  code: string;
  slug: string;
  type: string;
  image?: string;
  /** Second photo, shown on hover. */
  hoverImage?: string;
  alt: string;
  /** Label of the filter chip this item belongs to. */
  group: string;
};

export function toCardItem(
  product: Product,
  group = filterLabel(product),
): ProductCardItem {
  const image = mainImage(product);
  return {
    code: product.code,
    slug: product.slug,
    type: typeLabel(product),
    image: image?.src,
    hoverImage: detailImage(product)?.src,
    alt: image?.alt ?? product.code,
    group,
  };
}

/* ---------- Related products ---------- */

/** The next models of the same series, wrapping round at the end. */
export function moreFromSeries(product: Product, all: Product[], max = 4) {
  const siblings = all.filter((p) => p.series === product.series);
  const at = siblings.findIndex((p) => p.slug === product.slug);
  return [
    ...siblings.slice(at + 1),
    ...siblings.slice(0, Math.max(at, 0)),
  ].slice(0, max);
}

/**
 * Same type and a shared space, from other series: one per series first. The
 * starting point moves with the product, so pages do not all show the same four.
 */
export function alsoConsider(product: Product, all: Product[], max = 4) {
  const bySeries = new Map<string, Product[]>();
  for (const p of all) {
    if (p.series === product.series || p.backType !== product.backType)
      continue;
    if (!p.spaces.some((space) => product.spaces.includes(space))) continue;
    bySeries.set(p.series, [...(bySeries.get(p.series) ?? []), p]);
  }
  const groups = [...bySeries.values()];
  const longest = Math.max(0, ...groups.map((group) => group.length));
  const picks: Product[] = [];
  for (let round = 0; round < longest; round++)
    for (const group of groups)
      if (round < group.length)
        picks.push(group[(product.order + round) % group.length]);
  return picks.slice(0, max);
}
