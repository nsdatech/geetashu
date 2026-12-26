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

const toOptions = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

export const requirementOptions = toOptions(requirementLabels);
export const timelineOptions = toOptions(timelineLabels);
