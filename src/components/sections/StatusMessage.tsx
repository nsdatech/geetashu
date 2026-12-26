import type { ReactNode } from "react";
import { SectionHead } from "@/components/ui/SectionHead";

/** Centred message of the not-found and error pages. */
export function StatusMessage({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  /** Buttons. */
  children: ReactNode;
}) {
  return (
    <div className="wrap flex min-h-[70vh] flex-col items-center justify-center section-y">
      <SectionHead
        as="h1"
        align="center"
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        className="mb-7 lg:mb-9"
      />
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        {children}
      </div>
    </div>
  );
}
