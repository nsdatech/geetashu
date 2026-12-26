import { Resend } from "resend";
import { labelFor, requirementOptions, timelineOptions } from "@/lib/enquiry";
import { logFailure } from "@/lib/form-api";
import type { ContactMessageInput, QuoteRequestInput } from "@/lib/schemas";

export type Email = { subject: string; html: string; text: string };
export type EmailItem = { code: string; qty: number; series?: string };

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Label and value pairs; those without a value are left out. */
function details(rows: [label: string, value: string | undefined][]) {
  const given = rows.flatMap(([label, value]) =>
    value ? [{ label, value }] : [],
  );
  const lines = given.map(
    ({ label, value }) =>
      `<strong>${label}:</strong> ${escapeHtml(value).replace(/\n/g, "<br>")}`,
  );
  return {
    text: given.map(({ label, value }) => `${label}: ${value}`).join("\n"),
    html: `<p>${lines.join("<br>")}</p>`,
  };
}

function itemTable(items: EmailItem[]) {
  const row = (tag: "th" | "td", cells: (string | number)[]) =>
    `<tr>${cells
      .map(
        (cell) => `<${tag} align="left">${escapeHtml(String(cell))}</${tag}>`,
      )
      .join("")}</tr>`;
  const head = row("th", ["Model", "Series", "Quantity"]);
  const body = items.map(({ code, series, qty }) =>
    row("td", [code, series ?? "Not in the database", qty]),
  );
  return `<table border="1" cellpadding="8" cellspacing="0"><thead>${head}</thead><tbody>${body.join("")}</tbody></table>`;
}

export function quoteEmail(
  number: number,
  quote: QuoteRequestInput,
  items: EmailItem[],
): Email {
  const title = `Quote request #${number}`;
  const about = details([
    ["Name", quote.name],
    ["Mobile", `+91 ${quote.phone}`],
    ["Email", quote.email],
    ["Company", quote.company],
    ["City", quote.city],
    ["Requirement", labelFor(requirementOptions, quote.requirementType)],
    ["Timeline", labelFor(timelineOptions, quote.timeline)],
    ["Message", quote.message],
  ]);
  const none = "No models were added to the list.";
  const list = items.map(({ code, qty }) => `${code} × ${qty}`).join("\n");

  return {
    subject: `${title}: ${items.length} ${items.length === 1 ? "model" : "models"}`,
    html: `<h1>${title}</h1>${about.html}${items.length ? itemTable(items) : `<p>${none}</p>`}`,
    text: [title, about.text, list || none].join("\n\n"),
  };
}

export function contactEmail(message: ContactMessageInput): Email {
  const about = details([
    ["Name", message.name],
    ["Mobile", `+91 ${message.phone}`],
    ["Email", message.email],
    ["Message", message.message],
  ]);
  return {
    subject: "New message from the website",
    html: `<h1>New message</h1>${about.html}`,
    text: about.text,
  };
}

/**
 * Tells the sales inbox. Never throws: the enquiry is already saved, so a
 * failed email must not fail the request.
 * TODO(env): needs RESEND_API_KEY, QUOTE_NOTIFY_EMAIL and QUOTE_FROM_EMAIL (an
 * address on a domain verified in Resend).
 */
export async function notifySales(email: Email, replyTo?: string) {
  const { RESEND_API_KEY, QUOTE_NOTIFY_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !QUOTE_NOTIFY_EMAIL || !QUOTE_FROM_EMAIL) {
    console.warn("Email is not configured: enquiry saved without a notice.");
    return;
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const { error } = await Promise.race([
      new Resend(RESEND_API_KEY).emails.send({
        from: QUOTE_FROM_EMAIL,
        to: QUOTE_NOTIFY_EMAIL,
        replyTo,
        ...email,
      }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), 6000);
      }),
    ]);
    if (error) console.error("Notification email refused:", error.name);
  } catch (error) {
    logFailure("Notification email not sent:", error);
  } finally {
    clearTimeout(timer);
  }
}
