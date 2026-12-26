"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { useMotion } from "./useMotion";

/** Past this, the server-rendered hero has been on screen too long to hide again. */
const MAX_PAINTED_MS = 700;

const noSubscription = () => () => {};

/** True only while React is taking over server-rendered HTML. */
function useIsHydrating() {
  return useSyncExternalStore(
    noSubscription,
    () => false,
    () => true,
  );
}

function paintedTooLongAgo() {
  const paint = performance.getEntriesByName("first-contentful-paint")[0];
  return Boolean(paint) && performance.now() - paint.startTime > MAX_PAINTED_MS;
}

/**
 * Hero entrance. Children opt in with data-hero="image" | "line" | "tag".
 * On a slow connection the hero is already painted when GSAP arrives; the intro
 * is skipped then, because hiding visible content would look like a glitch.
 */
export function HeroIntro({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const hydrating = useIsHydrating();
  const hydratedOnMount = useRef(hydrating);

  useMotion(ref, (gsap) => {
    if (hydratedOnMount.current && paintedTooLongAgo()) return;

    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from("[data-hero=image]", {
        opacity: 0,
        scale: 1.06,
        duration: 1.6,
        clearProps: "transform,opacity",
      })
      .from(
        "[data-hero=line]",
        {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          clearProps: "transform,opacity",
        },
        0,
      )
      .from(
        "[data-hero=tag]",
        { opacity: 0, duration: 0.8, clearProps: "opacity" },
        0.8,
      );
  });

  return (
    <section ref={ref} aria-labelledby="hero-title" className={className}>
      {children}
    </section>
  );
}
