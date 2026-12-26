import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Gee Tashu Furniture",
    short_name: "Gee Tashu",
    description:
      "Ergonomic executive, task, lounge and institutional seating from Meerut.",
    lang: "en-IN",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFDF9",
    theme_color: "#22150C",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
