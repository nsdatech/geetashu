import type { Metadata } from "next";
import { SeriesCard } from "@/components/product/SeriesCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionHead } from "@/components/ui/SectionHead";
import { pageMetadata } from "@/lib/metadata";
import { getOtherCategories, getSeatingSeries } from "@/lib/queries";
import type { Series } from "@/lib/schemas";

export const metadata: Metadata = pageMetadata({
  title: "Collections — Office, Visitor & Lounge Seating | Gee Tashu",
  description:
    "Ten Gee Tashu seating series, from Diamond executive chairs to Ergo mesh, training, bistro and lounge, plus tables, school furniture and almirahs.",
  path: "/collections",
});

export default async function CollectionsPage() {
  const [seating, others] = await Promise.all([
    getSeatingSeries(),
    getOtherCategories(),
  ]);

  return (
    <>
      <div className="wrap pt-3 pb-18 lg:pb-28">
        <Breadcrumbs items={[{ label: "Collections", href: "/collections" }]} />
        <SectionHead
          as="h1"
          eyebrow="The collections"
          title="Find the chair that fits the *work.*"
          lead="Ten seating series, from the executive cabin to the cafeteria. Choose a series to see its models."
          className="mt-6 lg:mt-10"
        />
        <SeriesGrid items={seating} />

        <section aria-labelledby="others-title" className="mt-18 lg:mt-28">
          <SectionHead
            id="others-title"
            title="Also from *Gee Tashu*"
            lead="Tables, storage and institutional furniture to go with the seating."
          />
          <SeriesGrid items={others} />
        </section>
      </div>
      <CtaBand />
    </>
  );
}

function SeriesGrid({ items }: { items: Series[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
      {items.map((item, i) => (
        <li key={item.slug}>
          <SeriesCard
            series={item}
            alt={i % 2 === 1}
            compact
            sizes="(min-width: 1024px) 230px, (min-width: 768px) 30vw, 42vw"
          />
        </li>
      ))}
    </ul>
  );
}
