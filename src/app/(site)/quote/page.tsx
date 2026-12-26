import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/sections/QuoteBuilder";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Request a quote | Gee Tashu",
    description:
      "Send Gee Tashu your list of models and quantities and get options and pricing.",
    path: "/quote",
  }),
  robots: { index: false, follow: true },
};

export default async function QuotePage() {
  const { phones, whatsapp } = await getSettings();

  return (
    <div className="wrap min-h-[70vh] pt-3 pb-18 lg:pb-28">
      <Breadcrumbs items={[{ label: "Request a quote", href: "/quote" }]} />
      <QuoteBuilder phone={phones[0]} whatsapp={whatsapp} />
    </div>
  );
}
