"use client";

import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import type { QuoteItem } from "@/lib/quote-items";
import { removeFromQuote, setQuoteQty } from "@/lib/quote-store";
import type { SearchItem } from "@/lib/search";
import { loadIndex } from "@/lib/search-index";

/** Photos and names for the stored codes. The list still works without them. */
function useDetails(needed: boolean) {
  const [details, setDetails] = useState<Map<string, SearchItem> | null>(null);

  useEffect(() => {
    if (!needed || details) return;
    let current = true;
    loadIndex().then(
      (all) =>
        current && setDetails(new Map(all.map((item) => [item.code, item]))),
      () => {}, // codes and quantities are enough
    );
    return () => {
      current = false;
    };
  }, [needed, details]);

  return details;
}

/** Quote list with steppers, used by the drawer and the /quote page. */
export function QuoteItems({
  items,
  empty,
}: {
  /** Null while the browser's list is not known yet. */
  items: QuoteItem[] | null;
  /** Shown when the list has no models. */
  empty: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");
  const details = useDetails(Boolean(items?.length));

  if (!items) return <div aria-hidden className="h-40 rounded-card bg-sand" />;

  return (
    <div ref={rootRef} tabIndex={-1} className="outline-none">
      <p role="status" className="sr-only">
        {message}
      </p>
      {items.length === 0 ? (
        empty
      ) : (
        <ul className="border-t border-line">
          {items.map(({ code, qty }) => {
            const product = details?.get(code);
            return (
              <li
                key={code}
                className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-4"
              >
                <div className="relative h-26 overflow-hidden rounded-thumb bg-stone">
                  {product?.image && (
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="88px"
                      className="object-contain p-2 mix-blend-multiply"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  {product ? (
                    <Link
                      href={`/products/${product.slug}`}
                      className="-my-2.5 block py-2.5 font-serif text-[1.25rem] leading-snug text-esp-950 underline-offset-4 hover:underline"
                    >
                      {code}
                    </Link>
                  ) : (
                    <p className="font-serif text-[1.25rem] leading-snug text-esp-950">
                      {code}
                    </p>
                  )}
                  <p className="min-h-5 truncate text-small text-muted">
                    {product && `${product.group} · ${product.type}`}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <QuantityStepper
                      value={qty}
                      onChange={(next) => setQuoteQty(code, next)}
                      label={`Quantity of ${code}`}
                    />
                    <button
                      type="button"
                      aria-label={`Remove ${code}`}
                      onClick={() => {
                        removeFromQuote(code);
                        setMessage(`${code} removed from quote list`);
                        // The button is about to disappear with its row.
                        rootRef.current?.focus();
                      }}
                      className="flex size-12 shrink-0 items-center justify-center rounded-pill text-muted transition-colors hover:bg-stone hover:text-ink"
                    >
                      <Trash2 aria-hidden className="size-4.5" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
