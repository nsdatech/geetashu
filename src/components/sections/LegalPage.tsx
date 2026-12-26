import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHead } from "@/components/ui/SectionHead";

export type LegalSection = { title: string; body: ReactNode };

/**
 * Plain reading layout for the privacy policy and the terms.
 * TODO(content): remove the notice, and `robots` in both pages, once the
 * client has approved the texts.
 */
export function LegalPage({
  title,
  path,
  label,
  lead,
  sections,
}: {
  title: string;
  path: string;
  /** Name in the breadcrumb. */
  label: string;
  lead: string;
  sections: LegalSection[];
}) {
  return (
    <div className="wrap pt-3 pb-18 lg:pb-28">
      <Breadcrumbs items={[{ label, href: path }]} />
      <SectionHead
        as="h1"
        title={title}
        lead={lead}
        className="mt-6 mb-7 lg:mt-10 lg:mb-9"
      />
      <p className="max-w-170 rounded-input bg-sand px-5 py-4 text-ui">
        <strong className="font-semibold">Pending client approval.</strong> This
        is a draft and may still change.
      </p>
      <div className="mt-10 flex max-w-170 flex-col gap-9 lg:mt-14 lg:gap-11">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 font-serif text-h3 text-esp-950">
              {section.title}
            </h2>
            <div className="flex flex-col gap-3 text-ink/80 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              {section.body}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
