"use client";

import { Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Suspense, useCallback, useState, useSyncExternalStore } from "react";
import { Logo } from "@/components/brand/Logo";
import { QuoteDrawer } from "@/components/product/QuoteDrawer";
import { SearchDialog } from "@/components/search/SearchDialog";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/cn";
import { openQuoteDrawer, useQuoteCount } from "@/lib/quote-store";
import {
  navLinks,
  type NavSeries,
  type NavSpace,
  type ShellSettings,
} from "@/lib/site";
import { SeriesMenu, SpacesMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";
import { NavMenu } from "./NavMenu";

/**
 * First URL segments whose pages open with a dark hero (null is the home page).
 * There the header starts transparent and the hero slides underneath it, so the
 * hero needs top padding of at least the header height (68px, 88px from `lg`).
 */
const DARK_HERO_SEGMENTS: (string | null)[] = [null];

const SOLID_AFTER = 40;

type HeaderProps = {
  series: NavSeries[];
  spaces: NavSpace[];
  settings: ShellSettings;
  /** Never transparent, whatever the segment. */
  solid?: boolean;
};

/** The active segment is unknown while prerendering some dynamic routes. */
export function Header(props: HeaderProps) {
  return (
    <Suspense fallback={<HeaderBar {...props} segment={undefined} />}>
      <SegmentHeader {...props} />
    </Suspense>
  );
}

function SegmentHeader(props: HeaderProps) {
  return <HeaderBar {...props} segment={useSelectedLayoutSegment()} />;
}

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function useScrolled() {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SOLID_AFTER,
    () => false,
  );
}

function HeaderBar({
  series,
  spaces,
  settings,
  solid = false,
  segment,
}: HeaderProps & {
  /** First URL segment, null on the home page, undefined while unknown. */
  segment: string | null | undefined;
}) {
  const overlay =
    !solid && segment !== undefined && DARK_HERO_SEGMENTS.includes(segment);
  const scrolled = useScrolled();
  const quoteCount = useQuoteCount();
  const [menu, setMenu] = useState<"series" | "spaces" | null>(null);

  const setMenuOpen = useCallback(
    (name: "series" | "spaces", open: boolean) =>
      // Closing one menu must not close the other, which may just have opened.
      setMenu((current) => (open ? name : current === name ? null : current)),
    [],
  );
  const onSeriesChange = useCallback(
    (open: boolean) => setMenuOpen("series", open),
    [setMenuOpen],
  );
  const onSpacesChange = useCallback(
    (open: boolean) => setMenuOpen("spaces", open),
    [setMenuOpen],
  );

  const transparent = overlay && !scrolled && menu === null;
  const tone = transparent ? "dark" : "light";
  const linkClasses =
    "inline-flex h-12 items-center decoration-cog-500 decoration-1 underline-offset-8 hover:underline";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        overlay && "-mb-[69px] lg:-mb-[89px]",
        transparent
          ? "border-transparent text-on-dark"
          : "border-line bg-paper text-ink",
      )}
    >
      <div className="wrap flex h-17 items-center justify-between gap-3 lg:h-22">
        <Link
          href="/"
          aria-label="Gee Tashu Furniture, home"
          className="flex min-h-12 items-center"
        >
          <Logo
            decorative
            variant={transparent ? "light" : "dark"}
            className="h-9 lg:h-11.5"
          />
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-4.5 text-ui lg:flex xl:gap-8.5"
        >
          <NavMenu
            label="Collections"
            open={menu === "series"}
            onOpenChange={onSeriesChange}
            panelClassName="inset-x-0 border-y"
          >
            <SeriesMenu series={series} />
          </NavMenu>
          <NavMenu
            label="Spaces"
            open={menu === "spaces"}
            onOpenChange={onSpacesChange}
            panelClassName="-ml-6 w-88 rounded-b-card border"
          >
            <SpacesMenu spaces={spaces} />
          </NavMenu>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={linkClasses}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <SearchDialog series={series} tone={tone} />
          <IconButton
            tone={tone}
            href="/search"
            label="Search"
            icon={<Search aria-hidden />}
            className="hidden md:inline-flex"
          />
          <IconButton
            tone={tone}
            // The /quote page already shows the list.
            {...(segment === "quote"
              ? { href: "/quote" }
              : { onClick: openQuoteDrawer, "aria-haspopup": "dialog" })}
            label={
              quoteCount > 0
                ? `Quote list, ${quoteCount} ${quoteCount === 1 ? "model" : "models"}`
                : "Quote list, empty"
            }
            icon={<ShoppingBag aria-hidden />}
            count={quoteCount}
          />
          <Button href="/quote" size="sm" className="hidden md:inline-flex">
            Get a Quote
          </Button>
          <MobileNav
            series={series}
            spaces={spaces}
            settings={settings}
            tone={tone}
          />
        </div>
      </div>
      <QuoteDrawer />
    </header>
  );
}
