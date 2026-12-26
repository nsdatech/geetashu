import { Reveal } from "@/components/motion/Reveal";

/** Three points or steps in a row, each under a hairline. */
export function NumberedList({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <Reveal as="ol" stagger className="grid gap-6 lg:grid-cols-3 lg:gap-7.5">
      {items.map(({ title, text }, i) => (
        <li key={title} className="border-t border-line pt-5 lg:pt-7">
          <span aria-hidden className="font-serif text-ui text-cog-700 italic">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-2 mb-2.5 font-serif text-h3 text-esp-950">
            {title}
          </h3>
          <p className="max-w-95 text-ink/75">{text}</p>
        </li>
      ))}
    </Reveal>
  );
}
