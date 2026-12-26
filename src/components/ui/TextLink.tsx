import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { SmartLink, type SmartLinkProps } from "./SmartLink";

type TextLinkProps = SmartLinkProps & { tone?: "light" | "dark" };

/** Underlined link with an arrow. The hit area is 48px, the underline hugs the text. */
export function TextLink({
  tone = "light",
  className,
  children,
  ...props
}: TextLinkProps) {
  return (
    <SmartLink
      {...props}
      className={cn(
        "group inline-flex min-h-12 items-center text-ui font-medium whitespace-nowrap",
        tone === "dark" ? "text-cog-100" : "text-ink",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 border-b border-current pb-1">
        {children}
        <ArrowRight
          aria-hidden
          className="size-4.5 transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </SmartLink>
  );
}
