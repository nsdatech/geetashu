import type { BackType, Product } from "@/lib/schemas";

export const backTypeLabels: Record<BackType, string> = {
  high: "High-back",
  mid: "Mid-back",
  low: "Low-back",
  visitor: "Visitor chair",
  stool: "Stool",
  sofa: "Sofa",
  lounge: "Lounge chair",
  table: "Table",
  desk: "Desk",
  storage: "Storage",
  other: "Furniture",
};

type WithImages = Pick<Product, "images">;

/** The cut-out to show on cards; undefined when a product has no image yet. */
export function mainImage({ images }: WithImages) {
  return images.find((image) => image.kind === "main") ?? images[0];
}

export function detailImage({ images }: WithImages) {
  return images.find((image) => image.kind === "detail");
}

/** Products for the given codes, in that order. Unknown codes are left out. */
export function pickByCode<P extends Pick<Product, "code">>(
  products: P[],
  codes: readonly string[],
): P[] {
  const byCode = new Map(products.map((product) => [product.code, product]));
  return codes.flatMap((code) => byCode.get(code) ?? []);
}
