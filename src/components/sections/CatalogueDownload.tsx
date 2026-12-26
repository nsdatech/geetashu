"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/Button";
import {
  ConsentCheckbox,
  Honeypot,
  honeypotValue,
} from "@/components/ui/FormParts";
import { Input } from "@/components/ui/Input";
import { track } from "@/lib/analytics";
import { telHref } from "@/lib/contact";
import { lazyResolver, postForm } from "@/lib/post-form";
import type { CatalogueLeadInput, catalogueLeadSchema } from "@/lib/schemas";

type Values = z.input<typeof catalogueLeadSchema>;

const resolver = lazyResolver<Values, CatalogueLeadInput>(
  (schemas) => schemas.catalogueLeadSchema,
);

function download(url: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = "";
  link.click();
}

/** Catalogue button with an optional mobile number. The file never waits for it. */
export function CatalogueDownload({
  url,
  phone,
}: {
  url: string;
  phone: string;
}) {
  const [result, setResult] = useState<
    "started" | "number-saved" | "number-lost" | null
  >(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values, unknown, CatalogueLeadInput>({
    resolver,
    defaultValues: { phone: "", consent: false },
  });
  const number = useWatch({ control, name: "phone" });

  const submit = (form: HTMLFormElement) =>
    handleSubmit(async (values) => {
      download(url);
      track("catalogue_download");
      setResult("started");
      const saved = await postForm("/api/catalogue-lead", {
        ...values,
        ...honeypotValue(form),
      });
      if (values.phone)
        setResult("error" in saved ? "number-lost" : "number-saved");
    });

  return (
    <form
      method="post"
      action="/api/catalogue-lead"
      noValidate
      onSubmit={(event) => {
        setResult(null);
        // Without the validation code the number is not sent, only the file.
        submit(event.currentTarget)(event).catch(() => {
          download(url);
          setResult(number ? "number-lost" : "started");
        });
      }}
      className="max-w-105"
    >
      <Input
        label="Mobile number"
        hint="Leave it empty if you only want the file."
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register("phone")}
      />
      <Honeypot />
      {number && (
        <ConsentCheckbox
          wrapperClassName="mt-2"
          error={errors.consent?.message}
          {...register("consent")}
        />
      )}
      <Button
        type="submit"
        disabled={isSubmitting}
        iconLeft={<Download aria-hidden />}
        className="mt-4.5 w-full sm:w-auto"
      >
        Download catalogue
      </Button>
      <div role="status" className="mt-3 text-ui">
        {result && (
          <p>
            Your download has started. If nothing happens,{" "}
            <a href={url} className="font-medium underline">
              open the catalogue
            </a>
            .
          </p>
        )}
        {result === "number-saved" && (
          <p className="mt-1">We have your number too. Thank you.</p>
        )}
        {result === "number-lost" && (
          <p className="mt-1">
            Your number could not be saved. If you want to talk to us, please
            call{" "}
            <a
              href={telHref(phone)}
              className="font-medium whitespace-nowrap underline"
            >
              {phone}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
