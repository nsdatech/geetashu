import { ArrowRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ChairStage } from "@/components/motion/ChairStage";
import { HeroIntro } from "@/components/motion/HeroIntro";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { getSettings } from "@/lib/queries";

/**
 * Slides under the transparent header, so the top of the section must stay dark.
 * Below `lg` the chair sits above the text; from `lg` it fills the right side.
 */
export async function Hero() {
  const { stats } = await getSettings();

  return (
    <HeroIntro className="relative overflow-hidden bg-esp-900 text-on-dark lg:min-h-225">
      <div className="relative h-120 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[calc(56.25rem*1275/1458)]">
        <div data-hero="image" className="absolute inset-0 overflow-hidden">
          <ChairStage label="Rotating 3D illustration of the tan Gee Tashu GHD-1912 executive chair">
            <Image
              src="/images/lifestyle/hero-cover-wide.jpg"
              alt="Gee Tashu Diamond Series GHD-1912 executive chair in tan"
              width={1275}
              height={1458}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 790px, 385px"
              className="absolute top-0 -right-7.5 h-full w-auto max-w-none lg:right-0 lg:w-full lg:object-cover lg:object-right"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-b from-esp-900 to-transparent to-25% lg:to-18%"
            />
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-linear-to-r from-esp-900 to-transparent to-35% lg:block"
            />
          </ChairStage>
        </div>

        <Link
          data-hero="tag"
          href="/products/ghd-1912"
          className="absolute bottom-4 left-5 flex items-center gap-3 rounded-pill border border-on-dark/16 bg-esp-800/80 py-2.5 pr-5 pl-2.5 text-small leading-snug backdrop-blur-md hover:border-on-dark/40 md:left-6 lg:right-56 lg:bottom-8 lg:left-auto xl:right-67"
        >
          <span className="flex size-7.5 shrink-0 items-center justify-center rounded-pill bg-cog-500 after:size-2 after:rounded-pill after:bg-paper" />
          <span className="whitespace-nowrap">
            <span className="block font-medium text-paper">
              Diamond Series · GHD-1912
            </span>
            <span className="block text-on-dark-muted">
              Executive high-back
            </span>
          </span>
        </Link>
      </div>

      <div className="relative wrap pt-4 lg:pointer-events-none lg:pt-50">
        <Eyebrow tone="dark">A perfect sitting system</Eyebrow>
        <h1
          id="hero-title"
          className="mt-5.5 font-serif text-display lg:max-w-[5em]"
        >
          <span data-hero="line" className="block">
            Sit well.
          </span>{" "}
          <span data-hero="line" className="block">
            Work <em className="text-cog-300">beautifully.</em>
          </span>
        </h1>
        <p className="mt-5 max-w-118 text-body text-on-dark/80 lg:mt-7.5 lg:text-[1.125rem]">
          Ergonomic executive, task, lounge and institutional seating. Over 300
          models, designed around the way you sit.
        </p>
        <div className="pointer-events-auto mt-6.5 flex flex-col gap-3 sm:flex-row lg:mt-10 lg:w-fit">
          <Button href="/collections" iconRight={<ArrowRight aria-hidden />}>
            Explore collections
          </Button>
          <Button
            href="/catalogue"
            variant="ghost-light"
            iconLeft={<Download aria-hidden />}
          >
            Download catalogue
          </Button>
        </div>
      </div>

      <div className="relative mt-10 bg-esp-800 lg:pointer-events-none lg:mt-27 lg:bg-transparent">
        <div className="wrap">
          <dl className="grid grid-cols-2 lg:max-w-130 lg:grid-cols-4 lg:border-t lg:border-on-dark/14 xl:max-w-190">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse justify-end border-on-dark/10 py-5 not-nth-[-n+2]:border-t lg:border-t-0! lg:pt-6.5 lg:pr-4 lg:pb-10"
              >
                <dt className="mt-1.5 text-small text-on-dark-muted">
                  {stat.label}
                </dt>
                <dd className="font-serif text-stat text-paper">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </HeroIntro>
  );
}
