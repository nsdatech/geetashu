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

export default function HomePage() {
  return (
    <>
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
