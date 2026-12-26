"use client";

import { useEffectEvent, useLayoutEffect, type RefObject } from "react";

type Gsap = typeof import("./gsap").gsap;

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** `clamp` keeps the start reachable for elements at the very end of a page. */
export const REVEAL_START = "clamp(top 88%)";

/**
 * True when the element is already on screen (or scrolled past) as the page
 * becomes interactive. Hiding it then would make painted content blink.
 */
export function isAlreadySeen(element: Element) {
  return element.getBoundingClientRect().top < window.innerHeight;
}

/**
 * Runs a GSAP setup once for an element, and reverts it on unmount. Selector
 * strings in `setup` only match inside the element.
 *
 * GSAP (45 KB) is loaded after hydration, so it never delays the first load.
 * With reduced motion it is not loaded at all and content is simply there.
 */
export function useMotion<E extends HTMLElement>(
  ref: RefObject<E | null>,
  setup: (gsap: Gsap, element: E) => void,
) {
  const runSetup = useEffectEvent(setup);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !window.matchMedia(MOTION_OK).matches) return;

    let cancelled = false;
    let revert = () => {};
    import("./gsap")
      .then(({ gsap }) => {
        if (cancelled) return;
        const media = gsap.matchMedia(element);
        // matchMedia also undoes everything if the preference changes later.
        media.add(MOTION_OK, () => runSetup(gsap, element));
        revert = () => media.revert();
      })
      // Offline or blocked: the page works the same without animation.
      .catch(() => {});

    return () => {
      cancelled = true;
      revert();
    };
  }, [ref]);
}
