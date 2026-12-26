"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/schemas";

/** Large photo on stone, with thumbnails when there is more than one. */
export function ProductGallery({ images }: Pick<Product, "images">) {
  const [active, setActive] = useState(0);
  const image = images[active];

  return (
    <div>
      <div className="relative h-95 overflow-hidden rounded-panel bg-stone md:h-130 lg:h-150">
        {image ? (
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            // The first photo is the largest thing on the page.
            preload={active === 0}
            sizes="(min-width: 1024px) 560px, 90vw"
            className={
              image.kind === "lifestyle"
                ? "object-cover"
                : "object-contain p-8 mix-blend-multiply md:p-14"
            }
          />
        ) : (
          <p className="flex h-full items-center justify-center text-ink/75">
            Photo on request
          </p>
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex flex-wrap gap-3">
          {images.map(({ src, kind }, i) => (
            <li key={src}>
              <button
                type="button"
                aria-label={`Show photo ${i + 1} of ${images.length}${kind === "detail" ? ", detail" : ""}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "relative block size-20 overflow-hidden rounded-thumb border bg-stone transition-colors",
                  i === active ? "border-esp-950" : "border-transparent",
                )}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain p-2 mix-blend-multiply"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
