import { MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CatalogueDownload } from "@/components/sections/CatalogueDownload";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { telHref, whatsappHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = pageMetadata({
  title: "Catalogue | Gee Tashu Furniture",
  description:
    "The complete Gee Tashu catalogue: 114 pages of chairs, sofas, tables and institutional furniture, with every model code.",
  path: "/catalogue",
});

export default async function CataloguePage() {
  const { catalogueUrl, phones, whatsapp } = await getSettings();

  return (
    <div className="wrap pt-3 pb-18 lg:pb-28">
      <Breadcrumbs items={[{ label: "Catalogue", href: "/catalogue" }]} />
      <div className="mt-6 grid items-center gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHead
            as="h1"
            title="The complete *catalogue*"
            lead="114 pages of chairs, sofas, tables and institutional furniture, with every model code."
            className="mb-7 lg:mb-9"
          />
          {catalogueUrl ? (
            <CatalogueDownload url={catalogueUrl} phone={phones[0]} />
          ) : (
            <AskForCatalogue phone={phones[0]} whatsapp={whatsapp} />
          )}
          <TextLink href="/collections" className="mt-4">
            Or browse the collections online
          </TextLink>
        </div>
        <div className="flex justify-center rounded-panel bg-stone py-12 lg:py-18">
          <Image
            src="/images/lifestyle/catalogue-cover.jpg"
            alt="Cover of the Gee Tashu catalogue"
            width={425}
            height={600}
            preload
            sizes="(min-width: 1024px) 320px, 220px"
            className="w-55 -rotate-3 rounded-thumb shadow-book lg:w-80"
          />
        </div>
      </div>
    </div>
  );
}

/** TODO(content): shown until the client sends the PDF and settings.catalogueUrl is set. */
function AskForCatalogue({
  phone,
  whatsapp,
}: {
  phone: string;
  whatsapp: string | null;
}) {
  const chat = whatsappHref(
    whatsapp,
    "Hi Gee Tashu, please send me your catalogue.",
  );
  return (
    <div>
      <p className="max-w-115">
        The file is not online yet. Please ask our team for a copy.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        {chat && (
          <Button href={chat} iconLeft={<MessageCircle aria-hidden />}>
            Get it on WhatsApp
          </Button>
        )}
        <Button
          href={telHref(phone)}
          variant={chat ? "outline" : "cognac"}
          iconLeft={<Phone aria-hidden />}
        >
          Call {phone}
        </Button>
      </div>
    </div>
  );
}
