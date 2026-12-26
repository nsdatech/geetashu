import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Spaces } from "@/components/sections/Spaces";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects & Sectors We Furnish | Gee Tashu",
  description:
    "Gee Tashu seating for architects, hotels, airports, hospitals, PSUs, multinationals, government agencies and educational institutions.",
  path: "/projects",
  image: {
    src: "/images/lifestyle/lifestyle-silver.jpg",
    alt: "Grey high-back Gee Tashu chairs in an office",
  },
});

/** TODO(content): client logos and project photos, once there is permission to show them. */
export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Projects", href: "/projects" }]}
        eyebrow="Projects"
        title={
          <>
            From the cabin to the <em>campus</em>
          </>
        }
        lead="Seating for offices, institutions and public spaces, from one range of 300+ models."
        cutout="/images/products/clean/p105-00.jpg"
      />
      <TrustedBy />
      <div className="bg-sand">
        <Spaces />
      </div>
      <div className="pt-18 lg:pt-28">
        <CtaBand whatsappText="Hi Gee Tashu, I need seating for a project." />
      </div>
    </>
  );
}
