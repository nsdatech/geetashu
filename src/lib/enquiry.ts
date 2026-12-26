import type { requirementTypes, timelines } from "@/lib/schemas";

// Type-only import above: this file is used by client forms, and lib/schemas
// would pull Zod into the first load.

const requirementLabels: Record<(typeof requirementTypes)[number], string> = {
  office: "Office / corporate",
  institution: "Institution",
  "government-gem": "Government / GeM",
  "architect-designer": "Architect / interior designer",
  dealer: "Dealer",
  home: "Home office",
};

const timelineLabels: Record<(typeof timelines)[number], string> = {
  immediate: "Immediately",
  "1-3-months": "In 1–3 months",
  later: "Later",
};

type Option = { value: string; label: string };

const toOptions = (labels: Record<string, string>): Option[] =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

export const requirementOptions = toOptions(requirementLabels);
export const timelineOptions = toOptions(timelineLabels);

export function labelFor(options: Option[], value: string | undefined) {
  return options.find((option) => option.value === value)?.label;
}

/** Longest list written out in a WhatsApp message; links have a practical limit. */
const MAX_LISTED = 15;

/** Prefilled WhatsApp text after a quote request has been saved. */
export function quoteSentMessage(
  number: number,
  items: { code: string; qty: number }[],
) {
  const start = `Hi Gee Tashu, I just sent quote request #${number}`;
  if (items.length === 0) return `${start}.`;
  const listed = items
    .slice(0, MAX_LISTED)
    .map(({ code, qty }) => `${code} ×${qty}`)
    .join(", ");
  const rest = items.length - MAX_LISTED;
  return `${start} for ${listed}${rest > 0 ? ` and ${rest} more` : ""}.`;
}
