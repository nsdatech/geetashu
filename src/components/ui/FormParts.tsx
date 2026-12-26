import type { ComponentProps } from "react";
import { telHref, whatsappHref } from "@/lib/contact";
import type { SendError } from "@/lib/post-form";
import { Checkbox } from "./Checkbox";
import { SmartLink } from "./SmartLink";

/** Parts every public form shares. */

const HONEYPOT = "website";

/** People never see this field, so only bots fill it in. */
export function Honeypot() {
  return (
    <div aria-hidden className="sr-only">
      <label>
        Website
        <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function honeypotValue(form: HTMLFormElement) {
  return { [HONEYPOT]: new FormData(form).get(HONEYPOT) ?? "" };
}

export function ConsentCheckbox(
  props: Omit<ComponentProps<typeof Checkbox>, "label">,
) {
  return (
    <Checkbox
      required
      {...props}
      label={
        <>
          I agree to be contacted about my enquiry, as described in the{" "}
          <SmartLink href="/privacy-policy" className="underline">
            privacy policy
          </SmartLink>
          .
        </>
      }
    />
  );
}

/** Says plainly that nothing was sent, and offers a call or WhatsApp instead. */
export function SendFailed({
  error,
  phone,
  whatsapp,
  whatsappText,
}: {
  error: SendError;
  phone: string;
  whatsapp: string | null;
  whatsappText: string;
}) {
  const chat = whatsappHref(whatsapp, whatsappText);

  return (
    <p
      role="alert"
      className="mt-4 rounded-input border border-danger p-4 text-ui"
    >
      {error === "busy"
        ? "Not sent: there were too many requests from your connection. Please wait 10 minutes, or call "
        : "Sorry, this was not sent. Please call "}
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
  );
}
