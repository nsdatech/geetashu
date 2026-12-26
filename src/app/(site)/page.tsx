import type { Metadata } from "next";
import { CatalogueQuote } from "@/components/sections/CatalogueQuote";
import { Collections } from "@/components/sections/Collections";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { Ergonomics } from "@/components/sections/Ergonomics";
import { Hero } from "@/components/sections/Hero";
import { LoungeStrip } from "@/components/sections/LoungeStrip";
import { OurPromise } from "@/components/sections/Promise";
import { SeriesSpotlight } from "@/components/sections/SeriesSpotlight";
import { ShowroomBanner } from "@/components/sections/ShowroomBanner";
import { Spaces } from "@/components/sections/Spaces";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { getSettings } from "@/lib/queries";
import { businessJsonLd, serializeJsonLd } from "@/lib/structured-data";

const title =
  "Gee Tashu Furniture — Ergonomic Office & Executive Chairs, Meerut";
const description =
  "Executive, ergonomic mesh, visitor, training and lounge seating from Meerut. 300+ models in ten series, available on GeM. Request a quote.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  // TODO(P16): replace with the generated next/og image.
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Gee Tashu Furniture",
    url: "/",
    title,
    description,
    images: [
      {
        url: "/images/lifestyle/hero-cover-wide.jpg",
        width: 1275,
        height: 1458,
        alt: "Gee Tashu Diamond Series executive chair in tan",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default async function HomePage() {
  const settings = await getSettings();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(businessJsonLd(settings)),
        }}
      />
      <Hero />
      <Collections />
      <SeriesSpotlight />
      <Ergonomics />
      <Spaces />
      <ShowroomBanner />
      <TrustedBy />
      <LoungeStrip />
      <OurPromise />
      <CatalogueQuote />
      <ContactInfo />
    </>
  );
}
