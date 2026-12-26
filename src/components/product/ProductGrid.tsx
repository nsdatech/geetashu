"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { ProductCardItem } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const STEP = 24;

/**
 * Product grid with filter chips matching each item's `group`. Every product is in the HTML,
 * for crawlers; those past the limit are hidden and their images do not load.
 */
export function ProductGrid({
  products,
  groups,
  filterLabel,
}: {
  products: ProductCardItem[];
  /** Chips, in order. With fewer than two there is nothing to filter. */
  groups: string[];
  /** Names the chip row, e.g. "Filter by back type". */
  filterLabel: string;
}) {
  const [group, setGroup] = useState<string | null>(null);
  const [limit, setLimit] = useState(STEP);

  const matches = products.filter((p) => !group || p.group === group);
  const shown = Math.min(limit, matches.length);
  const visible = new Map(matches.slice(0, limit).map((p, i) => [p.code, i]));

  const choose = (next: string | null) => {
    setGroup(next);
    setLimit(STEP);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-center md:justify-between md:gap-6">
        {groups.length > 1 && (
          <div
            role="group"
            aria-label={filterLabel}
            className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0"
          >
            {[null, ...groups].map((value) => (
              <button
                key={value ?? "all"}
                type="button"
                aria-pressed={group === value}
                onClick={() => choose(value)}
                className={cn(
                  "h-12 shrink-0 rounded-pill border px-5 text-ui whitespace-nowrap transition-colors",
                  group === value
                    ? "border-esp-950 bg-esp-950 text-on-dark"
                    : "border-line hover:border-ink",
                )}
              >
                {value ?? "All"}
              </button>
            ))}
          </div>
        )}
        <p role="status" className="shrink-0 text-small text-muted">
          Showing {shown} of {matches.length}{" "}
          {matches.length === 1 ? "model" : "models"}
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {products.map((product) => {
          const index = visible.get(product.code);
          return (
            <li key={product.code} hidden={index === undefined}>
              <ProductCard product={product} alt={(index ?? 0) % 2 === 1} />
            </li>
          );
        })}
      </ul>

      {shown < matches.length && (
        <div className="mt-8 flex justify-center">
          <Button
            variant="outline"
            onClick={() => setLimit((current) => current + STEP)}
          >
            Show more models
          </Button>
        </div>
      )}
    </div>
  );
}
