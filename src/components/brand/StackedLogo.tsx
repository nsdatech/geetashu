import { cn } from "@/lib/cn";
import { Mark } from "./Logo";
import { stackedPaths } from "./logo-paths";

/**
 * Square logo with the tagline, on light backgrounds. Separate from <Logo>
 * because its outlines are large and the header would ship them to every visitor.
 */
export function StackedLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 210 190"
      role="img"
      aria-label="Gee Tashu Furniture"
      className={cn("block h-48 w-auto shrink-0", className)}
    >
      <Mark light={false} transform="translate(62.333 3.333) scale(1.3333)" />
      <path d={stackedPaths.name} className="fill-logo-espresso" />
      <path d={stackedPaths.furniture} className="fill-cog-500" />
      <path d="M45 162H165" strokeWidth="0.8" className="stroke-cog-500" />
      <path d={stackedPaths.tagline} className="fill-logo-umber" />
    </svg>
  );
}
