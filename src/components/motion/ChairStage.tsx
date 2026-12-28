"use client";

import { Pause, Play, Rotate3d } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ChairControls } from "./chair3d";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Swaps the hero photo (children) for a live 3D chair that turns, can be
 * dragged, and comes apart on scroll. The photo is what paints first, and it
 * stays when motion is reduced, data saving is on, or WebGL is not available.
 */
export function ChairStage({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controls = useRef<ChairControls | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia(MOTION_OK);
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    const update = () => setAllowed(motion.matches && !connection?.saveData);
    // Wait until the page has loaded and is idle, so the photo paints first.
    let idle = 0;
    let timer = 0;
    const start = () => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(update, { timeout: 2000 });
      } else {
        timer = globalThis.setTimeout(update, 300) as unknown as number;
      }
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    motion.addEventListener("change", update);
    return () => {
      window.removeEventListener("load", start);
      motion.removeEventListener("change", update);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!allowed) return;
    let cancelled = false;
    import("./chair3d")
      .then(({ mountChair }) => {
        if (cancelled || !canvasRef.current) return;
        controls.current = mountChair(canvasRef.current, () => setReady(false));
        setPlaying(true);
        setReady(true);
      })
      // No WebGL, or offline: the photo simply stays.
      .catch(() => {});
    return () => {
      cancelled = true;
      controls.current?.dispose();
      controls.current = null;
      setReady(false);
    };
  }, [allowed]);

  return (
    <>
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          ready && "opacity-0",
        )}
      >
        {children}
      </div>
      {allowed && (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={label}
          className={cn(
            "absolute inset-y-0 right-0 size-full cursor-grab touch-pan-y transition-opacity duration-700 select-none active:cursor-grabbing lg:max-w-[56vw]",
            !ready && "pointer-events-none opacity-0",
          )}
        />
      )}
      {ready && (
        <div className="absolute right-3 bottom-3 flex items-center gap-2 text-small text-on-dark-muted lg:right-8 lg:bottom-8">
          <span className="pointer-events-none hidden items-center gap-2 lg:flex">
            <Rotate3d aria-hidden className="size-4.5" />
            Drag to spin
          </span>
          <button
            type="button"
            aria-label={
              playing ? "Pause chair animation" : "Play chair animation"
            }
            onClick={() => {
              controls.current?.setPlaying(!playing);
              setPlaying(!playing);
            }}
            className="flex size-12 cursor-pointer items-center justify-center rounded-pill border border-on-dark/16 text-on-dark hover:border-on-dark/40"
          >
            {playing ? (
              <Pause aria-hidden className="size-4" />
            ) : (
              <Play aria-hidden className="size-4" />
            )}
          </button>
        </div>
      )}
    </>
  );
}
