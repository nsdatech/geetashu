import { Download, MessageCircle } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { whatsappHref } from "@/lib/contact";
import { getSettings } from "@/lib/queries";
import { QuoteForm } from "./QuoteForm";

const titleClasses =
  "mt-4 font-serif text-[clamp(2.25rem,3.2vw,2.75rem)] leading-[1.05] font-light tracking-[-0.02em]";

export async function CatalogueQuote() {
  const { phones, whatsapp } = await getSettings();
  const chat = whatsappHref(
    whatsapp,
    "Hi Gee Tashu, please send me your catalogue.",
  );

  return (
    <section aria-label="Catalogue and quote request">
      <Reveal stagger className="wrap grid gap-5.5 lg:grid-cols-[1fr_1.15fr]">
        <div className="relative flex min-h-115 flex-col overflow-hidden rounded-panel bg-esp-950 p-8 text-on-dark lg:min-h-140 lg:p-12">
          <Eyebrow tone="dark">Catalogue</Eyebrow>
          <h2 className={`${titleClasses} max-w-80`}>
            The complete Gee Tashu catalogue
          </h2>
          <p className="mt-3.5 max-w-75 text-on-dark-muted">
            114 pages of chairs, sofas, tables and institutional furniture, with
            every model code.
          </p>
          <Image
            src="/images/lifestyle/catalogue-cover.jpg"
            alt=""
            width={425}
            height={600}
            sizes="190px"
            className="absolute right-11 bottom-33 hidden w-47.5 -rotate-6 rounded-thumb shadow-book md:block"
          />
          <div className="relative mt-auto flex flex-wrap gap-3 pt-10">
            <Button href="/catalogue" iconLeft={<Download aria-hidden />}>
              Download catalogue
            </Button>
            {chat && (
              <Button
                href={chat}
                variant="ghost-light"
                iconLeft={<MessageCircle aria-hidden />}
              >
                Get it on WhatsApp
              </Button>
            )}
          </div>
        </div>

        <div className="rounded-panel bg-sand p-5 pt-7 sm:p-7 lg:p-11">
          <Eyebrow>Request a quote</Eyebrow>
          <h2 className={`${titleClasses} text-esp-950`}>
            Tell us what you&apos;re furnishing.
          </h2>
          <p className="mt-2 mb-6.5 text-muted">
            Share your requirement and our team will get back with options and
            pricing.
          </p>
          <QuoteForm phone={phones[0]} whatsapp={whatsapp} source="home" />
        </div>
      </Reveal>
    </section>
  );
}
