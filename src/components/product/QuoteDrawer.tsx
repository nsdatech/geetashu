"use client";

import { ArrowRight, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { onQuoteDrawerOpen, useQuoteItems } from "@/lib/quote-store";
import { QuoteItems } from "./QuoteItems";

/**
 * Quote list panel: bottom sheet on phones, right drawer from `md`. Opened with
 * openQuoteDrawer(). The native modal keeps focus inside and closes on Esc.
 */
export function QuoteDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const items = useQuoteItems();

  useEffect(
    () =>
      onQuoteDrawerOpen(() => {
        if (!dialogRef.current?.open) dialogRef.current?.showModal();
        setOpen(true);
      }),
    [],
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => setOpen(false)}
      onClick={(event) => {
        // The content fills the dialog, so a click on it is on the backdrop.
        if (
          event.target === event.currentTarget ||
          (event.target as Element).closest("a")
        )
          event.currentTarget.close();
      }}
      className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[88dvh] w-full max-w-none overflow-hidden rounded-t-panel bg-paper text-ink transition-transform duration-300 ease-soft backdrop:bg-esp-950/60 md:inset-y-0 md:right-0 md:left-auto md:h-dvh md:max-h-none md:w-115 md:rounded-none starting:open:translate-y-full md:starting:open:translate-x-full md:starting:open:translate-y-0"
    >
      {open && (
        <div className="flex max-h-[88dvh] flex-col md:h-full md:max-h-none">
          <div className="flex shrink-0 items-center justify-between py-3 pr-3 pl-5 md:pt-5 md:pr-5 md:pl-7">
            <h2 id={titleId} className="font-serif text-[1.5rem] text-esp-950">
              Your quote list
            </h2>
            <IconButton
              label="Close quote list"
              icon={<X aria-hidden />}
              onClick={() => dialogRef.current?.close()}
            />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 md:px-7">
            <QuoteItems
              items={items}
              empty={
                <p className="border-t border-line py-8 text-muted">
                  No models yet. Use “Add to quote” on any product and it will
                  appear here.
                </p>
              }
            />
          </div>
          <div className="shrink-0 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:px-7 md:pb-7">
            {items?.length ? (
              <Button
                href="/quote"
                iconRight={<ArrowRight aria-hidden />}
                className="w-full"
              >
                Request quote
              </Button>
            ) : (
              <Button
                href="/collections"
                variant="espresso"
                iconRight={<ArrowRight aria-hidden />}
                className="w-full"
              >
                Explore collections
              </Button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
