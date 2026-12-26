import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { AccentText } from "@/components/ui/SectionHead";
import { telHref, whatsappHref } from "@/lib/contact";
import { getSettings } from "@/lib/queries";

/** Closing panel on catalogue pages: quote first, then WhatsApp or a call. */
export async function CtaBand({
  whatsappText = "Hi Gee Tashu, I need help choosing furniture.",
}: {
  whatsappText?: string;
}) {
  const { phones, whatsapp } = await getSettings();
  const chat = whatsappHref(whatsapp, whatsappText);

  return (
    <section aria-label="Request a quote" className="wrap pb-18 lg:pb-28">
      <Reveal className="flex flex-col gap-7 rounded-panel bg-esp-950 p-7 text-on-dark md:p-11 lg:flex-row lg:items-center lg:justify-between lg:p-14">
        <div>
          <h2 className="max-w-150 font-serif text-[clamp(2.125rem,3.6vw,3.25rem)] leading-[1.05] font-light tracking-[-0.025em]">
            <AccentText tone="dark">
              Furnishing more than one *room?*
            </AccentText>
          </h2>
          <p className="mt-3.5 max-w-125 text-on-dark-muted">
            Send us your list of models and quantities. Our team will come back
            with options and pricing.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button href="/quote" iconRight={<ArrowRight aria-hidden />}>
            Get a quote
          </Button>
          {chat ? (
            <Button
              href={chat}
              variant="ghost-light"
              iconLeft={<MessageCircle aria-hidden />}
            >
              WhatsApp us
            </Button>
          ) : (
            <Button
              href={telHref(phones[0])}
              variant="ghost-light"
              iconLeft={<Phone aria-hidden />}
            >
              {phones[0]}
            </Button>
          )}
        </div>
      </Reveal>
    </section>
  );
}
