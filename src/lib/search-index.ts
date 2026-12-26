import type { SearchItem } from "@/lib/search";

let index: Promise<SearchItem[]> | undefined;

/** Every model as a card. Fetched once per visit, when first needed. */
export function loadIndex() {
  index ??= fetch("/api/search-index")
    .then((response) => {
      if (!response.ok) throw new Error(`Search index: ${response.status}`);
      return response.json() as Promise<SearchItem[]>;
    })
    .catch((error) => {
      index = undefined; // try again next time
      throw error;
    });
  return index;
}
