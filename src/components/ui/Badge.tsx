import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  stone: "bg-stone text-ink",
  outline: "border border-line text-ink",
  espresso: "bg-esp-950 text-on-dark",
};

type BadgeProps = {
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
};

export function Badge({ tone = "stone", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-pill px-3 text-small font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
