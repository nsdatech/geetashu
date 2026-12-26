import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPage } from "@/components/search/SearchPage";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHead } from "@/components/ui/SectionHead";
import { pageMetadata } from "@/lib/metadata";
import { getAllSeries } from "@/lib/queries";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Search models by code, series or type | Gee Tashu",
    description:
      "Find a Gee Tashu chair, sofa or table by its model code, series or type.",
    path: "/search",
  }),
  robots: { index: false, follow: true },
};

export default async function Page() {
  const series = (await getAllSeries()).map(({ slug, name }) => ({
    slug,
    name,
  }));

  return (
    <div className="wrap min-h-[70vh] pt-3 pb-18 lg:pb-28">
      <Breadcrumbs items={[{ label: "Search", href: "/search" }]} />
      <SectionHead
        as="h1"
        title="Find a *model*"
        lead="Type a code from the catalogue, a series or a type of chair."
        className="mt-6 mb-7 lg:mt-10 lg:mb-9"
      />
      <Suspense fallback={<div className="h-15 rounded-pill bg-sand" />}>
        <SearchPage series={series} />
      </Suspense>
    </div>
  );
}
