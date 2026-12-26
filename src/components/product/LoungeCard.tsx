import Image from "next/image";
import Link from "next/link";
import { backTypeLabels, mainImage } from "@/lib/products";
import type { Product } from "@/lib/schemas";

type LoungeCardProps = {
  product: Pick<Product, "slug" | "code" | "name" | "backType" | "images">;
  sizes: string;
};

/** Dark card with the cut-out in a sand well, for espresso sections. */
export function LoungeCard({ product, sizes }: LoungeCardProps) {
  const image = mainImage(product);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-75 flex-col rounded-card bg-esp-700 p-4.5"
    >
      <span className="relative mb-3.5 block flex-1 overflow-hidden rounded-input bg-sand">
        {image && (
          <Image
            src={image.src}
            alt=""
            fill
            sizes={sizes}
            className="object-contain p-[7%] mix-blend-multiply transition-transform duration-500 ease-soft group-hover:scale-105"
          />
        )}
      </span>
      <h3 className="font-serif text-[1.125rem] leading-snug text-on-dark">
        {product.code}
      </h3>
      <p className="text-small text-on-dark-muted">
        {product.name ?? backTypeLabels[product.backType]}
      </p>
    </Link>
  );
}
