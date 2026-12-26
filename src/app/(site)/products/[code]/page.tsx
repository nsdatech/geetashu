import { Download, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { AddToQuotePanel } from "@/components/product/AddToQuote";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductRow } from "@/components/product/ProductRow";
import { CtaBand } from "@/components/sections/CtaBand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JsonLd } from "@/components/ui/JsonLd";
import { TextLink } from "@/components/ui/TextLink";
import { telHref, whatsappHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import {
  alsoConsider,
  describeProduct,
  mainImage,
  moreFromSeries,
  seriesLabel,
  toCardItem,
  typeLabel,
  typeNoun,
} from "@/lib/products";
import {
  getProductBySlug,
  getProducts,
  getSeriesBySlug,
  getSettings,
  getSpaces,
} from "@/lib/queries";
import type { Product } from "@/lib/schemas";
import { productJsonLd } from "@/lib/structured-data";

type Props = PageProps<"/products/[code]">;

// Fully static, so an unknown code is a real 404 and not a streamed 200.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ code: slug }));
}

async function load(slug: string) {
  const product = await getProductBySlug(slug);
  const series = product && (await getSeriesBySlug(product.series));
  return series ? { product, series } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await load((await params).code);
  if (!found) return { title: "Page not found | Gee Tashu Furniture" };
  const { product, series } = found;
  const image = mainImage(product);

  return pageMetadata({
    title: `${product.code} ${seriesLabel(series)} ${typeNoun(product)} | Gee Tashu`,
    description: `${describeProduct(product, series)} Request a quote for ${product.code}.`,
    path: `/products/${product.slug}`,
    image: image && { src: image.src, alt: image.alt },
  });
}

export default async function ProductPage({ params }: Props) {
  const { code } = await params;
  // Codes are printed in capitals, so people will type them that way.
  if (code !== code.toLowerCase())
    permanentRedirect(`/products/${code.toLowerCase()}`);

  const found = await load(code);
  if (!found) notFound();
  const { product, series } = found;

  const [all, spaces, settings] = await Promise.all([
    getProducts(),
    getSpaces(),
    getSettings(),
  ]);
  const label = seriesLabel(series);
  const seriesHref = `/collections/${series.slug}`;
  const productSpaces = spaces.filter((s) => product.spaces.includes(s.slug));
  const chat = whatsappHref(
    settings.whatsapp,
    `Hi, I'm interested in ${product.code} (${label}). Please share price and details.`,
  );

  return (
    <>
      <JsonLd data={productJsonLd(product, series)} />
      <div className="wrap pt-3 pb-18 lg:pb-28">
        <Breadcrumbs
          items={[
            { label: "Collections", href: "/collections" },
            { label: series.name, href: seriesHref },
            { label: product.code, href: `/products/${product.slug}` },
          ]}
        />

        <div className="mt-3 grid gap-6 lg:mt-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <ProductGallery images={product.images} />

          <div className="lg:py-4">
            <Link
              href={seriesHref}
              className="inline-flex min-h-12 items-center"
            >
              <Eyebrow>{label}</Eyebrow>
            </Link>
            <h1 className="mt-1 font-serif text-[clamp(2.75rem,5vw,4.5rem)] leading-none font-light tracking-[-0.03em] text-esp-950">
              {product.code}
            </h1>
            <p className="mt-3 text-lead text-ink">{typeLabel(product)}</p>
            <p className="mt-4 max-w-120 text-muted">
              {describeProduct(product, series)}
            </p>

            <Specifications product={product} />

            <div className="mt-7">
              <AddToQuotePanel code={product.code} />
            </div>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              {chat ? (
                <Button
                  href={chat}
                  variant="outline"
                  iconLeft={<MessageCircle aria-hidden />}
                  className="flex-1"
                >
                  Ask on WhatsApp
                </Button>
              ) : (
                <Button
                  href={telHref(settings.phones[0])}
                  variant="outline"
                  iconLeft={<Phone aria-hidden />}
                  className="sm:flex-1"
                >
                  Call about this model
                </Button>
              )}
              <Button
                href="/catalogue"
                variant="outline"
                iconLeft={<Download aria-hidden />}
                className="border-line sm:flex-1"
              >
                Catalogue
              </Button>
            </div>

            {productSpaces.length > 0 && (
              <div className="mt-8 border-t border-line pt-4">
                <h2 className="text-small text-muted">Shop by space</h2>
                <ul className="flex flex-wrap gap-x-6">
                  {productSpaces.map((space) => (
                    <li key={space.slug}>
                      <TextLink href={`/spaces/${space.slug}`}>
                        {space.name}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-18 pb-18 lg:gap-28 lg:pb-28">
        <ProductRow
          id="more-title"
          title={
            series.category === "seating"
              ? `More from the *${series.name}* Series`
              : `More *${series.name.toLowerCase()}*`
          }
          products={moreFromSeries(product, all).map((p) => toCardItem(p))}
          link={{ href: seriesHref, label: "View all" }}
        />
        <ProductRow
          id="also-title"
          title="Also *consider*"
          products={alsoConsider(product, all).map((p) => toCardItem(p))}
        />
      </div>

      <CtaBand
        whatsappText={`Hi Gee Tashu, I'd like a quote that includes ${product.code}.`}
      />
    </>
  );
}

/** TODO(content): the catalogue has no specifications; see CONTENT.md §4. */
function Specifications({
  product,
}: {
  product: Pick<Product, "specs" | "colours">;
}) {
  const rows = [...(product.specs ?? [])];
  if (product.colours?.length)
    rows.push({ label: "Colours", value: product.colours.join(", ") });

  if (rows.length === 0)
    return (
      <section className="mt-6 rounded-card bg-sand px-5.5 py-4.5">
        <h2 className="font-medium text-esp-950">Specifications on request</h2>
        <p className="mt-1 text-small text-ink/75">
          Ask us for dimensions, materials, colours and price for this model.
        </p>
      </section>
    );

  return (
    <section aria-labelledby="specs-title" className="mt-6">
      <h2 id="specs-title" className="mb-2 font-medium text-esp-950">
        Specifications
      </h2>
      <dl className="border-t border-line">
        {rows.map(({ label, value }) => (
          <div
            key={label}
            className="grid grid-cols-[2fr_3fr] gap-4 border-b border-line py-3 text-ui"
          >
            <dt className="text-muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
