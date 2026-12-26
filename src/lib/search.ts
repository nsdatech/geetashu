import type { ProductCardItem } from "@/lib/products";

/** A card plus the words it can be found by. `group` is the series label. */
export type SearchItem = ProductCardItem & { keywords: string };

const compact = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const words = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
/** "sofas" finds "sofa"; "mesh" and "gas" are left alone. */
const singular = (word: string) =>
  word.length > 4 && word.endsWith("s") ? word.slice(0, -1) : word;

/** How well a code matches: 0 is best, null is no match. */
function codeRank(code: string, query: string) {
  if (!query) return null;
  const at = code.indexOf(query);
  if (code === query) return 0;
  if (at === 0) return 1;
  return at > 0 ? 2 : null;
}

/**
 * Finds models by code ("ghd 1912", "1912"), series or type ("gold visitor").
 * Every word must match; code matches come first, then catalogue order.
 */
export function searchProducts(items: SearchItem[], query: string) {
  const whole = compact(query);
  if (!whole) return [];
  const terms = words(query).map(singular);

  return items
    .flatMap((item) => {
      const code = compact(item.code);
      const rank = codeRank(code, whole);
      if (rank !== null) return [{ item, rank }];

      const text = words(`${item.group} ${item.type} ${item.keywords}`);
      const found = terms.every(
        (term) =>
          text.some((word) => word.startsWith(term)) ||
          // Only terms with a digit: "low" should not match inside a code.
          (/\d/.test(term) && code.includes(term)),
      );
      return found ? [{ item, rank: 3 }] : [];
    })
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => item);
}
