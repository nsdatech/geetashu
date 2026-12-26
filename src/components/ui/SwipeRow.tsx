import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

/**
 * Edge-to-edge snap row below `lg`, a grid from `lg` (pass the columns in
 * `className`). Children are <li>s using `swipeItem` plus a width.
 */
export function SwipeRow({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <Reveal
      as="ul"
      stagger
      className={cn(
        // py-1 leaves room for focus rings inside the scroller.
        "-mx-5 -my-1 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto overflow-y-hidden px-5 py-1 md:-mx-6 md:scroll-px-6 md:px-6",
        "lg:m-0 lg:grid lg:overflow-visible lg:p-0",
        className,
      )}
    >
      {children}
    </Reveal>
  );
}

export const swipeItem = "shrink-0 snap-start lg:w-auto";
