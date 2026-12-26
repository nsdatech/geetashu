"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { SmartLink } from "@/components/ui/SmartLink";
import { Textarea } from "@/components/ui/Textarea";
import { telHref, whatsappHref } from "@/lib/contact";
import { requirementOptions, timelineOptions } from "@/lib/enquiry";
import type { QuoteRequestInput, quoteRequestSchema } from "@/lib/schemas";

type Values = z.input<typeof quoteRequestSchema> & {
  /** Honeypot: people never see it, so only bots fill it in. */
  website?: string;
};

/** Zod loads on the first submit, not with the page. */
const resolver: Resolver<Values, unknown, QuoteRequestInput> = async (
  values,
  context,
  options,
) => {
  const [{ zodResolver }, { quoteRequestSchema }] = await Promise.all([
    import("@hookform/resolvers/zod"),
    import("@/lib/schemas"),
  ]);
  return zodResolver(quoteRequestSchema)(values, context, options);
};

type QuoteFormProps = { phone: string; whatsapp: string | null };

/**
 * Short quote request without a product list.
 * TODO(P13): POST /api/quotes does not exist yet. Until it does, and whenever it
 * fails, the visitor is told so and offered a call or WhatsApp instead.
 */
export function QuoteForm({ phone, whatsapp }: QuoteFormProps) {
  const [result, setResult] = useState<"sent" | "failed" | null>(null);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Values, unknown, QuoteRequestInput>({
    resolver,
    defaultValues: { items: [], source: "home" },
  });

  const send = handleSubmit(async (values) => {
    const response = await fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, website: getValues("website") }),
    });
    setResult(response.ok ? "sent" : "failed");
  });

  if (result === "sent") {
    return (
      <p role="status" className="rounded-input bg-paper p-6 text-lead">
        Thank you. Your request has reached us and our team will get back to
        you.
      </p>
    );
  }

  const chat = whatsappHref(
    whatsapp,
    "Hi Gee Tashu, I'd like a quote. Please share options and pricing.",
  );

  return (
    // method="post" keeps personal details out of the URL if JS has not loaded.
    <form
      method="post"
      action="/api/quotes"
      noValidate
      onSubmit={(event) => {
        setResult(null);
        // Rejects when the browser is offline.
        send(event).catch(() => setResult("failed"));
      }}
    >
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
          label="Model codes, quantities or message"
          rows={3}
          wrapperClassName="md:col-span-2"
          error={errors.message?.message}
          {...register("message")}
        />
      </div>

      <div aria-hidden className="sr-only">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </label>
      </div>

      <Checkbox
        required
        wrapperClassName="mt-3"
        label={
          <>
            I agree to be contacted about my enquiry, as described in the{" "}
            <SmartLink href="/privacy-policy" className="underline">
              privacy policy
            </SmartLink>
            .
          </>
        }
        error={errors.consent?.message}
        {...register("consent")}
      />

      {result === "failed" && (
        <p
          role="alert"
          className="mt-4 rounded-input border border-danger p-4 text-ui"
        >
          Sorry, your request was not sent. Please call{" "}
          <a
            href={telHref(phone)}
            className="font-medium whitespace-nowrap underline"
          >
            {phone}
          </a>
          {chat && (
            <>
              {" "}
              or{" "}
              <SmartLink href={chat} className="font-medium underline">
                message us on WhatsApp
              </SmartLink>
            </>
          )}
          .
        </p>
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
