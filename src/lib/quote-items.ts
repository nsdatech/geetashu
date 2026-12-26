/** Quote list rules without React, shared by the browser store and the API. */

/** Same limits as quoteRequestSchema. */
export const MAX_QTY = 9999;
export const MAX_ITEMS = 100;
const MAX_CODE = 40;

export type QuoteItem = { code: string; qty: number };

export function clampQty(qty: number) {
  return Number.isFinite(qty)
    ? Math.min(MAX_QTY, Math.max(1, Math.round(qty)))
    : 1;
}

function isItem(value: unknown): value is QuoteItem {
  const item = value as QuoteItem | null;
  return (
    typeof item?.code === "string" &&
    item.code.length > 0 &&
    item.code.length <= MAX_CODE &&
    typeof item.qty === "number"
  );
}

/** Adds to the quantity when the model is already listed. */
export function withItem(items: QuoteItem[], code: string, qty: number) {
  if (!items.some((item) => item.code === code))
    return [...items, { code, qty: clampQty(qty) }];
  return items.map((item) =>
    item.code === code ? { code, qty: clampQty(item.qty + qty) } : item,
  );
}

/** One line per model. */
export function mergeItems(items: QuoteItem[]) {
  return items.reduce<QuoteItem[]>(
    (list, { code, qty }) => withItem(list, code, qty),
    [],
  );
}

/** Reads a stored list into one the API accepts. Tolerates missing or corrupt data. */
export function parseItems(raw: string | null): QuoteItem[] {
  if (!raw) return [];
  try {
    const items: unknown = JSON.parse(raw);
    return Array.isArray(items)
      ? mergeItems(items.filter(isItem)).slice(0, MAX_ITEMS)
      : [];
  } catch {
    return [];
  }
}
