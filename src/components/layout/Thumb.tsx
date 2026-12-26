import Image from "next/image";
import { cn } from "@/lib/cn";

/** Small product cut-out on a stone tile. Decorative: the name sits beside it. */
export function Thumb({
  src,
  sizes,
  className,
}: {
  src: string;
  sizes: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative block shrink-0 overflow-hidden rounded-thumb bg-stone",
        className,
      )}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        className="object-contain p-[8%] mix-blend-multiply"
      />
    </span>
  );
}
