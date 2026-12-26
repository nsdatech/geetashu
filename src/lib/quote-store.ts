"use client";

import { useSyncExternalStore } from "react";

/**
 * Quote list in localStorage: model codes and quantities only.
 * TODO(P13): update and remove, for the drawer and the /quote page.
 */
export const QUOTE_KEY = "gt-quote";
export const QUOTE_EVENT = "gt-quote-change";

/** Same limits as quoteRequestSchema. */
export const MAX_QTY = 9999;
export const MAX_ITEMS = 100;

export type QuoteItem = { code: string; qty: number };

export function clampQty(qty: number) {
  return Number.isFinite(qty)
    ? Math.min(MAX_QTY, Math.max(1, Math.round(qty)))
    : 1;
}

function isItem(value: unknown): value is QuoteItem {
  const item = value as QuoteItem | null;
  return typeof item?.code === "string" && typeof item.qty === "number";
}

/** Reads a stored list. Tolerates missing or corrupt data. */
export function parseItems(raw: string | null): QuoteItem[] {
  if (!raw) return [];
  try {
    const items: unknown = JSON.parse(raw);
    return Array.isArray(items) ? items.filter(isItem) : [];
  } catch {
    return [];
  }
}

/** Adds to the quantity when the model is already listed. */
export function withItem(items: QuoteItem[], code: string, qty: number) {
  if (!items.some((item) => item.code === code))
    return [...items, { code, qty: clampQty(qty) }];
  return items.map((item) =>
    item.code === code ? { code, qty: clampQty(item.qty + qty) } : item,
  );
}

function read() {
  try {
    return parseItems(window.localStorage.getItem(QUOTE_KEY));
  } catch {
    return []; // storage blocked by the browser
  }
}

/** False when the list is full or the browser refuses to store it. */
export function addToQuote(code: string, qty = 1): boolean {
  const items = withItem(read(), code, qty);
  if (items.length > MAX_ITEMS) return false;
  try {
    window.localStorage.setItem(QUOTE_KEY, JSON.stringify(items));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(QUOTE_EVENT));
  return true;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // other tabs
  window.addEventListener(QUOTE_EVENT, onChange); // this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(QUOTE_EVENT, onChange);
  };
}

/** Number of different models, not pieces. */
export function useQuoteCount() {
  return useSyncExternalStore(
    subscribe,
    () => read().length,
    () => 0,
  );
}

/** Quantity of one model in the list, 0 when it is not there. */
export function useQuoteQty(code: string) {
  return useSyncExternalStore(
    subscribe,
    () => read().find((item) => item.code === code)?.qty ?? 0,
    () => 0,
  );
}
