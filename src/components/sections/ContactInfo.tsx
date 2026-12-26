import { MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { Reveal } from "@/components/motion/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";
import { instagramHref, telHref } from "@/lib/contact";
import { getSettings } from "@/lib/queries";

const linkClasses =
  "inline-flex min-h-12 items-center text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink";

/** TODO(content): showroom hours and the Google Maps link appear once settings have them. */
export async function ContactInfo() {
  const { address, phones, instagram, mapUrl, hours } = await getSettings();

  return (
    <section aria-label="Contact" className="section-y pt-4.5 lg:pt-5.5">
      <Reveal
        as="ul"
        stagger
        className="wrap grid gap-4 md:grid-cols-3 lg:gap-4.5"
      >
        <InfoCard icon={<MapPin aria-hidden />} title="Visit us">
          <address className="not-italic">
            {address.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          {hours && <p className="mt-2">{hours}</p>}
          {mapUrl && (
            <SmartLink
              href={mapUrl}
              data-track="directions"
              className={linkClasses}
            >
              Get directions
            </SmartLink>
          )}
        </InfoCard>
        <InfoCard icon={<Phone aria-hidden />} title="Call us">
          <ul className="flex flex-wrap gap-x-5">
            {phones.map((phone) => (
              <li key={phone}>
                <SmartLink
                  href={telHref(phone)}
                  className={`${linkClasses} whitespace-nowrap`}
                >
                  {phone}
                </SmartLink>
              </li>
            ))}
          </ul>
        </InfoCard>
        <InfoCard icon={<InstagramIcon />} title="Follow us">
          <SmartLink href={instagramHref(instagram)} className={linkClasses}>
            @{instagram}
          </SmartLink>
        </InfoCard>
      </Reveal>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="rounded-card border border-line p-6 text-ui text-muted">
      <span className="block text-cog-500 [&_svg]:size-5.5">{icon}</span>
      <h2 className="mt-3 mb-1.5 font-serif text-[1.25rem] text-esp-950">
        {title}
      </h2>
      {children}
    </li>
  );
}
