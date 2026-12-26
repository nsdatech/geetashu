"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Loaded on demand by useMotion. Importing this file directly from a component
// would put GSAP back into the first load.
gsap.registerPlugin(ScrollTrigger);

export { gsap };
