import Link from "next/link";
import { cn } from "@/lib/cn";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";
import { JsonLd } from "./JsonLd";

/** Trail with its JSON-LD. "Home" is added here; the last item is this page. */
export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: Crumb[];
  tone?: "light" | "dark";
}) {
  const crumbs = [{ label: "Home", href: "/" }, ...items];

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "text-small",
        tone === "dark" ? "text-on-dark-muted" : "text-ink/75",
      )}
    >
      <ol className="flex flex-wrap items-center">
        {crumbs.map(({ label, href }, i) => (
          <li key={href} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="px-2 opacity-60">
                /
              </span>
            )}
            {i === crumbs.length - 1 ? (
              <span
                aria-current="page"
                className={cn(
                  "inline-flex min-h-12 items-center",
                  tone === "dark" ? "text-on-dark" : "text-ink",
                )}
              >
                {label}
              </span>
            ) : (
              <Link
                href={href}
                className="inline-flex min-h-12 items-center underline-offset-4 hover:underline"
              >
                {label}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </nav>
  );
}
