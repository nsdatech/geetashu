import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SmartLink, type SmartLinkProps } from "./SmartLink";

type IconButtonStyleProps = {
  /** Read by screen readers; the icon itself is hidden. */
  label: string;
  icon: ReactNode;
  /** `light` = outline on light, `dark` = outline on espresso, `solid` = paper disc on stone. */
  tone?: "light" | "dark" | "solid";
  /** Small count bubble, hidden at 0. Include the number in `label` too. */
  count?: number;
};

type IconButtonProps = IconButtonStyleProps &
  (
    | Omit<SmartLinkProps, "children">
    | (Omit<ComponentProps<"button">, "children"> & { href?: undefined })
  );

const tones = {
  light: "border border-line text-ink hover:border-ink",
  dark: "border border-on-dark/20 text-on-dark hover:border-on-dark/60",
  solid: "bg-paper text-ink hover:bg-esp-950 hover:text-on-dark",
};

export function IconButton({
  label,
  icon,
  tone = "light",
  count = 0,
  className,
  ...props
}: IconButtonProps) {
  const classes = cn(
    "relative inline-flex size-12 shrink-0 items-center justify-center rounded-pill transition-colors duration-200 [&_svg]:size-4.5",
    tones[tone],
    className,
  );
  const content = (
    <>
      {icon}
      {count > 0 && (
        <span
          aria-hidden
          className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-pill bg-cog-700 px-1 text-[11px] leading-none font-semibold text-paper"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </>
  );

  if (props.href !== undefined) {
    return (
      <SmartLink {...props} aria-label={label} className={classes}>
        {content}
      </SmartLink>
    );
  }
  return (
    <button type="button" {...props} aria-label={label} className={classes}>
      {content}
    </button>
  );
}
