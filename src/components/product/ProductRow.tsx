import { SectionHead } from "@/components/ui/SectionHead";
import { SwipeRow, swipeItem } from "@/components/ui/SwipeRow";
import { TextLink } from "@/components/ui/TextLink";
import { cn } from "@/lib/cn";
import type { ProductCardItem } from "@/lib/products";
import { ProductCard } from "./ProductCard";

/** Heading and up to four products; a swipe row on mobile. Hidden when empty. */
export function ProductRow({
  id,
  title,
  products,
  link,
}: {
  id: string;
  title: string;
  products: ProductCardItem[];
  link?: { href: string; label: string };
}) {
  if (products.length === 0) return null;

  return (
    <section aria-labelledby={id} className="wrap">
      <SectionHead
        id={id}
        title={title}
        action={link && <TextLink href={link.href}>{link.label}</TextLink>}
        className="mb-7 lg:mb-9"
      />
      <SwipeRow className="lg:grid-cols-4">
        {products.map((product, i) => (
          <li
            key={product.code}
            className={cn(swipeItem, "w-[62%] sm:w-[40%] md:w-[30%]")}
          >
            <ProductCard
              product={product}
              alt={i % 2 === 1}
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 35vw, 60vw"
            />
          </li>
        ))}
      </SwipeRow>
    </section>
  );
}
