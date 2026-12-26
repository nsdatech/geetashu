"use client";

import { Check, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { telHref, whatsappHref } from "@/lib/contact";
import { quoteSentMessage } from "@/lib/enquiry";
import type { QuoteItem } from "@/lib/quote-items";

export type SentQuote = { number: number; items: QuoteItem[] };

/** Success screen. Only rendered once the server has saved the request. */
export function QuoteSent({
  sent: { number, items },
  phone,
  whatsapp,
  as: Heading,
}: {
  sent: SentQuote;
  phone: string;
  whatsapp: string | null;
  as: "h1" | "h3";
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const chat = whatsappHref(whatsapp, quoteSentMessage(number, items));

  // The form is gone: move focus, and the page, to the confirmation.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div>
      <span className="flex size-12 items-center justify-center rounded-pill bg-esp-950 text-on-dark">
        <Check aria-hidden className="size-5" />
      </span>
      <Heading
        ref={headingRef}
        tabIndex={-1}
        className="mt-5 font-serif text-[clamp(2.125rem,3.6vw,3.25rem)] leading-[1.05] font-light tracking-[-0.025em] text-balance text-esp-950 outline-none"
      >
        Thank you. We have your request.
      </Heading>
      <p className="mt-4 max-w-130 text-lead text-ink/80">
        Your quote request number is{" "}
        <strong className="font-semibold text-esp-950">#{number}</strong>. Our
        team will get back to you with options and pricing.
      </p>

      {items.length > 0 && (
        <ul className="mt-6 max-w-130 border-t border-line">
          {items.map(({ code, qty }) => (
            <li
              key={code}
              className="flex justify-between gap-4 border-b border-line py-3"
            >
              <span className="font-serif text-[1.125rem]">{code}</span>
              <span className="tabular-nums">× {qty}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {chat && (
          <Button href={chat} iconLeft={<MessageCircle aria-hidden />}>
            Continue on WhatsApp
          </Button>
        )}
        <Button
          href={telHref(phone)}
          variant="outline"
          iconLeft={<Phone aria-hidden />}
        >
          Call {phone}
        </Button>
      </div>
      <TextLink href="/collections" className="mt-3">
        Back to the collections
      </TextLink>
    </div>
  );
}
