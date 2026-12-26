import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SeriesCard } from "@/components/product/SeriesCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHead } from "@/components/ui/SectionHead";
import { SwipeRow, swipeItem } from "@/components/ui/SwipeRow";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { pickBySlug, toCardItem } from "@/lib/products";
import {
  getAllSeries,
  getProductsBySpace,
  getSpaceBySlug,
  getSpaces,
} from "@/lib/queries";
import { itemListJsonLd } from "@/lib/structured-data";

type Props = PageProps<"/spaces/[space]">;

// Fully static, so an unknown space is a real 404 and not a streamed 200.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  return (await getSpaces()).map(({ slug }) => ({ space: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const space = await getSpaceBySlug((await params).space);
  if (!space) return { title: "Page not found | Gee Tashu Furniture" };

  return pageMetadata({
    title: `${space.name} — ${space.line} | Gee Tashu`,
    description: `Gee Tashu furniture for ${space.name.toLowerCase()}. ${space.line}. Browse the models by series and request a quote.`,
    path: `/spaces/${space.slug}`,
    image: { src: space.image, alt: space.name },
  });
}

export default async function SpacePage({ params }: Props) {
  const space = await getSpaceBySlug((await params).space);
  if (!space) notFound();

  const [products, allSeries] = await Promise.all([
    getProductsBySpace(space.slug),
    getAllSeries(),
  ]);
  const recommended = pickBySlug(allSeries, space.recommendedSeries);
  // Recommended series first, then the others in catalogue order.
  const series = [...new Set([...recommended, ...allSeries])];
  const sections = series.map(({ slug, name }) => ({
    name,
    products: products.filter((product) => product.series === slug),
  }));
  const sorted = sections.flatMap((section) => section.products);

  const lastSpace = space.name.lastIndexOf(" ") + 1;

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Spaces", href: "/spaces" },
          { label: space.name, href: `/spaces/${space.slug}` },
        ]}
        eyebrow="Shop by space"
        title={
          <>
            {space.name.slice(0, lastSpace)}
            <em>{space.name.slice(lastSpace)}</em>
          </>
        }
        lead={space.line}
        cutout={space.image}
      />

      {recommended.length > 0 && (
        <section aria-labelledby="series-title" className="wrap pt-14 lg:pt-20">
          <SectionHead
            id="series-title"
            title="Recommended *series*"
            className="mb-7 lg:mb-9"
          />
          <SwipeRow className="lg:grid-cols-3">
            {recommended.map((item, i) => (
              <li
                key={item.slug}
                className={cn(swipeItem, "w-[72%] sm:w-[44%] md:w-[34%]")}
              >
                <SeriesCard
                  series={item}
                  alt={i % 2 === 1}
                  sizes="(min-width: 640px) 40vw, 65vw"
                />
              </li>
            ))}
          </SwipeRow>
        </section>
      )}

      {sorted.length > 0 && (
        <section aria-labelledby="models-title" className="wrap py-14 lg:py-20">
          <JsonLd data={itemListJsonLd(space.name, sorted)} />
          <SectionHead
            id="models-title"
            title="Models for this *space*"
            className="mb-6 lg:mb-8"
          />
          <ProductGrid
            products={sections.flatMap((section) =>
              section.products.map((p) => toCardItem(p, section.name)),
            )}
            groups={sections
              .filter((section) => section.products.length > 0)
              .map((section) => section.name)}
            filterLabel="Filter by series"
          />
        </section>
      )}

      <CtaBand
        whatsappText={`Hi Gee Tashu, I need furniture for: ${space.name}.`}
      />
    </>
  );
}
