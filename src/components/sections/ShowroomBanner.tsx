import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** The fades are stronger than in the prototype so the text passes AA on the bright photo. */
export function ShowroomBanner() {
  return (
    <section
      aria-labelledby="showroom-title"
      className="relative flex h-130 items-end overflow-hidden bg-esp-950 pb-10 text-on-dark lg:h-160 lg:items-center lg:pb-0"
    >
      <Image
        src="/images/lifestyle/lifestyle-quilted-office.jpg"
        alt="Quilted Ergo Series chair in a glass-walled office"
        fill
        sizes="100vw"
        className="object-cover object-[center_60%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-b from-esp-950/10 via-esp-950/75 via-48% to-esp-950/90 lg:bg-linear-to-r lg:from-esp-950/90 lg:via-esp-950/65 lg:via-45% lg:to-transparent lg:to-80%"
      />
      <div className="relative wrap">
        <Reveal>
          <Eyebrow tone="dark">Showroom · Meerut</Eyebrow>
          <h2
            id="showroom-title"
            className="mt-4.5 mb-7 max-w-155 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] font-light tracking-[-0.03em]"
          >
            Designed for the best comfort at work.
          </h2>
          <Button href="/contact" iconRight={<ArrowRight aria-hidden />}>
            Book a showroom visit
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
