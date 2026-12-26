import Link from "next/link";
import { TextLink } from "@/components/ui/TextLink";
import type { NavSeries, NavSpace } from "@/lib/site";
import { Thumb } from "./Thumb";

/** Collections panel: 5×2 grid of the seating series. */
export function SeriesMenu({ series }: { series: NavSeries[] }) {
  return (
    <div className="wrap py-8">
      <ul className="grid grid-cols-5 gap-x-4 gap-y-5">
        {series.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/collections/${item.slug}`}
              className="group flex items-center gap-3.5 rounded-thumb p-2 transition-colors hover:bg-sand"
            >
              <Thumb src={item.image} sizes="72px" className="h-20 w-18" />
              <span className="min-w-0">
                <span className="block font-serif text-[1.1875rem] leading-tight text-esp-950">
                  {item.name}
                </span>
                <span className="mt-0.5 block text-small leading-snug text-muted">
                  {item.positioning}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between gap-6 border-t border-line pt-4">
        <p className="text-small text-muted">
          Also: tables, school furniture, almirahs and visitor chairs.
        </p>
        <TextLink href="/collections">View all collections</TextLink>
      </div>
    </div>
  );
}

/** Spaces dropdown: a short list. */
export function SpacesMenu({ spaces }: { spaces: NavSpace[] }) {
  return (
    <div className="p-3">
      <ul>
        {spaces.map((space) => (
          <li key={space.slug}>
            <Link
              href={`/spaces/${space.slug}`}
              className="flex items-center gap-3.5 rounded-thumb p-2 transition-colors hover:bg-sand"
            >
              <Thumb src={space.image} sizes="48px" className="size-12" />
              <span>
                <span className="block text-ui leading-snug font-medium">
                  {space.name}
                </span>
                <span className="block text-small leading-snug text-muted">
                  {space.line}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-2 border-t border-line px-2 pt-2">
        <TextLink href="/spaces">All spaces</TextLink>
      </div>
    </div>
  );
}
