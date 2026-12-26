"use client";

import { Search, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { IconButton } from "@/components/ui/IconButton";
import type { NavSeries } from "@/lib/site";
import { SearchPanel } from "./SearchPanel";

/** Header search below `md`: opens full screen. From `md` the header links to /search. */
export function SearchDialog({
  series,
  tone,
}: {
  series: NavSeries[];
  /** Tone of the button, which sits in the header. */
  tone: "light" | "dark";
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const titleId = useId();

  return (
    <>
      <IconButton
        tone={tone}
        label="Search"
        icon={<Search aria-hidden />}
        aria-haspopup="dialog"
        onClick={() => {
          dialogRef.current?.showModal();
          // Inside the tap, or iOS will not open the keyboard.
          inputRef.current?.focus();
          setOpen(true);
        }}
        className="md:hidden"
      />
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if ((event.target as Element).closest("a"))
            event.currentTarget.close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-paper text-ink transition-opacity duration-200 open:flex open:flex-col starting:open:opacity-0"
      >
        <div className="wrap flex h-17 shrink-0 items-center justify-between">
          <h2 id={titleId} className="font-serif text-[1.5rem] text-esp-950">
            Search
          </h2>
          <IconButton
            label="Close search"
            icon={<X aria-hidden />}
            onClick={() => dialogRef.current?.close()}
          />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto border-t border-line">
          <div className="wrap pt-5 pb-[calc(2rem+env(safe-area-inset-bottom))]">
            <SearchPanel series={series} active={open} inputRef={inputRef} />
          </div>
        </div>
      </dialog>
    </>
  );
}
