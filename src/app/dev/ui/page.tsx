import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Search,
  ShoppingBag,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { StackedLogo } from "@/components/brand/StackedLogo";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";
import { SectionHead } from "@/components/ui/SectionHead";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "UI playground",
  robots: { index: false, follow: false },
};

const swatches = [
  ["esp-950", "bg-esp-950"],
  ["esp-900", "bg-esp-900"],
  ["esp-800", "bg-esp-800"],
  ["esp-700", "bg-esp-700"],
  ["cog-700", "bg-cog-700"],
  ["cog-500", "bg-cog-500"],
  ["cog-300", "bg-cog-300"],
  ["cog-100", "bg-cog-100"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["line", "bg-line"],
  ["stone-2", "bg-stone-2"],
  ["stone", "bg-stone"],
  ["sand", "bg-sand"],
  ["paper", "bg-paper"],
] as const;

function Block({
  title,
  dark = false,
  children,
}: {
  title: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "border-t border-line py-12",
        dark && "bg-esp-900 text-on-dark",
      )}
    >
      <div className="wrap">
        <h2 className="mb-6 text-ui font-semibold">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function UiPlayground() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main id="main">
      <div className="wrap py-12">
        <Eyebrow>Development only</Eyebrow>
        <h1 className="mt-4 font-serif text-display text-esp-950">
          UI playground
        </h1>
      </div>

      <Block title="Logo">
        <div className="flex flex-wrap items-center gap-10">
          <Logo variant="dark" />
          <StackedLogo />
          <Logo variant="mark" className="h-16" />
          <Logo variant="mark" className="h-6" />
        </div>
      </Block>
      <Block title="Logo on espresso" dark>
        <div className="flex flex-wrap items-center gap-10">
          <Logo variant="light" />
          <Logo variant="mark-light" className="h-16" />
        </div>
      </Block>

      <Block title="Colour">
        <ul className="grid grid-cols-3 gap-3 md:grid-cols-5">
          {swatches.map(([name, className]) => (
            <li key={name} className="text-small">
              <span
                className={cn(
                  "mb-1.5 block h-16 rounded-thumb border border-line",
                  className,
                )}
              />
              {name}
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Type">
        <div className="space-y-6">
          <p className="font-serif text-display">Display</p>
          <p className="font-serif text-h2">Heading two</p>
          <p className="font-serif text-h3">Heading three</p>
          <p className="font-serif text-stat">300+</p>
          <p className="text-lead text-muted">Lead paragraph</p>
          <p className="text-body">Body text</p>
          <p className="text-small text-muted">Small text</p>
        </div>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button href="#main" iconRight={<ArrowRight aria-hidden />}>
            Explore collections
          </Button>
          <Button variant="espresso">Espresso</Button>
          <Button variant="outline">Outline</Button>
          <Button size="sm">Small</Button>
          <Button disabled>Disabled</Button>
          <TextLink href="#main">Text link</TextLink>
        </div>
      </Block>
      <Block title="Buttons on espresso" dark>
        <div className="flex flex-wrap items-center gap-3">
          <Button>Cognac</Button>
          <Button variant="ghost-light" iconLeft={<Download aria-hidden />}>
            Download catalogue
          </Button>
          <TextLink href="#main" tone="dark">
            Text link
          </TextLink>
          <IconButton
            tone="dark"
            label="Search"
            icon={<Search aria-hidden />}
          />
        </div>
      </Block>

      <Block title="Icon buttons and badges">
        <div className="flex flex-wrap items-center gap-4">
          <IconButton label="Search" icon={<Search aria-hidden />} />
          <IconButton
            label="Quote list, 3 items"
            icon={<ShoppingBag aria-hidden />}
            count={3}
          />
          <span className="rounded-card bg-stone p-4">
            <IconButton
              tone="solid"
              label="Open"
              icon={<ArrowUpRight aria-hidden />}
            />
          </span>
          <Badge>High-back</Badge>
          <Badge tone="outline">Mid-back</Badge>
          <Badge tone="espresso">GeM</Badge>
        </div>
      </Block>

      <Block title="Section heads">
        <SectionHead
          eyebrow="The collections"
          title={"Ten collections.\nOne standard of *comfort.*"}
          action={<TextLink href="#main">View all 300+ models</TextLink>}
        />
        <SectionHead
          align="center"
          eyebrow="Ergonomics"
          title="Engineered around the *human* body."
          lead="Designed so you stay fresh, focused and comfortable for hours."
        />
      </Block>
      <Block title="Section head on espresso" dark>
        <SectionHead
          tone="dark"
          eyebrow="The Lounge Series"
          title="Rest and *revive.*"
          lead="Lounge chairs and sofas for receptions and waiting areas."
          action={
            <TextLink href="#main" tone="dark">
              Explore lounge
            </TextLink>
          }
        />
      </Block>

      <Block title="Form controls">
        <div className="grid max-w-3xl gap-4 rounded-panel bg-sand p-7 md:grid-cols-2 md:p-11">
          <Input label="Full name" required autoComplete="name" />
          <Input
            label="Mobile number"
            required
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            error="Enter a 10-digit mobile number"
          />
          <Input label="City" hint="Where should we deliver?" />
          <Select
            label="Requirement"
            required
            options={[
              { value: "office", label: "Office" },
              { value: "institution", label: "Institution" },
            ]}
          />
          <Textarea label="Message" wrapperClassName="md:col-span-2" />
          <Checkbox
            required
            wrapperClassName="md:col-span-2"
            label={
              <>
                I agree to be contacted, as described in the{" "}
                <Link href="/privacy-policy" className="underline">
                  privacy policy
                </Link>
                .
              </>
            }
          />
          <Checkbox
            wrapperClassName="md:col-span-2"
            label="Checkbox with an error"
            error="Please tick this box"
          />
        </div>
      </Block>

      <Block title="Motion (scroll down; plays once)">
        <Reveal>
          <SectionHead eyebrow="Reveal" title="Fades *up* once." />
        </Reveal>
        <Reveal
          as="ul"
          stagger
          className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {["One", "Two", "Three", "Four"].map((name) => (
            <li key={name} className="rounded-card bg-stone p-8 text-h3">
              {name}
            </li>
          ))}
        </Reveal>
        <ImageReveal className="h-115 rounded-panel md:h-160">
          <Image
            src="/images/lifestyle/lifestyle-red-executive.jpg"
            alt="Diamond Series executive chair in red in an office"
            fill
            sizes="(min-width: 1368px) 1320px, 95vw"
            className="object-cover"
          />
        </ImageReveal>
      </Block>
    </main>
  );
}
