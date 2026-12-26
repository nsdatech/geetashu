"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import GSAP from here, never from "gsap", so the plugins are registered once.
gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Wrap every animation in `gsap.matchMedia().add(MOTION_OK, …)`. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** `clamp` keeps the start reachable for elements at the very end of a page. */
export const REVEAL_START = "clamp(top 88%)";

/**
 * True when the element is already on screen (or scrolled past) as the page
 * becomes interactive. Hiding it then would make painted content blink.
 */
export function isAlreadySeen(element: Element) {
  return element.getBoundingClientRect().top < window.innerHeight;
}

export { gsap, ScrollTrigger, useGSAP };
