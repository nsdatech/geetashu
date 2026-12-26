"use client";

import { useSyncExternalStore } from "react";

/**
 * Quote list in localStorage. Only reading the count is needed by the header;
 * TODO(P13): add, update and remove, dispatching QUOTE_EVENT after each write.
 */
export const QUOTE_KEY = "gt-quote";
export const QUOTE_EVENT = "gt-quote-change";

/** Number of different models in a stored list. Tolerates missing or corrupt data. */
export function countItems(raw: string | null): number {
  if (!raw) return 0;
  try {
    const items: unknown = JSON.parse(raw);
    return Array.isArray(items) ? items.length : 0;
  } catch {
    return 0;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // other tabs
  window.addEventListener(QUOTE_EVENT, onChange); // this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(QUOTE_EVENT, onChange);
  };
}

function getCount() {
  try {
    return countItems(window.localStorage.getItem(QUOTE_KEY));
  } catch {
    return 0; // storage blocked by the browser
  }
}

export function useQuoteCount() {
  return useSyncExternalStore(subscribe, getCount, () => 0);
}
