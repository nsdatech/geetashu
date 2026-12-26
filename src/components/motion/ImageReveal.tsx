"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gsap, isAlreadySeen, MOTION_OK, REVEAL_START, useGSAP } from "./gsap";

type ImageRevealProps = {
  children: ReactNode;
  /** Give it a size and a radius; the clip follows the element's own radius. */
  className?: string;
};

/**
 * Opens a photo panel from an inset clip to its full size, once, on scroll.
 * The starting clip leaves most of the photo exposed on purpose: browsers do not
 * load lazy images that are clipped away completely.
 */
export function ImageReveal({ children, className }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        if (isAlreadySeen(element)) return;
        const radius = getComputedStyle(element).borderTopLeftRadius;
        gsap.fromTo(
          element,
          { clipPath: `inset(14% 9% 14% 9% round ${radius})` },
          {
            clipPath: `inset(0% 0% 0% 0% round ${radius})`,
            duration: 1.2,
            ease: "power3.out",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: element,
              start: REVEAL_START,
              once: true,
            },
          },
        );
      });
      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {children}
    </div>
  );
}
