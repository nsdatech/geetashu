"use client";

import { ChevronDown, Menu, Phone, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { SmartLink } from "@/components/ui/SmartLink";
import { instagramHref, telHref } from "@/lib/contact";
import {
  navLinks,
  type NavSeries,
  type NavSpace,
  type ShellSettings,
} from "@/lib/site";
import { Thumb } from "./Thumb";

type MobileNavProps = {
  series: NavSeries[];
  spaces: NavSpace[];
  settings: ShellSettings;
  /** Tone of the menu button, which sits in the header. */
  tone: "light" | "dark";
};

/**
 * Full-screen drawer. A native modal <dialog> makes the page behind it inert,
 * keeps focus inside, closes on Esc and returns focus to the menu button.
 */
export function MobileNav({ series, spaces, settings, tone }: MobileNavProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // The drawer has no close button above `lg`, so never leave it open there.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => desktop.matches && dialogRef.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <>
      <IconButton
        tone={tone}
        label="Open menu"
        icon={<Menu aria-hidden />}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="lg:hidden"
      />
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if ((event.target as Element).closest("a"))
            event.currentTarget.close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-paper text-ink transition-opacity duration-200 open:flex open:flex-col starting:open:opacity-0"
      >
        <h2 id={titleId} className="sr-only">
          Menu
        </h2>
        <div className="wrap flex h-17 shrink-0 items-center justify-between">
          <Link href="/" aria-label="Gee Tashu Furniture, home">
            <Logo decorative className="h-9" />
          </Link>
          <IconButton
            label="Close menu"
            icon={<X aria-hidden />}
            onClick={() => dialogRef.current?.close()}
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto border-t border-line">
          <nav aria-label="Mobile" className="wrap pb-8">
            <Group label="Collections">
              <ul className="grid grid-cols-2 gap-2 pb-3">
                {series.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/collections/${item.slug}`}
                      className="block h-full rounded-card bg-sand p-2 pb-3"
                    >
                      <Thumb
                        src={item.image}
                        sizes="(min-width: 768px) 45vw, 42vw"
                        className="mb-2 h-28 w-full rounded-input"
                      />
                      <span className="block px-1.5 font-serif text-[1.125rem] leading-tight">
                        {item.name}
                      </span>
                      <span className="block px-1.5 text-small leading-snug text-muted">
                        {item.positioning}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <SubLink href="/collections">View all collections</SubLink>
            </Group>
            <Group label="Spaces">
              <ul>
                {spaces.map((space) => (
                  <li key={space.slug}>
                    <SubLink href={`/spaces/${space.slug}`}>
                      {space.name}
                    </SubLink>
                  </li>
                ))}
                <li>
                  <SubLink href="/spaces">All spaces</SubLink>
                </li>
              </ul>
            </Group>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    className="flex min-h-16 items-center font-serif text-[1.5rem]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="border-b border-line">
                <Link
                  href="/search"
                  className="flex min-h-16 items-center justify-between font-serif text-[1.5rem]"
                >
                  Search
                  <Search aria-hidden className="size-5 text-cog-500" />
                </Link>
              </li>
            </ul>

            <ul className="mt-6">
              {settings.phones.map((phone) => (
                <li key={phone}>
                  <SmartLink
                    href={telHref(phone)}
                    className="inline-flex min-h-12 items-center gap-3"
                  >
                    <Phone aria-hidden className="size-4.5 text-cog-500" />
                    {phone}
                  </SmartLink>
                </li>
              ))}
              <li>
                <SmartLink
                  href={instagramHref(settings.instagram)}
                  className="inline-flex min-h-12 items-center gap-3"
                >
                  <InstagramIcon className="size-4.5 text-cog-500" />@
                  {settings.instagram}
                </SmartLink>
              </li>
            </ul>
          </nav>
        </div>

        <div className="shrink-0 border-t border-line pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <div className="wrap">
            <Button href="/quote" variant="espresso" className="w-full">
              Get a quote
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between font-serif text-[1.5rem] [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown
          aria-hidden
          className="size-5 text-cog-500 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}

function SubLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="flex min-h-12 items-center text-body">
      {children}
    </Link>
  );
}
