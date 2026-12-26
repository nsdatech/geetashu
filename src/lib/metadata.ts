import type { Metadata } from "next";

/** Title, description, canonical URL and share card for an inner page. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  /** TODO(P16): replaced by the generated next/og images. */
  image?: { src: string; alt: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Gee Tashu Furniture",
      url: path,
      title,
      description,
      ...(image && { images: [{ url: image.src, alt: image.alt }] }),
    },
  };
}
