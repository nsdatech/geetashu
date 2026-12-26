import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Series } from "@/lib/schemas";

type SeriesCardProps = {
  series: Pick<
    Series,
    "slug" | "name" | "number" | "positioning" | "cardImage"
  >;
  /** Darker stone, for alternating cards. */
  alt?: boolean;
  /** Tighter below `sm`, for two columns on a phone. */
  compact?: boolean;
  sizes: string;
};

export function SeriesCard({
  series,
  alt = false,
  compact = false,
  sizes,
}: SeriesCardProps) {
  return (
    <Link
      href={`/collections/${series.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card p-5 pb-5.5",
        alt ? "bg-stone-2" : "bg-stone",
        compact && "max-sm:p-4",
      )}
    >
      {series.number && (
        <span
          aria-hidden
          className="text-[0.75rem] tracking-widest text-ink/75"
        >
          {String(series.number).padStart(2, "0")}
        </span>
      )}
      <span
        className={cn(
          "relative mt-1.5 mb-3.5 block h-57.5",
          compact && "max-sm:h-38",
        )}
      >
        <Image
          src={series.cardImage}
          alt=""
          fill
          sizes={sizes}
          className="object-contain mix-blend-multiply transition-transform duration-500 ease-soft group-hover:-translate-y-1 group-hover:scale-105"
        />
      </span>
      <h3 className="font-serif text-h3 text-esp-950">{series.name}</h3>
      <p
        className={cn(
          "mt-1 pr-11 text-small text-ink/75",
          compact && "max-sm:pr-0",
        )}
      >
        {series.positioning}
      </p>
      <span
        aria-hidden
        className={cn(
          "absolute right-4.5 bottom-5.5 flex size-9 items-center justify-center rounded-pill bg-paper text-ink transition-colors duration-200 group-hover:bg-esp-950 group-hover:text-on-dark",
          compact && "max-sm:hidden",
        )}
      >
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}
