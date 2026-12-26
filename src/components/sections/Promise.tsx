import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { TextLink } from "@/components/ui/TextLink";

/** From the mission and vision in CONTENT.md §1. */
const pillars = [
  {
    title: "Superior ergonomics",
    text: "Designed to reduce fatigue and discomfort, so people do their best work.",
  },
  {
    title: "Eco-friendly materials",
    text: "A commitment to the environment in our materials and manufacturing.",
  },
  {
    title: "Tested quality",
    text: "Products that meet the test procedures laid down by testing organisations.",
  },
  {
    title: "Constant innovation",
    text: "Ongoing research into new designs that respond to how people sit.",
  },
];

// Not called "Promise", which would shadow the built-in.
export function OurPromise() {
  return (
    <section aria-labelledby="promise-title" className="section-y">
      <div className="wrap">
        <Reveal>
          <SectionHead
            id="promise-title"
            eyebrow="Our promise"
            title={"Made to keep you\n*fresh*, every time."}
            action={<TextLink href="/about">About Gee Tashu</TextLink>}
          />
        </Reveal>
        <Reveal
          as="ul"
          stagger
          className="grid border-t border-line sm:grid-cols-2 sm:gap-x-7 lg:grid-cols-4"
        >
          {pillars.map((pillar, i) => (
            <li
              key={pillar.title}
              className="border-b border-line py-6 lg:border-b-0 lg:pt-8.5 lg:pb-2.5"
            >
              <span
                aria-hidden
                className="font-serif text-ui text-cog-700 italic"
              >
                0{i + 1}
              </span>
              <h3 className="mt-2 mb-2.5 font-serif text-h3 text-esp-950">
                {pillar.title}
              </h3>
              <p className="max-w-90 text-ui text-muted lg:max-w-68">
                {pillar.text}
              </p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
