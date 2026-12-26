import { SmartLink } from "./SmartLink";

/**
 * Text badge, not the official GeM logo (that needs permission). Links to the
 * GeM listing once settings hold it, until then to our own page for buyers.
 */
export function GemBadge({ gemUrl }: { gemUrl: string | null }) {
  return (
    <SmartLink
      href={gemUrl ?? "/gem"}
      className="inline-flex items-center gap-3.5 rounded-input border border-line px-4.5 py-3.5 transition-colors hover:border-ink"
    >
      <span
        aria-hidden
        className="flex size-11.5 shrink-0 items-center justify-center rounded-thumb bg-esp-950 font-serif text-[1.125rem] text-cog-100"
      >
        GeM
      </span>
      <span className="leading-snug">
        <span className="block font-semibold text-esp-950">
          Available on GeM
        </span>
        <span className="block text-small text-muted">
          Government e-Marketplace
        </span>
      </span>
    </SmartLink>
  );
}
