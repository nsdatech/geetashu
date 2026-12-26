"use client";

import { useSyncExternalStore } from "react";
import { track } from "@/lib/analytics";
import {
  clampQty,
  MAX_ITEMS,
  parseItems,
  withItem,
  type QuoteItem,
} from "@/lib/quote-items";

/** Quote list in localStorage: model codes and quantities only. */
const QUOTE_KEY = "gt-quote";
const QUOTE_EVENT = "gt-quote-change";
const OPEN_EVENT = "gt-quote-open";

const EMPTY: QuoteItem[] = [];
let cache: { raw: string | null; items: QuoteItem[] } = {
  raw: null,
  items: EMPTY,
};

/** The same array until the stored text changes, as useSyncExternalStore needs. */
function read(): QuoteItem[] {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(QUOTE_KEY);
  } catch {
    return EMPTY; // storage blocked by the browser
  }
  if (raw !== cache.raw) cache = { raw, items: parseItems(raw) };
  return cache.items;
}

/** False when the browser refuses to store the list. */
function write(items: QuoteItem[]) {
  try {
    window.localStorage.setItem(QUOTE_KEY, JSON.stringify(items));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(QUOTE_EVENT));
  return true;
}

/** False when the list is full or could not be stored. */
export function addToQuote(code: string, qty = 1): boolean {
  const items = withItem(read(), code, qty);
  if (items.length > MAX_ITEMS || !write(items)) return false;
  track("quote_add", { item_id: code, quantity: qty });
  return true;
}

export function setQuoteQty(code: string, qty: number) {
  write(
    read().map((item) =>
      item.code === code ? { code, qty: clampQty(qty) } : item,
    ),
  );
}

export function removeFromQuote(code: string) {
  write(read().filter((item) => item.code !== code));
}

export function clearQuote() {
  write([]);
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // other tabs
  window.addEventListener(QUOTE_EVENT, onChange); // this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(QUOTE_EVENT, onChange);
  };
}

/** The list, or null while the page is still hydrating. */
export function useQuoteItems() {
  return useSyncExternalStore<QuoteItem[] | null>(subscribe, read, () => null);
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

/* ---------- Drawer ---------- */

/** Opens the QuoteDrawer in the header from anywhere on the page. */
export function openQuoteDrawer() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onQuoteDrawerOpen(listener: () => void) {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
