import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { TextLink } from "@/components/ui/TextLink";
import { telHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { seriesLabel, toCardItem, typeGroups } from "@/lib/products";
import {
  getAllSeries,
  getHiddenCount,
  getProductsBySeries,
  getSeriesBySlug,
  getSettings,
} from "@/lib/queries";
import { itemListJsonLd } from "@/lib/structured-data";

type Props = PageProps<"/collections/[series]">;

// Fully static, so an unknown series is a real 404 and not a streamed 200.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  return (await getAllSeries()).map(({ slug }) => ({ series: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const series = await getSeriesBySlug((await params).series);
  if (!series) return { title: "Page not found | Gee Tashu Furniture" };
  const label = seriesLabel(series);
  const kind =
    series.category === "seating"
      ? `${series.positioning} chairs`
      : series.positioning;

  return pageMetadata({
    title: `${label} — ${kind} | Gee Tashu`,
    description: `${label} by Gee Tashu Furniture, Meerut: ${series.positioning.toLowerCase()}. See the models by code and request a quote.`,
    path: `/collections/${series.slug}`,
    image: { src: series.heroImage ?? series.cardImage, alt: label },
  });
}

export default async function SeriesPage({ params }: Props) {
  const series = await getSeriesBySlug((await params).series);
  if (!series) notFound();

  const [products, hidden, settings] = await Promise.all([
    getProductsBySeries(series.slug),
    getHiddenCount(series.slug),
    getSettings(),
  ]);
  const label = seriesLabel(series);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Collections", href: "/collections" },
          { label: series.name, href: `/collections/${series.slug}` },
        ]}
        eyebrow={
          series.number
            ? `${String(series.number).padStart(2, "0")} · ${series.positioning}`
            : series.positioning
        }
        title={
          series.category === "seating" ? (
            <>
              {series.name} <em>Series</em>
            </>
          ) : (
            series.name
          )
        }
        lead={series.intro ?? series.headline}
        photo={series.heroImage}
        cutout={series.cardImage}
      />

      <section
        aria-label={`${label} models`}
        className="wrap flex flex-col gap-8 py-10 lg:py-16"
      >
        {products.length > 0 && (
          <>
            <JsonLd data={itemListJsonLd(label, products)} />
            <ProductGrid
              products={products.map((product) => toCardItem(product))}
              groups={typeGroups(products)}
              filterLabel="Filter by type"
            />
          </>
        )}
        {hidden > 0 && (
          <div className="flex flex-col gap-x-8 gap-y-2 rounded-card bg-sand p-6 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="max-w-160">
              {products.length > 0
                ? `${hidden} more ${hidden === 1 ? "model is" : "models are"} in our printed catalogue.`
                : `The ${hidden} models in this range are in our printed catalogue.`}{" "}
              Call us for photos and details.
            </p>
            <TextLink href={telHref(settings.phones[0])}>
              {settings.phones[0]}
            </TextLink>
          </div>
        )}
      </section>

      <CtaBand
        whatsappText={`Hi Gee Tashu, I'd like to know more about the ${label}.`}
      />
    </>
  );
}
