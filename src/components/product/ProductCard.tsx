import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ProductCardItem } from "@/lib/products";
import { AddToQuoteIcon } from "./AddToQuote";

type ProductCardProps = {
  product: ProductCardItem;
  /** Darker stone, for alternating cards. */
  alt?: boolean;
  sizes?: string;
};

const imageClasses =
  "object-contain mix-blend-multiply transition duration-500 ease-soft";

export function ProductCard({
  product,
  alt = false,
  sizes = "(min-width: 1024px) 300px, (min-width: 768px) 32vw, 45vw",
}: ProductCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card p-3.5 pb-4 md:p-5",
        alt ? "bg-stone-2" : "bg-stone",
      )}
    >
      <div className="relative mt-10 mb-3.5 h-38 md:mt-7 md:h-57.5">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes={sizes}
            className={cn(
              imageClasses,
              "group-hover:-translate-y-1 group-hover:scale-105",
              product.hoverImage && "group-hover:opacity-0",
            )}
          />
        ) : (
          <p className="flex h-full items-center justify-center text-center text-small text-ink/75">
            Photo on request
          </p>
        )}
        {product.hoverImage && (
          <Image
            src={product.hoverImage}
            alt=""
            fill
            sizes={sizes}
            className={cn(imageClasses, "opacity-0 group-hover:opacity-100")}
          />
        )}
      </div>
      <h3 className="font-serif text-[1.125rem] leading-snug text-esp-950">
        {/* The link covers the card; the button below sits on top of it. */}
        <Link
          href={`/products/${product.slug}`}
          className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-cog-500"
        >
          {product.code}
        </Link>
      </h3>
      <p className="text-small leading-snug text-ink/75">{product.type}</p>
      <div className="absolute top-2 right-2 md:top-3 md:right-3">
        <AddToQuoteIcon code={product.code} />
      </div>
    </article>
  );
}
