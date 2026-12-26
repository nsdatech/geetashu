import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SmartLink } from "@/components/ui/SmartLink";
import { instagramHref, telHref } from "@/lib/contact";
import {
  companyLinks,
  type NavSeries,
  type NavSpace,
  type ShellSettings,
} from "@/lib/site";

type FooterProps = {
  series: NavSeries[];
  spaces: NavSpace[];
  settings: ShellSettings;
};

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClasses =
  "inline-flex min-h-12 items-center transition-colors hover:text-on-dark md:min-h-9";

export async function Footer({ series, spaces, settings }: FooterProps) {
  const year = await getYear();

  return (
    // The bottom padding keeps the last line clear of the MobileActionBar.
    <footer className="bg-esp-950 pb-(--action-bar-height) text-ui text-on-dark-muted md:pb-0">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 pb-8 md:grid-cols-4 md:gap-10 md:pt-20 md:pb-15 xl:grid-cols-[1.5fr_repeat(3,1fr)_1.3fr]">
          <div className="col-span-2 md:col-span-4 xl:col-span-1">
            <Logo variant="light" className="h-11.5" />
            <p className="mt-6 max-w-80 font-serif text-[1.75rem] leading-[1.2] font-light text-on-dark">
              The perfect sitting system, for every space.
            </p>
          </div>

          <LinkColumn
            title="Collections"
            links={[
              ...series.map((item) => ({
                href: `/collections/${item.slug}`,
                label: item.name,
              })),
              { href: "/collections", label: "All collections" },
            ]}
          />
          <LinkColumn
            title="Spaces"
            links={spaces.map((space) => ({
              href: `/spaces/${space.slug}`,
              label: space.name,
            }))}
          />
          <LinkColumn title="Company" links={companyLinks} />

          <div>
            <ColumnTitle>Contact</ColumnTitle>
            <address className="not-italic">
              <p className="mb-2 leading-relaxed">
                {settings.address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <ul>
                {settings.phones.map((phone) => (
                  <li key={phone}>
                    <SmartLink href={telHref(phone)} className={linkClasses}>
                      {phone}
                    </SmartLink>
                  </li>
                ))}
                <li>
                  <SmartLink
                    href={instagramHref(settings.instagram)}
                    className={linkClasses}
                  >
                    @{settings.instagram}
                  </SmartLink>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-1 border-t border-on-dark/10 py-4 text-small md:flex-row md:items-center md:justify-between">
          <p>© {year} Gee Tashu Furniture. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy-policy" className={linkClasses}>
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClasses}>
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function ColumnTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-3 text-[0.875rem] font-medium tracking-[0.12em] text-on-dark uppercase">
      {children}
    </h2>
  );
}

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title}>
      <ColumnTitle>{title}</ColumnTitle>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClasses}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
