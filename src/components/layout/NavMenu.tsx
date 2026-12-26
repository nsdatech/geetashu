"use client";

import { ChevronDown } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

type NavMenuProps = {
  label: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Positions the panel; the header is the containing block. */
  panelClassName?: string;
  children: ReactNode;
};

/**
 * Disclosure menu for the desktop nav. Opens on hover with a mouse, on click or
 * Enter otherwise. Closes on Esc (focus returns to the button), when focus
 * leaves, and when a link inside is followed.
 */
export function NavMenu({
  label,
  open,
  onOpenChange,
  panelClassName,
  children,
}: NavMenuProps) {
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // A click right after a hover-open means "open", not "toggle it shut".
  const openedByHover = useRef(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) {
        buttonRef.current?.focus();
      }
      onOpenChange(false);
    };
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) onOpenChange(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, onOpenChange]);

  const hover = (event: PointerEvent, next: boolean) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => {
        openedByHover.current = next;
        onOpenChange(next);
      },
      next ? 100 : 180,
    );
  };

  return (
    <div
      ref={rootRef}
      // Full header height, so the mouse can reach the panel without a gap.
      className="flex h-22 items-center"
      onPointerEnter={(event) => hover(event, true)}
      onPointerLeave={(event) => hover(event, false)}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) onOpenChange(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          clearTimeout(timer.current);
          onOpenChange(openedByHover.current ? true : !open);
          openedByHover.current = false;
        }}
        className="inline-flex h-12 items-center gap-1.5"
      >
        {label}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-3.5 opacity-60 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      <div
        id={panelId}
        hidden={!open}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) {
            clearTimeout(timer.current);
            onOpenChange(false);
          }
        }}
        className={cn(
          "absolute top-full border-line bg-paper text-ink transition-opacity duration-200 starting:opacity-0",
          panelClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
