import {
  Building2,
  DraftingCompass,
  Factory,
  GraduationCap,
  Hospital,
  Hotel,
  Landmark,
  Plane,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { GemBadge } from "@/components/ui/GemBadge";
import { SectionHead } from "@/components/ui/SectionHead";
import { getSettings } from "@/lib/queries";

// Sectors only. TODO(content): client names and logos need the client's permission.
const sectors = [
  { icon: DraftingCompass, label: "Architects & interior designers" },
  { icon: Hotel, label: "Hotels" },
  { icon: Plane, label: "Airports" },
  { icon: Hospital, label: "Hospitals" },
  { icon: Factory, label: "Major PSUs" },
  { icon: Building2, label: "Multinationals" },
  { icon: Landmark, label: "Government agencies" },
  { icon: GraduationCap, label: "Educational institutions" },
];

export async function TrustedBy() {
  const { gemUrl } = await getSettings();

  return (
    <section aria-labelledby="trusted-title" className="section-y">
      <div className="wrap grid items-start gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-15">
        <Reveal>
          <SectionHead
            id="trusted-title"
            eyebrow="Trusted by"
            title="The first choice of those who *furnish* India."
            lead="Quality and service have topped our list since day one, and our products meet the test procedures set by testing organisations."
            className="mb-7.5 lg:mb-7.5"
          />
          <GemBadge gemUrl={gemUrl} />
        </Reveal>

        <Reveal
          as="ul"
          stagger
          className="grid grid-cols-2 border-t border-l border-line md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
        >
          {sectors.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex min-h-30 flex-col justify-between gap-6 border-r border-b border-line px-4 py-5 lg:min-h-37.5 lg:px-5.5 lg:py-7"
            >
              <Icon aria-hidden className="size-6.5 text-cog-500" />
              <span className="font-serif text-[1.125rem] leading-[1.15] text-esp-950 xl:text-[1.25rem]">
                {label}
              </span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
