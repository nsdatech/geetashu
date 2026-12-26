"use client";

import { useRef, type ReactNode } from "react";
import { isAlreadySeen, REVEAL_START, useMotion } from "./useMotion";

type RevealProps = {
  children: ReactNode;
  as?: "div" | "section" | "ul" | "ol" | "li";
  className?: string;
  /** Animate the direct children one after another (card grids). */
  stagger?: boolean;
  /** Seconds. */
  delay?: number;
};

/**
 * Fades content up the first time it scrolls into view. The hidden state is set
 * from JS only, so without JS, or with reduced motion, content is simply there.
 *
 * Avoid CSS transitions on transform or opacity on the animated elements
 * themselves; put hover effects on something inside them.
 */
export function Reveal({
  children,
  as,
  className,
  stagger = false,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Every allowed tag takes the same props; one type keeps the ref simple.
  const Tag = (as ?? "div") as "div";

  useMotion(ref, (gsap, element) => {
    if (isAlreadySeen(element)) return;
    gsap.fromTo(
      stagger ? Array.from(element.children) : element,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay,
        ease: "power3.out",
        stagger: stagger ? 0.06 : 0,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: element, start: REVEAL_START, once: true },
      },
    );
  });

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
