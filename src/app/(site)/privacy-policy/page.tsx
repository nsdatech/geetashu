import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { telHref } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Privacy policy | Gee Tashu Furniture",
    description:
      "What Gee Tashu Furniture collects through this website, why, and how to have it deleted.",
    path: "/privacy-policy",
  }),
  robots: { index: false, follow: true },
};

/**
 * Describes what the code does: keep it in step with lib/schemas, lib/email,
 * lib/rate-limit, lib/quote-store and lib/analytics.
 * TODO(content): legal company name, retention period and client approval.
 */
export default async function PrivacyPolicyPage() {
  const { phones, address, email } = await getSettings();

  const statistics: LegalSection = {
    title: "Visitor statistics",
    body: (
      <p>
        We use Google Analytics to see which pages are visited and which buttons
        are used. It sets cookies and sends usage data to Google. We never send
        it what you type into a form.
      </p>
    ),
  };

  const sections: LegalSection[] = [
    {
      title: "Who we are",
      body: (
        <p>
          This website belongs to Gee Tashu Furniture,{" "}
          {`${address.lines.join(", ")}.`}
        </p>
      ),
    },
    {
      title: "What you give us",
      body: (
        <>
          <p>We only receive contact details when you send a form:</p>
          <ul>
            <li>
              Quote request: name, mobile number, city, type of requirement and
              your list of models. If you add them, also your company, timeline
              and message.
            </li>
            <li>
              Contact form: name, mobile number and message. If you add it, also
              your email address.
            </li>
            <li>
              Catalogue download: your mobile number, only if you choose to
              leave it. The download works without it.
            </li>
          </ul>
          <p>
            With a quote request we also store which form it came from and, if
            you arrived through one of our campaigns, the details of that
            campaign.
          </p>
        </>
      ),
    },
    {
      title: "Why we use it",
      body: (
        <p>
          To answer your enquiry, prepare a quotation and contact you about it.
          We store your contact details only if you agree to this in the form.
        </p>
      ),
    },
    {
      title: "What stays in your browser",
      body: (
        <p>
          Your quote list (model codes and quantities) is kept in your own
          browser until you send or empty it. Campaign details, if there are
          any, are kept until you close the tab.
        </p>
      ),
    },
    {
      title: "Protection against misuse",
      body: (
        <p>
          To stop automated messages we count how many forms are sent from one
          internet connection. For this we use a scrambled form of your IP
          address, not the address itself.
        </p>
      ),
    },
    // Only true once the tag is on the site, see components/layout/Analytics.
    ...(process.env.NEXT_PUBLIC_GA_ID ? [statistics] : []),
    {
      title: "Other services",
      body: (
        <>
          <p>
            Service providers host this website, store the enquiries and deliver
            our notification emails. They handle your details for us.
          </p>
          <p>
            The map on the contact page comes from Google and loads only when
            you ask for it. Links to WhatsApp, Instagram and GeM open those
            services, which have their own privacy policies.
          </p>
        </>
      ),
    },
    {
      title: "How long we keep it",
      body: (
        <p>To be confirmed. The period will be stated in the final version.</p>
      ),
    },
    {
      title: "Seeing, correcting or deleting your details",
      body: (
        <p>
          Call{" "}
          <a href={telHref(phones[0])} className="whitespace-nowrap">
            {phones[0]}
          </a>
          {email !== "TODO_VERIFY" && (
            <>
              , write to <a href={`mailto:${email}`}>{email}</a>
            </>
          )}{" "}
          or use the <Link href="/contact">contact form</Link>, and tell us the
          mobile number you used. You can also withdraw your consent this way.
        </p>
      ),
    },
  ];

  return (
    <LegalPage
      title="Privacy *policy*"
      label="Privacy policy"
      path="/privacy-policy"
      lead="What we collect through this website, why, and how to have it deleted."
      sections={sections}
    />
  );
}
