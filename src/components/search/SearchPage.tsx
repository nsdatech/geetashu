"use client";

import { useSearchParams } from "next/navigation";
import type { NavSeries } from "@/lib/site";
import { SearchPanel } from "./SearchPanel";

/** Keeps the query in the URL, so results can be shared and survive a reload. */
export function SearchPage({
  series,
}: {
  series: Pick<NavSeries, "slug" | "name">[];
}) {
  const initialQuery = useSearchParams().get("q") ?? "";

  return (
    <SearchPanel
      series={series}
      initialQuery={initialQuery}
      onQueryChange={(query) => {
        const q = query.trim();
        window.history.replaceState(
          null,
          "",
          q ? `/search?q=${encodeURIComponent(q)}` : "/search",
        );
      }}
    />
  );
}
