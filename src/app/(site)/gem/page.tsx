import { ArrowRight, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { SeriesCard } from "@/components/product/SeriesCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { NumberedList } from "@/components/sections/NumberedList";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { SwipeRow, swipeItem } from "@/components/ui/SwipeRow";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import { telHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { pickBySlug } from "@/lib/products";
import { getAllSeries, getSettings } from "@/lib/queries";

export const metadata: Metadata = pageMetadata({
  title: "GeM Orders — Office & School Furniture for Government | Gee Tashu",
  description:
    "Gee Tashu Furniture is available on GeM, the Government e-Marketplace. How departments, PSUs and institutions can order, and who to call.",
  path: "/gem",
});

const steps = [
  {
    title: "Choose the models",
    text: "Browse the collections and add what you need to your quote list. Every model has its own code to refer to.",
  },
  {
    title: "Send us your list",
    text: "Request a quote with the quantities and pick “Government / GeM” as the requirement, or call us with the codes.",
  },
  {
    title: "Order on GeM",
    text: "Ask our team about the GeM listing for your models, then order from your department's own GeM account.",
  },
];

const INSTITUTIONAL = [
  "silver",
  "training",
  "school-furniture",
  "visitor-chairs",
  "office-tables",
  "office-almirahs",
];

/** TODO(content): the GeM listing button appears once settings hold gemUrl. */
export default async function GemPage() {
  const [{ gemUrl, phones }, allSeries] = await Promise.all([
    getSettings(),
    getAllSeries(),
  ]);
  const series = pickBySlug(allSeries, INSTITUTIONAL);

  return (
    <>
      <PageHero
        crumbs={[{ label: "GeM orders", href: "/gem" }]}
        eyebrow="Government buyers"
        title={
          <>
            Available on <em>GeM</em>
          </>
        }
        lead="Furniture for departments, PSUs and institutions, through the Government e-Marketplace."
        cutout="/images/products/clean/p046-00.jpg"
      >
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {gemUrl && (
            <Button href={gemUrl} iconRight={<ArrowRight aria-hidden />}>
              See us on GeM
            </Button>
          )}
          <Button href="/quote" variant={gemUrl ? "outline" : "cognac"}>
            Request a quote
          </Button>
          {!gemUrl && (
            <Button
              href={telHref(phones[0])}
              variant="outline"
              iconLeft={<Phone aria-hidden />}
            >
              {phones[0]}
            </Button>
          )}
        </div>
      </PageHero>

      <section aria-labelledby="steps-title" className="section-y">
        <div className="wrap">
          <Reveal>
            <SectionHead
              id="steps-title"
              eyebrow="How to order"
              title="Three steps to your *order.*"
            />
          </Reveal>
          <NumberedList items={steps} />
        </div>
      </section>

      {series.length > 0 && (
        <section aria-labelledby="range-title" className="wrap pb-18 lg:pb-28">
          <SectionHead
            id="range-title"
            title="For offices and *institutions*"
            action={
              <TextLink href="/collections">View all collections</TextLink>
            }
            className="mb-7 lg:mb-9"
          />
          <SwipeRow className="lg:grid-cols-3">
            {series.map((item, i) => (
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

      <section aria-labelledby="tenders-title" className="wrap pb-14 lg:pb-20">
        <Reveal className="grid gap-6 rounded-panel bg-sand p-7 md:p-11 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-14">
          <SectionHead
            id="tenders-title"
            title="Tenders and *bulk* orders"
            lead="Talk to our team about a tender, a large quantity or a model you cannot find on GeM."
            className="mb-0 lg:mb-0"
          />
          <ul className="border-t border-line">
            {phones.map((phone) => (
              <li key={phone} className="border-b border-line">
                <a
                  href={telHref(phone)}
                  className="flex min-h-14 items-center gap-3.5 font-serif text-h3 text-esp-950 transition-colors hover:text-cog-700"
                >
                  <Phone aria-hidden className="size-5 text-cog-500" />
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CtaBand whatsappText="Hi Gee Tashu, I'd like to order through GeM." />
    </>
  );
}
