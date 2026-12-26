"use client";

import { ArrowRight } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/Button";
import {
  ConsentCheckbox,
  Honeypot,
  honeypotValue,
  SendFailed,
} from "@/components/ui/FormParts";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { recallUtm, track } from "@/lib/analytics";
import { requirementOptions, timelineOptions } from "@/lib/enquiry";
import { lazyResolver, postForm, type SendError } from "@/lib/post-form";
import { clearQuote, useQuoteItems } from "@/lib/quote-store";
import type { QuoteRequestInput, quoteRequestSchema } from "@/lib/schemas";
import { QuoteSent, type SentQuote } from "./QuoteSent";

type Values = z.input<typeof quoteRequestSchema>;

const resolver = lazyResolver<Values, QuoteRequestInput>(
  (schemas) => schemas.quoteRequestSchema,
);

type QuoteFormProps = {
  phone: string;
  whatsapp: string | null;
  /** Where the form was filled in, for the sales team. */
  source: "home" | "quote-page";
  /** Takes over the success screen; otherwise it replaces the form. */
  onSent?: (sent: SentQuote) => void;
};

/** Quote request form. The visitor's quote list is always sent along with it. */
export function QuoteForm({ phone, whatsapp, source, onSent }: QuoteFormProps) {
  const items = useQuoteItems() ?? [];
  const [sent, setSent] = useState<SentQuote | null>(null);
  const [failure, setFailure] = useState<SendError | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values, unknown, QuoteRequestInput>({
    resolver,
    defaultValues: { items: [], source },
  });

  // Next keeps visited pages alive: start with an empty form on return.
  useLayoutEffect(() => () => setSent(null), []);

  const submit = (form: HTMLFormElement) =>
    handleSubmit(async (values) => {
      const result = await postForm<{ number: number }>("/api/quotes", {
        ...values,
        items,
        utm: recallUtm(),
        ...honeypotValue(form),
      });
      if ("error" in result) {
        setFailure(result.error);
        return;
      }
      track("quote_submit", {
        models: items.length,
        requirement: values.requirementType,
        source,
      });
      reset();
      clearQuote();
      (onSent ?? setSent)({ number: result.data.number, items });
    });

  if (sent)
    return <QuoteSent sent={sent} phone={phone} whatsapp={whatsapp} as="h3" />;

  return (
    // method="post" keeps personal details out of the URL if JS has not loaded.
    <form
      method="post"
      action="/api/quotes"
      noValidate
      onSubmit={(event) => {
        setFailure(null);
        // Rejects when the validation code cannot load, e.g. offline.
        submit(event.currentTarget)(event).catch(() => setFailure("failed"));
      }}
    >
      {source === "home" && items.length > 0 && (
        <p className="mb-5 rounded-input bg-paper px-4.5 py-3.5 text-ui">
          The {items.length === 1 ? "model" : `${items.length} models`} in your
          quote list will be sent with this request.
        </p>
      )}
      <div className="grid gap-x-3.5 gap-y-4 md:grid-cols-2">
        <Input
          label="Full name"
          required
          autoComplete="name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Mobile number"
          required
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <Input
          label="Company / institution"
          autoComplete="organization"
          error={errors.company?.message}
          {...register("company")}
        />
        <Input
          label="City"
          required
          autoComplete="address-level2"
          error={errors.city?.message}
          {...register("city")}
        />
        <Select
          label="Requirement"
          required
          options={requirementOptions}
          error={errors.requirementType?.message}
          {...register("requirementType")}
        />
        <Select
          label="Delivery timeline"
          options={timelineOptions}
          error={errors.timeline?.message}
          {...register("timeline", {
            setValueAs: (value: string) => value || undefined,
          })}
        />
        <Textarea
          label={
            items.length > 0 ? "Message" : "Model codes, quantities or message"
          }
          rows={3}
          wrapperClassName="md:col-span-2"
          error={errors.message?.message}
          {...register("message")}
        />
      </div>

      <Honeypot />
      <ConsentCheckbox
        wrapperClassName="mt-3"
        error={errors.consent?.message}
        {...register("consent")}
      />

      {failure && (
        <SendFailed
          error={failure}
          phone={phone}
          whatsapp={whatsapp}
          whatsappText="Hi Gee Tashu, I'd like a quote. Please share options and pricing."
        />
      )}

      <Button
        type="submit"
        variant="espresso"
        disabled={isSubmitting}
        iconRight={<ArrowRight aria-hidden />}
        className="mt-4.5 w-full sm:w-auto"
      >
        {isSubmitting ? "Sending…" : "Send enquiry"}
      </Button>
    </form>
  );
}
