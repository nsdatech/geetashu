import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Thumb } from "@/components/layout/Thumb";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import {
  backTypeLabels,
  detailImage,
  mainImage,
  pickByCode,
} from "@/lib/products";
import { getProductsBySeries } from "@/lib/queries";

const CODES = ["GHD-1903", "GHD-1907", "GMD-1908", "GMD-1910"];

/** Diamond Series: lifestyle photo, four models and the armrest detail. */
export async function SeriesSpotlight() {
  const products = pickByCode(await getProductsBySeries("diamond"), CODES);
  const armrest = products.find((product) => product.code === "GHD-1903");
  const armrestImage = armrest && detailImage(armrest);

  return (
    <section aria-labelledby="spotlight-title" className="section-y pt-0">
      <div className="wrap grid items-center gap-9 lg:grid-cols-[1.05fr_1fr] lg:gap-9 xl:gap-16">
        <ImageReveal className="h-115 rounded-panel md:h-150 lg:h-190">
          <Image
            src="/images/lifestyle/lifestyle-red-executive.jpg"
            alt="Red Diamond Series executive chair at an office desk"
            fill
            sizes="(min-width: 1024px) 650px, 95vw"
            className="object-cover object-[40%_50%]"
          />
          <p className="absolute bottom-5 left-5 rounded-input bg-paper/92 px-4.5 py-3.5 text-small text-ink lg:bottom-6 lg:left-6">
            <span className="block font-serif text-[1.1875rem] leading-snug text-esp-950">
              Diamond Series
            </span>
            Signature executive seating
          </p>
        </ImageReveal>

        <Reveal>
          <SectionHead
            id="spotlight-title"
            eyebrow="Spotlight · The Diamond Series"
            title="Begin the journey of *success* right now."
            lead="High-back and mid-back executive chairs, made for the cabin, the boardroom and the long day in between."
            className="mb-8 lg:mb-8.5"
          />

          <ul className="grid gap-3.5 sm:grid-cols-2">
            {products.map((product) => {
              const image = mainImage(product);
              return (
                <li key={product.code}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="flex h-full items-center gap-3.5 rounded-card bg-sand p-4 transition-colors hover:bg-stone"
                  >
                    {image && (
                      <Thumb
                        src={image.src}
                        sizes="86px"
                        className="h-24 w-21.5"
                      />
                    )}
                    <span>
                      <span className="block font-serif text-[1.125rem] whitespace-nowrap text-esp-950">
                        {product.code}
                      </span>
                      <span className="block text-small text-ink/75">
                        {backTypeLabels[product.backType]} executive
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {armrestImage && (
            <div className="mt-7.5 flex items-center gap-4.5 border-y border-line py-4.5">
              <Image
                src={armrestImage.src}
                alt="Armrest of the Diamond Series GHD-1903"
                width={84}
                height={84}
                className="size-21 shrink-0 rounded-pill border border-line object-cover"
              />
              <p>
                <span className="block font-medium text-esp-950">
                  Comfortable, yet heavy-duty armrests
                </span>
                <span className="block text-small text-muted">
                  Shown on the high-back GHD-1903.
                </span>
              </p>
            </div>
          )}

          <Button
            href="/collections/diamond"
            variant="espresso"
            iconRight={<ArrowRight aria-hidden />}
            className="mt-7.5 w-full sm:w-auto"
          >
            Explore the Diamond Series
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
