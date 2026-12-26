"use client";

import { Check, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import { addToQuote, openQuoteDrawer, useQuoteQty } from "@/lib/quote-store";

const FAILED =
  "Could not save this to your quote list. Please call us instead.";

/** Round "+" on product cards: adds one, then shows a tick. */
export function AddToQuoteIcon({ code }: { code: string }) {
  const qty = useQuoteQty(code);
  const [message, setMessage] = useState("");

  return (
    <>
      <IconButton
        tone="solid"
        label={
          qty > 0
            ? `Add another ${code}, ${qty} in your quote list`
            : `Add ${code} to quote`
        }
        icon={qty > 0 ? <Check aria-hidden /> : <Plus aria-hidden />}
        onClick={() =>
          setMessage(addToQuote(code) ? `${code} added to quote list` : FAILED)
        }
        className={cn(qty > 0 && "bg-esp-950 text-on-dark")}
      />
      <span role="status" className="sr-only">
        {message}
      </span>
    </>
  );
}

/** Quantity and "Add to quote" on the product page. */
export function AddToQuotePanel({ code }: { code: string }) {
  const [qty, setQty] = useState(1);
  const [failed, setFailed] = useState(false);
  const listed = useQuoteQty(code);

  return (
    <div>
      <div className="flex gap-3">
        <QuantityStepper
          value={qty}
          onChange={setQty}
          label={`Quantity of ${code}`}
        />
        <Button
          iconLeft={<ShoppingBag aria-hidden />}
          onClick={() => {
            const added = addToQuote(code, qty);
            setFailed(!added);
            if (!added) return;
            setQty(1);
            openQuoteDrawer();
          }}
          className="h-13 flex-1 px-3"
        >
          Add to quote
        </Button>
      </div>
      <div role="status" className="text-small">
        {failed ? (
          <p className="mt-3 text-danger">{FAILED}</p>
        ) : (
          listed > 0 && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4">
              <p className="inline-flex items-center gap-2">
                <Check aria-hidden className="size-4 text-cog-700" />
                {listed} × {code} in your quote list
              </p>
              <TextLink href="/quote" className="text-small">
                View quote list
              </TextLink>
            </div>
          )
        )}
      </div>
    </div>
  );
}
