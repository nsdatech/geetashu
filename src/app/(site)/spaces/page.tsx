import type { Metadata } from "next";
import { SpaceCard } from "@/components/product/SpaceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHead } from "@/components/ui/SectionHead";
import { pageMetadata } from "@/lib/metadata";
import { getSpaces } from "@/lib/queries";

export const metadata: Metadata = pageMetadata({
  title: "Shop by space — Cabins, Workstations, Cafeterias | Gee Tashu",
  description:
    "Choose Gee Tashu furniture by room: executive cabins, workstations, home offices, meeting rooms, training rooms, cafeterias and lounges.",
  path: "/spaces",
});

export default async function SpacesPage() {
  const spaces = await getSpaces();

  return (
    <>
      <div className="wrap pt-3 pb-18 lg:pb-28">
        <Breadcrumbs items={[{ label: "Spaces", href: "/spaces" }]} />
        <SectionHead
          as="h1"
          eyebrow="Shop by space"
          title="Start with the *room.*"
          lead="Pick the space you are furnishing and see the series and models that suit it."
          className="mt-6 lg:mt-10"
        />
        <ul className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {spaces.map((space, i) => (
            <li key={space.slug}>
              <SpaceCard space={space} alt={i % 2 === 1} />
            </li>
          ))}
        </ul>
      </div>
      <CtaBand />
    </>
  );
}
