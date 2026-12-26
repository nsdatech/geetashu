/** Analytics events of SPEC.md §9. Never pass anything a visitor typed. */
export type AnalyticsEvent =
  | "quote_add"
  | "quote_submit"
  | "call_click"
  | "whatsapp_click"
  | "catalogue_download"
  | "directions_click";

type Params = Record<string, string | number>;
type Gtag = (command: "event", name: AnalyticsEvent, params?: Params) => void;

/** Does nothing until NEXT_PUBLIC_GA_ID is set and the tag is on the page. */
export function track(event: AnalyticsEvent, params?: Params) {
  if (typeof window === "undefined") return;
  (window as Window & { gtag?: Gtag }).gtag?.("event", event, params);
}

/** The event a link stands for, judged by where it goes. */
export function linkEvent(href: string): AnalyticsEvent | null {
  if (href.startsWith("tel:")) return "call_click";
  if (href.startsWith("https://wa.me/")) return "whatsapp_click";
  return null;
}

/* ---------- Campaign of the visit ---------- */

const UTM_KEY = "gt-utm";
const utmNames = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

/** The utm_* values of a query string, cut to what the quote API accepts. */
export function parseUtm(search: string): Record<string, string> | undefined {
  const params = new URLSearchParams(search);
  const found = utmNames.flatMap((name) => {
    const value = params.get(name)?.slice(0, 200);
    return value ? [[name, value]] : [];
  });
  return found.length ? Object.fromEntries(found) : undefined;
}

/** Keeps the campaign for this tab, so a later quote request can name it. */
export function rememberUtm() {
  const utm = parseUtm(window.location.search);
  try {
    if (utm)
      window.sessionStorage.setItem(
        UTM_KEY,
        new URLSearchParams(utm).toString(),
      );
  } catch {
    // storage blocked: the request is sent without a campaign
  }
}

export function recallUtm() {
  try {
    return parseUtm(window.sessionStorage.getItem(UTM_KEY) ?? "");
  } catch {
    return undefined;
  }
}
