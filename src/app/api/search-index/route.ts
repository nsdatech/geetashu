import { seriesLabel, toCardItem } from "@/lib/products";
import { getAllSeries, getProducts } from "@/lib/queries";
import type { SearchItem } from "@/lib/search";

/**
 * Everything the search box needs, once. Built from cached data, so it is
 * served as a static file; matching happens in the browser.
 */
export async function GET() {
  const [products, series] = await Promise.all([getProducts(), getAllSeries()]);
  const bySlug = new Map(series.map((s) => [s.slug, s]));

  const items = products.flatMap((product): SearchItem[] => {
    const parent = bySlug.get(product.series);
    if (!parent) return [];
    return [
      {
        ...toCardItem(product, seriesLabel(parent)),
        keywords: parent.positioning,
      },
    ];
  });
  return Response.json(items);
}
