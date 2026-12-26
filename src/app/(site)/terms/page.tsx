import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Terms of use | Gee Tashu Furniture",
    description: "The terms for using the Gee Tashu Furniture website.",
    path: "/terms",
  }),
  robots: { index: false, follow: true },
};

/** TODO(content): legal name, GST number, liability and governing law, from the client. */
const sections: LegalSection[] = [
  {
    title: "About this website",
    body: (
      <p>
        This website presents the range of Gee Tashu Furniture and lets you ask
        for a quotation. Nothing can be bought or paid for here.
      </p>
    ),
  },
  {
    title: "Product information",
    body: (
      <p>
        Models, codes and photos come from our printed catalogue. Colours can
        look different on a screen, and models can change. Please confirm the
        details that matter to you before you order.
      </p>
    ),
  },
  {
    title: "Quote requests",
    body: (
      <p>
        A quote request is an enquiry, not an order, and does not bind you or
        us. Prices, delivery and warranty are not stated on this website; ask
        for them with your quotation.
      </p>
    ),
  },
  {
    title: "Orders on GeM",
    body: (
      <p>
        Orders placed on the Government e-Marketplace follow the terms of that
        platform.
      </p>
    ),
  },
  {
    title: "Text, photos and logo",
    body: (
      <p>
        Please ask us before you use the text, photos or logo of this website
        for anything other than choosing or specifying our furniture.
      </p>
    ),
  },
  {
    title: "Links to other websites",
    body: (
      <p>
        Some links lead to services we do not run, such as GeM, WhatsApp,
        Instagram and Google Maps. Their own terms apply there.
      </p>
    ),
  },
  {
    title: "Your details",
    body: (
      <p>
        Our <Link href="/privacy-policy">privacy policy</Link> explains how we
        handle what you send us.
      </p>
    ),
  },
  {
    title: "Questions",
    body: (
      <p>
        Ask us anything about these terms through the{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of *use*"
      label="Terms"
      path="/terms"
      lead="What to expect from this website, in plain words."
      sections={sections}
    />
  );
}
