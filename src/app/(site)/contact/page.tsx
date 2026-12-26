import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHead } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/metadata";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = pageMetadata({
  title: "Contact | Gee Tashu Furniture, Meerut",
  description:
    "Call, message or visit Gee Tashu Furniture on Delhi Road, Meerut.",
  path: "/contact",
});

/** TODO(P14): add the map once settings have a Google Maps link. */
export default async function ContactPage() {
  const { phones, whatsapp } = await getSettings();

  return (
    <>
      <div className="wrap pt-3">
        <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
        <div className="mt-6 grid items-start gap-8 lg:mt-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead
              as="h1"
              title="Talk to *us*"
              lead="Ask about a model, a bulk order or a visit to the showroom."
              className="mb-4 lg:mb-6"
            />
            <TextLink href="/quote">Need prices? Request a quote</TextLink>
          </div>
          <section
            aria-label="Send a message"
            className="rounded-panel bg-sand p-5 pt-7 sm:p-7 lg:p-11"
          >
            <ContactForm phone={phones[0]} whatsapp={whatsapp} />
          </section>
        </div>
      </div>
      <ContactInfo />
    </>
  );
}
