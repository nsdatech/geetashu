"use client";

import { useLayoutEffect, useState } from "react";
import { QuoteItems } from "@/components/product/QuoteItems";
import { SectionHead } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { useQuoteItems } from "@/lib/quote-store";
import { QuoteForm } from "./QuoteForm";
import { QuoteSent, type SentQuote } from "./QuoteSent";

/** The /quote page: list, then form, then the success screen in their place. */
export function QuoteBuilder({
  phone,
  whatsapp,
}: {
  phone: string;
  whatsapp: string | null;
}) {
  const items = useQuoteItems();
  const [sent, setSent] = useState<SentQuote | null>(null);

  // Next keeps visited pages alive: show the list again on return.
  useLayoutEffect(() => () => setSent(null), []);

  if (sent)
    return (
      <div className="pt-8 lg:pt-14">
        <QuoteSent sent={sent} phone={phone} whatsapp={whatsapp} as="h1" />
      </div>
    );

  return (
    <>
      <SectionHead
        as="h1"
        title="Request a *quote*"
        lead="Set your quantities and tell us where to reach you. Our team will get back with options and pricing."
        className="mt-6 mb-8 lg:mt-10 lg:mb-12"
      />
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <section aria-labelledby="quote-list-title">
          <h2
            id="quote-list-title"
            className="mb-4 font-serif text-h3 text-esp-950"
          >
            Your quote list
          </h2>
          <QuoteItems
            items={items}
            empty={
              <div className="rounded-card bg-sand p-6">
                <p className="text-ink/80">
                  Your list is empty. Add models from the collections, or just
                  describe what you need in the form.
                </p>
                <TextLink href="/collections" className="mt-2">
                  Explore collections
                </TextLink>
              </div>
            }
          />
          {Boolean(items?.length) && (
            <TextLink href="/collections" className="mt-3">
              Add more models
            </TextLink>
          )}
        </section>
        <section
          aria-labelledby="quote-form-title"
          className="rounded-panel bg-sand p-5 pt-7 sm:p-7 lg:p-11"
        >
          <h2
            id="quote-form-title"
            className="mb-6 font-serif text-h3 text-esp-950"
          >
            Your details
          </h2>
          <QuoteForm
            phone={phone}
            whatsapp={whatsapp}
            source="quote-page"
            onSent={setSent}
          />
        </section>
      </div>
    </>
  );
}
