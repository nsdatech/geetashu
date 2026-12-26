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
import { Textarea } from "@/components/ui/Textarea";
import { lazyResolver, postForm, type SendError } from "@/lib/post-form";
import type { ContactMessageInput, contactMessageSchema } from "@/lib/schemas";

type Values = z.input<typeof contactMessageSchema>;

const resolver = lazyResolver<Values, ContactMessageInput>(
  (schemas) => schemas.contactMessageSchema,
);

export function ContactForm({
  phone,
  whatsapp,
}: {
  phone: string;
  whatsapp: string | null;
}) {
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<SendError | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values, unknown, ContactMessageInput>({ resolver });

  // Next keeps visited pages alive: start with an empty form on return.
  useLayoutEffect(() => () => setSent(false), []);

  const submit = (form: HTMLFormElement) =>
    handleSubmit(async (values) => {
      const result = await postForm("/api/contact", {
        ...values,
        ...honeypotValue(form),
      });
      if ("error" in result) {
        setFailure(result.error);
        return;
      }
      reset();
      setSent(true);
    });

  return (
    <>
      {/* Always in the page, so screen readers announce the change. */}
      <div role="status">
        {sent && (
          <p className="rounded-input bg-paper p-6 text-lead">
            Thank you. Your message has reached us and our team will get back to
            you.
          </p>
        )}
      </div>
      {!sent && (
        // method="post" keeps personal details out of the URL without JS.
        <form
          method="post"
          action="/api/contact"
          noValidate
          onSubmit={(event) => {
            setFailure(null);
            submit(event.currentTarget)(event).catch(() =>
              setFailure("failed"),
            );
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
              label="Email"
              type="email"
              autoComplete="email"
              wrapperClassName="md:col-span-2"
              error={errors.email?.message}
              {...register("email")}
            />
            <Textarea
              label="Message"
              required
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
              whatsappText="Hi Gee Tashu, I have a question."
            />
          )}
          <Button
            type="submit"
            variant="espresso"
            disabled={isSubmitting}
            iconRight={<ArrowRight aria-hidden />}
            className="mt-4.5 w-full sm:w-auto"
          >
            {isSubmitting ? "Sending…" : "Send message"}
          </Button>
        </form>
      )}
    </>
  );
}
