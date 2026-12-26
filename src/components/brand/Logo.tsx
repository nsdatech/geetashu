import { cn } from "@/lib/cn";
import { chairPath, horizontalPaths, stackedPaths } from "./logo-paths";

export type LogoVariant = "dark" | "light" | "stacked" | "mark" | "mark-light";

type LogoProps = {
  /** `dark` and `mark` go on light backgrounds, `light` and `mark-light` on espresso. */
  variant?: LogoVariant;
  /** Set a height; the width follows. Minimum: 120px wide, or 24px for the mark. */
  className?: string;
  /** Hide from assistive tech when a parent link already carries the name. */
  decorative?: boolean;
};

const viewBox: Record<LogoVariant, string> = {
  dark: "0 0 306 72",
  light: "0 0 306 72",
  stacked: "0 0 210 190",
  mark: "0 0 64 64",
  "mark-light": "0 0 64 64",
};

const ink = "transition-colors duration-300";

export function Logo({
  variant = "dark",
  className,
  decorative = false,
}: LogoProps) {
  const light = variant === "light" || variant === "mark-light";

  return (
    <svg
      viewBox={viewBox[variant]}
      className={cn("block h-11 w-auto shrink-0", className)}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": "Gee Tashu Furniture" })}
    >
      {variant === "stacked" ? (
        <>
          <Mark light={false} transform="translate(62.333 3.333) scale(1.3333)" />
          <path d={stackedPaths.name} className="fill-logo-espresso" />
          <path d={stackedPaths.furniture} className="fill-cog-500" />
          <path
            d="M45 162H165"
            strokeWidth="0.8"
            className="stroke-cog-500"
          />
          <path d={stackedPaths.tagline} className="fill-logo-umber" />
        </>
      ) : variant === "mark" || variant === "mark-light" ? (
        <Mark light={light} />
      ) : (
        <>
          <Mark light={light} transform="translate(2 4)" />
          <path
            d={horizontalPaths.name}
            className={cn(
              ink,
              light ? "fill-logo-cream" : "fill-logo-espresso",
            )}
          />
          <path
            d={horizontalPaths.furniture}
            className={cn(ink, light ? "fill-logo-tan" : "fill-cog-500")}
          />
        </>
      )}
    </svg>
  );
}

function Mark({ light, transform }: { light: boolean; transform?: string }) {
  return (
    <g transform={transform}>
      <circle
        cx="32"
        cy="32"
        r="30"
        className={cn(ink, light ? "fill-logo-cream" : "fill-logo-espresso")}
      />
      <path
        d={chairPath}
        fill="none"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(ink, light ? "stroke-logo-espresso" : "stroke-cog-500")}
      />
    </g>
  );
}
