import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SmartLink, type SmartLinkProps } from "./SmartLink";

export type ButtonVariant = "cognac" | "espresso" | "ghost-light" | "outline";

const variants: Record<ButtonVariant, string> = {
  cognac: "bg-cog-500 text-paper hover:bg-cog-700",
  espresso: "bg-esp-950 text-on-dark hover:bg-esp-700",
  "ghost-light":
    "border border-on-dark/35 text-on-dark hover:border-on-dark/70 hover:bg-on-dark/10",
  outline:
    "border border-ink text-ink hover:border-esp-950 hover:bg-esp-950 hover:text-on-dark",
};

type ButtonStyleProps = {
  variant?: ButtonVariant;
  /** `sm` is 48px at every width (header); `md` grows to 52px on desktop. */
  size?: "sm" | "md";
  /** Icons are sized here; pass a bare lucide element. */
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

type ButtonProps = ButtonStyleProps &
  (
    | (SmartLinkProps & { href: string })
    | (ComponentProps<"button"> & { href?: undefined })
  );

export function Button({
  variant = "cognac",
  size = "md",
  iconLeft,
  iconRight,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex h-12 items-center justify-center gap-2.5 rounded-pill px-6 text-ui font-medium whitespace-nowrap transition-colors duration-200",
    "disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4.5 [&_svg]:shrink-0",
    size === "md" && "md:h-13 md:px-6.5",
    variants[variant],
    className,
  );
  const content = (
    <>
      {iconLeft}
      {children}
      {iconRight}
    </>
  );

  if (props.href !== undefined) {
    return (
      <SmartLink {...props} className={classes}>
        {content}
      </SmartLink>
    );
  }
  return (
    <button type="button" {...props} className={classes}>
      {content}
    </button>
  );
}
