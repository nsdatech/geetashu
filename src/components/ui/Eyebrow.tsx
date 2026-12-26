import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type EyebrowProps = {
  tone?: "light" | "dark";
  className?: string;
  children: ReactNode;
};

export function Eyebrow({ tone = "light", className, children }: EyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-eyebrow uppercase before:h-px before:w-7 before:shrink-0 before:bg-current",
        tone === "dark" ? "text-cog-300" : "text-cog-700",
        className,
      )}
    >
      {children}
    </p>
  );
}
