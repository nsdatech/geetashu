import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { Space } from "@/lib/schemas";

type SpaceCardProps = {
  space: Pick<Space, "slug" | "name" | "line" | "image">;
  /** Darker stone, for alternating cards. */
  alt?: boolean;
};

export function SpaceCard({ space, alt = false }: SpaceCardProps) {
  return (
    <Link
      href={`/spaces/${space.slug}`}
      className={cn(
        "group grid h-full min-h-45 grid-cols-[1fr_120px] items-center gap-3 overflow-hidden rounded-card p-5.5 lg:min-h-55 lg:py-6.5 xl:grid-cols-[1fr_150px] xl:pr-6.5 xl:pl-7.5",
        alt ? "bg-stone-2" : "bg-stone",
      )}
    >
      <div>
        <h3 className="font-serif text-[clamp(1.375rem,2vw,1.6875rem)] leading-[1.1] tracking-[-0.01em] text-esp-950">
          {space.name}
        </h3>
        <p className="mt-2 mb-4 text-small text-ink/75">{space.line}</p>
        <span
          aria-hidden
          className="inline-flex items-center gap-2 border-b border-current pb-1 text-small font-medium"
        >
          Explore
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
      <span className="relative block h-32.5 lg:h-42.5">
        <Image
          src={space.image}
          alt=""
          fill
          sizes="150px"
          className="object-contain mix-blend-multiply transition-transform duration-500 ease-soft group-hover:-translate-y-1 group-hover:scale-105"
        />
      </span>
    </Link>
  );
}
