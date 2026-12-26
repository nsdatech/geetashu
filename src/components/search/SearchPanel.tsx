"use client";

import { Search, X } from "lucide-react";
import Link from "next/link";
import {
  useDeferredValue,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type Ref,
} from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { controlClasses } from "@/components/ui/Field";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/cn";
import { searchProducts, type SearchItem } from "@/lib/search";
import type { NavSeries } from "@/lib/site";

const STEP = 24;

let index: Promise<SearchItem[]> | undefined;

/** Fetched once per visit, when search is first used. */
function loadIndex() {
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

type SearchPanelProps = {
  series: Pick<NavSeries, "slug" | "name">[];
  initialQuery?: string;
  onQueryChange?: (query: string) => void;
  /** False while the panel sits in a closed dialog: nothing is fetched. */
  active?: boolean;
  inputRef?: Ref<HTMLInputElement>;
};

/** Search field with instant results. Used by /search and the mobile dialog. */
export function SearchPanel({
  series,
  initialQuery = "",
  onQueryChange,
  active = true,
  inputRef,
}: SearchPanelProps) {
  const inputId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [limit, setLimit] = useState(STEP);
  const [items, setItems] = useState<SearchItem[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!active || items) return;
    let current = true;
    loadIndex().then(
      (loaded) => {
        if (!current) return;
        setItems(loaded);
        setFailed(false);
      },
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [active, items]);

  const term = useDeferredValue(query.trim());
  const results = useMemo(
    () => (items ? searchProducts(items, term) : []),
    [items, term],
  );

  const change = (value: string) => {
    setQuery(value);
    setLimit(STEP);
    onQueryChange?.(value);
  };

  let status = "";
  if (failed) status = "Search could not load. Please browse by series.";
  else if (term && !items) status = "Searching…";
  else if (term && results.length === 0)
    status = `No models match “${term}”. Try a code such as GHD-1912, a series or a type.`;
  else if (term)
    status = `${results.length} ${results.length === 1 ? "model" : "models"} for “${term}”`;

  return (
    <div>
      <form
        ref={formRef}
        role="search"
        onSubmit={(event) => {
          // Results are already there: just put the phone keyboard away.
          event.preventDefault();
          formRef.current?.querySelector("input")?.blur();
        }}
        className="relative"
      >
        <label htmlFor={inputId} className="sr-only">
          Search by code, series or type
        </label>
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-cog-500"
        />
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Code, series or type"
          value={query}
          onChange={(event) => change(event.target.value)}
          className={cn(controlClasses, "h-15 rounded-pill pr-15 pl-13")}
        />
        {query && (
          <IconButton
            label="Clear search"
            icon={<X aria-hidden />}
            onClick={() => {
              change("");
              formRef.current?.querySelector("input")?.focus();
            }}
            className="absolute top-1.5 right-1.5 border-transparent"
          />
        )}
      </form>

      <p
        role="status"
        className={cn("text-small text-muted", status && "mt-5")}
      >
        {status}
      </p>

      {results.length > 0 ? (
        <>
          <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {results.slice(0, limit).map((item, i) => (
              <li key={item.code}>
                <ProductCard
                  product={{ ...item, type: `${item.group} · ${item.type}` }}
                  alt={i % 2 === 1}
                />
              </li>
            ))}
          </ul>
          {results.length > limit && (
            <div className="mt-8 flex justify-center">
              <Button
                variant="outline"
                onClick={() => setLimit((current) => current + STEP)}
              >
                Show more models
              </Button>
            </div>
          )}
        </>
      ) : (
        <nav aria-label="Browse by series" className="mt-8">
          <h2 className="font-serif text-h3 text-esp-950">Browse by series</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {series.map(({ slug, name }) => (
              <li key={slug}>
                <Link
                  href={`/collections/${slug}`}
                  className="inline-flex h-12 items-center rounded-pill border border-line px-5 text-ui transition-colors hover:border-ink"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
