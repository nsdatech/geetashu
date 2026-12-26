import { Reveal } from "@/components/motion/Reveal";
import { SeriesCard } from "@/components/product/SeriesCard";
import { SectionHead } from "@/components/ui/SectionHead";
import { SwipeRow, swipeItem } from "@/components/ui/SwipeRow";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import { getSeatingSeries } from "@/lib/queries";

export async function Collections() {
  const series = await getSeatingSeries();

  return (
    <section aria-labelledby="collections-title" className="section-y">
      <div className="wrap">
        <Reveal>
          <SectionHead
            id="collections-title"
            eyebrow="The collections"
            title={"Ten collections.\nOne standard of *comfort.*"}
            action={
              <TextLink href="/collections">View all 300+ models</TextLink>
            }
          />
        </Reveal>
        <SwipeRow className="lg:grid-cols-5">
          {series.map((item, i) => (
            <li
              key={item.slug}
              className={cn(swipeItem, "w-[72%] sm:w-[44%] md:w-[34%]")}
            >
              <SeriesCard
                series={item}
                alt={i % 2 === 1}
                sizes="(min-width: 1024px) 230px, (min-width: 640px) 40vw, 65vw"
              />
            </li>
          ))}
        </SwipeRow>
      </div>
    </section>
  );
}
