"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { clampQty, MAX_QTY } from "@/lib/quote-store";

const buttonClasses =
  "flex size-12 shrink-0 items-center justify-center rounded-pill transition-colors hover:bg-stone disabled:pointer-events-none disabled:opacity-35 [&_svg]:size-4";

/** Minus, number, plus. The number can be typed; it is corrected on blur. */
export function QuantityStepper({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (qty: number) => void;
  /** Names the control, e.g. "Quantity of GHD-1912". */
  label: string;
}) {
  // What is being typed, so the field can be empty for a moment.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex shrink-0 items-center rounded-pill border border-line bg-paper p-px"
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(clampQty(value - 1))}
        className={buttonClasses}
      >
        <Minus aria-hidden />
      </button>
      <input
        aria-label={label}
        inputMode="numeric"
        maxLength={4}
        value={draft ?? value}
        onChange={(event) => {
          const digits = event.target.value.replace(/\D/g, "");
          setDraft(digits);
          if (Number(digits) >= 1) onChange(clampQty(Number(digits)));
        }}
        onBlur={() => setDraft(null)}
        className="h-12 w-11 bg-transparent text-center text-body tabular-nums"
      />
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= MAX_QTY}
        onClick={() => onChange(clampQty(value + 1))}
        className={buttonClasses}
      >
        <Plus aria-hidden />
      </button>
    </div>
  );
}
