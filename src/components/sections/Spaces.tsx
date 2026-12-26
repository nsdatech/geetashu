import { Reveal } from "@/components/motion/Reveal";
import { SpaceCard } from "@/components/product/SpaceCard";
import { SectionHead } from "@/components/ui/SectionHead";
import { getSpaces } from "@/lib/queries";

export async function Spaces() {
  const spaces = await getSpaces();

  return (
    <section aria-labelledby="spaces-title" className="section-y">
      <div className="wrap">
        <Reveal>
          <SectionHead
            id="spaces-title"
            eyebrow="Shop by space"
            title="Seating for every *space.*"
            action={
              <p className="max-w-130 text-body text-muted md:text-lead">
                From the corner cabin to the classroom and the café, choose by
                the room you&apos;re furnishing.
              </p>
            }
          />
        </Reveal>
        <Reveal
          as="ul"
          stagger
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-4.5"
        >
          {spaces.map((space, i) => (
            <li key={space.slug}>
              <SpaceCard space={space} alt={i % 2 === 1} />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
