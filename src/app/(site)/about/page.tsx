import type { Metadata } from "next";
import Image from "next/image";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { NumberedList } from "@/components/sections/NumberedList";
import { PageHero } from "@/components/sections/PageHero";
import { ShowroomBanner } from "@/components/sections/ShowroomBanner";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { SectionHead } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/metadata";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = pageMetadata({
  title: "About Gee Tashu Furniture — Seating Maker in Meerut",
  description:
    "Gee Tashu Furniture makes ergonomic office and institutional seating in Meerut: 300+ models for offices, hotels, hospitals, schools and government.",
  path: "/about",
  image: {
    src: "/images/lifestyle/hero-cover-wide.jpg",
    alt: "Gee Tashu Diamond Series executive chair in tan",
  },
});

/** The three points of the mission and vision in CONTENT.md §1. */
const mission = [
  {
    title: "Superior ergonomics",
    text: "Sustainable products that combine quality and design with superior ergonomics, to maximise productivity by minimising fatigue and discomfort.",
  },
  {
    title: "Care for the environment",
    text: "Eco-friendly materials and manufacturing processes that help preserve the environment.",
  },
  {
    title: "Continuous research",
    text: "Research and innovation with the emphasis on extreme ergonomics, individual adaptability and response to design.",
  },
];

/** TODO(content): founding year, and which test organisations may be named. */
export default async function AboutPage() {
  const { stats } = await getSettings();

  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }]}
        eyebrow="About Gee Tashu"
        title={
          <>
            Reinventing the way we <em>sit.</em>
          </>
        }
        lead="Ergonomic seating from Meerut, for every kind of space."
        photo="/images/lifestyle/hero-cover-wide.jpg"
      />

      <section aria-labelledby="story-title" className="section-y">
        <div className="wrap grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead
              id="story-title"
              eyebrow="Our story"
              title="A chair should keep you *fresh.*"
              className="mb-5 lg:mb-7"
            />
            <div className="flex max-w-140 flex-col gap-4.5 text-lead text-ink/80">
              <p>
                Gee Tashu Furniture set out to reinvent seating for every kind
                of space, balancing comfort and health, sustainability, ease of
                use, posture and design.
              </p>
              <p>
                Our research team has invested thousands of hours so that a Gee
                Tashu chair keeps you fresh and performing at your best. Every
                chair follows psychological and physiological principles of
                engineering and product design.
              </p>
              <p>
                Quality and service have been priorities from day one, and our
                products meet the test procedures laid down by testing
                organisations.
              </p>
            </div>
            <TextLink href="/collections" className="mt-5">
              See the collections
            </TextLink>
          </Reveal>
          <ImageReveal className="h-100 rounded-panel md:h-130 lg:h-155">
            <Image
              src="/images/lifestyle/lifestyle-red-executive.jpg"
              alt="Red Diamond Series executive chair at an office desk"
              fill
              sizes="(min-width: 1024px) 620px, 95vw"
              className="object-cover object-[40%_50%]"
            />
          </ImageReveal>
        </div>

        <dl className="wrap mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 md:grid-cols-4 lg:mt-20 lg:pt-10">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1.5 text-small text-muted">{label}</dt>
              <dd className="font-serif text-stat text-esp-950">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="mission-title" className="bg-sand section-y">
        <div className="wrap">
          <Reveal>
            <SectionHead
              id="mission-title"
              eyebrow="Mission & vision"
              title="What we work *towards.*"
            />
          </Reveal>
          <NumberedList items={mission} />
        </div>
      </section>

      <ShowroomBanner />
      <TrustedBy />
      <CtaBand />
    </>
  );
}
