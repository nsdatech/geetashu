import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import type { Crumb } from "@/lib/structured-data";

type PageHeroProps = {
  crumbs: Crumb[];
  eyebrow: string;
  /** Wrap the accent word in <em>. */
  title: ReactNode;
  lead?: string;
  /** Room photo: the hero turns espresso and the photo fades into it. */
  photo?: string;
  /** Product cut-out on stone, used when there is no photo. */
  cutout?: string;
  children?: ReactNode;
};

/** Opening of the series, space and content pages. The images are decorative. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  photo,
  cutout,
  children,
}: PageHeroProps) {
  const dark = Boolean(photo);

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        dark ? "bg-esp-900 text-on-dark" : "bg-stone",
      )}
    >
      {photo && (
        <div className="relative h-72 md:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[52%]">
          <Image
            src={photo}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-[30%_45%]"
          />
          <div
            aria-hidden
            // One pixel larger, or the photo's edge shows as a hairline.
            className="absolute -inset-px bg-linear-to-t from-esp-900 to-transparent to-40% lg:bg-linear-to-r lg:to-45%"
          />
        </div>
      )}
      <div
        className={cn(
          "relative wrap grid items-center gap-6 pt-3 pb-10 lg:grid-cols-2 lg:gap-12",
          dark ? "lg:min-h-135" : "lg:min-h-115",
        )}
      >
        <div className="flex h-full flex-col">
          <Breadcrumbs items={crumbs} tone={dark ? "dark" : "light"} />
          <div className="my-auto pt-5 lg:py-8">
            <Eyebrow tone={dark ? "dark" : "light"}>{eyebrow}</Eyebrow>
            <h1
              className={cn(
                "mt-4.5 font-serif text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[0.98] font-light tracking-[-0.035em] text-balance",
                dark
                  ? "text-on-dark [&_em]:text-cog-300"
                  : "text-esp-950 [&_em]:text-cog-700",
              )}
            >
              {title}
            </h1>
            {lead && (
              <p
                className={cn(
                  "mt-5 max-w-115 text-lead",
                  dark ? "text-on-dark/80" : "text-ink/80",
                )}
              >
                {lead}
              </p>
            )}
            {children}
          </div>
        </div>
        {!photo && cutout && (
          <div className="relative h-60 md:h-80 lg:h-95">
            <Image
              src={cutout}
              alt=""
              fill
              preload
              sizes="(min-width: 1024px) 420px, 80vw"
              className="object-contain mix-blend-multiply"
            />
          </div>
        )}
      </div>
    </section>
  );
}
