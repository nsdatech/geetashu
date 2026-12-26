import { Reveal } from "@/components/motion/Reveal";
import { LoungeCard } from "@/components/product/LoungeCard";
import { SectionHead } from "@/components/ui/SectionHead";
import { SwipeRow, swipeItem } from "@/components/ui/SwipeRow";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import { getProductsBySeries } from "@/lib/queries";

/** Six lounge models, chosen with the "featured" flag. */
export async function LoungeStrip() {
  const products = (await getProductsBySeries("lounge"))
    .filter((product) => product.featured && !product.needsReview)
    .slice(0, 6);
  if (products.length === 0) return null;

  return (
    <section
      aria-labelledby="lounge-title"
      className="bg-esp-950 section-y text-on-dark"
    >
      <div className="wrap">
        <Reveal>
          <SectionHead
            id="lounge-title"
            tone="dark"
            eyebrow="The Lounge Series"
            title="Rest and *revive.*"
            lead="Lounge chairs and sofas for receptions, waiting areas and the moments between meetings."
            action={
              <TextLink href="/collections/lounge" tone="dark">
                Explore lounge
              </TextLink>
            }
          />
        </Reveal>
        <SwipeRow className="lg:grid-cols-3 xl:grid-cols-6">
          {products.map((product) => (
            <li
              key={product.code}
              className={cn(swipeItem, "w-[62%] sm:w-[40%] md:w-[30%]")}
            >
              <LoungeCard
                product={product}
                sizes="(min-width: 1280px) 180px, (min-width: 640px) 30vw, 55vw"
              />
            </li>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
