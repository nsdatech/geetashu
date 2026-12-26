import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ProductRow } from "@/components/product/ProductRow";
import { CtaBand } from "@/components/sections/CtaBand";
import { Ergonomics } from "@/components/sections/Ergonomics";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/metadata";
import { pickByCode, toCardItem } from "@/lib/products";
import { getProductsBySeries } from "@/lib/queries";
import type { Product } from "@/lib/schemas";

export const metadata: Metadata = pageMetadata({
  title: "Ergonomics — Mesh & Task Chairs for Long Hours | Gee Tashu",
  description:
    "How Gee Tashu designs chairs around the body, with the Ergo and Task Ergo models for workstations and home offices.",
  path: "/ergonomics",
  image: {
    src: "/images/lifestyle/lifestyle-quilted-office.jpg",
    alt: "Quilted Ergo Series chair in a glass-walled office",
  },
});

const ERGO = ["GHE-5093", "GHE-5009", "GHE-5001", "GME-5002"];
const TASK_ERGO = ["GMT-6024", "GMT-6025", "GMT-6001", "GMT-6007"];

/** The chosen models, filled up to four if one is hidden or unpublished. */
function pickFour(products: Product[], codes: string[]) {
  return [...new Set([...pickByCode(products, codes), ...products])]
    .slice(0, 4)
    .map((product) => toCardItem(product));
}

export default async function ErgonomicsPage() {
  const [ergo, taskErgo] = await Promise.all([
    getProductsBySeries("ergo"),
    getProductsBySeries("task-ergo"),
  ]);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Ergonomics", href: "/ergonomics" }]}
        eyebrow="How we design"
        title={
          <>
            Performance <em>ergonomics</em>
          </>
        }
        lead="Chairs that encourage natural posture, for people who sit for hours."
        photo="/images/lifestyle/lifestyle-quilted-office.jpg"
      />

      <Ergonomics />

      <section aria-labelledby="home-title" className="section-y">
        <Reveal className="wrap grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <div className="relative h-85 rounded-panel bg-stone lg:order-2 lg:h-125">
            <Image
              src="/images/products/clean/p087-00.jpg"
              alt="Task Ergo Series GMT-6024 mid-back chair"
              fill
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-contain p-8 mix-blend-multiply lg:p-14"
            />
          </div>
          <div>
            <SectionHead
              id="home-title"
              eyebrow="Work from home"
              title="A home office starts with a good *chair.*"
              lead="Our office chairs are made for long hours, with upgrades over a normal chair that support correct posture, alertness and concentration."
              className="mb-5 lg:mb-7"
            />
            <TextLink href="/spaces/home-office">
              See home office chairs
            </TextLink>
          </div>
        </Reveal>
      </section>

      <div className="flex flex-col gap-18 pb-18 lg:gap-28 lg:pb-28">
        <ProductRow
          id="ergo-title"
          title="The Ergo *Series*"
          products={pickFour(ergo, ERGO)}
          link={{ href: "/collections/ergo", label: "All Ergo models" }}
        />
        <ProductRow
          id="task-ergo-title"
          title="The Task Ergo *Series*"
          products={pickFour(taskErgo, TASK_ERGO)}
          link={{
            href: "/collections/task-ergo",
            label: "All Task Ergo models",
          }}
        />
      </div>

      <CtaBand whatsappText="Hi Gee Tashu, I'd like to know more about your ergonomic chairs." />
    </>
  );
}
