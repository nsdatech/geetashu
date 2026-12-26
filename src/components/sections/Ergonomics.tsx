import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { cn } from "@/lib/cn";

/**
 * Only what page 76 of the catalogue shows for the GHE-5093: headrest, mesh
 * back, and the caption "Adjustable armrest and seat (movement and rotation)".
 */
const features = [
  {
    title: "Supportive headrest",
    text: "A place to rest the neck when you lean back to think.",
  },
  {
    title: "Breathable mesh back",
    text: "Keeps air moving through long working days.",
  },
  {
    title: "Adjustable armrests",
    text: "Set them to your desk height to relax the shoulders.",
  },
  {
    title: "Adjustable seat",
    text: "Slides to the right depth behind the knees.",
  },
];

export function Ergonomics() {
  return (
    <section aria-labelledby="ergonomics-title" className="bg-sand section-y">
      <div className="wrap">
        <Reveal>
          <SectionHead
            id="ergonomics-title"
            align="center"
            eyebrow="Ergonomics"
            title="Engineered around the *human* body."
            lead="Every Gee Tashu chair follows psychological and physiological principles of engineering, so you stay fresh, focused and comfortable for hours."
          />
        </Reveal>

        <div className="grid items-center gap-y-6 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-7.5">
          {/* The wrapper needs its own background: while it animates, the
              multiply blend cannot see the section behind it. */}
          <Reveal className="relative flex h-105 items-center justify-center bg-sand lg:order-2 lg:h-160">
            <span
              aria-hidden
              className="absolute size-90 bg-[radial-gradient(closest-side,var(--color-paper),transparent)] xl:size-130"
            />
            <Image
              src="/images/products/clean/p076-00.jpg"
              alt="Ergo Series GHE-5093 high-back mesh chair with headrest"
              width={355}
              height={632}
              sizes="(min-width: 1024px) 315px, 214px"
              className="relative h-95 w-auto mix-blend-multiply lg:h-140"
            />
          </Reveal>
          <FeatureList start={0} className="lg:order-1 lg:text-right" />
          <FeatureList start={2} className="lg:order-3" />
        </div>
      </div>
    </section>
  );
}

function FeatureList({
  start,
  className,
}: {
  start: number;
  className: string;
}) {
  return (
    <Reveal
      as="ul"
      stagger
      className={cn("flex flex-col gap-6 lg:gap-9.5", className)}
    >
      {features.slice(start, start + 2).map((feature, i) => (
        <li key={feature.title} className="border-t border-line pt-4.5">
          <span aria-hidden className="font-serif text-ui text-cog-700 italic">
            0{start + i + 1}
          </span>
          <h3 className="mt-0.5 mb-1.5 font-serif text-h3 text-esp-950">
            {feature.title}
          </h3>
          <p className="text-ui text-muted">{feature.text}</p>
        </li>
      ))}
    </Reveal>
  );
}
