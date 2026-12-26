import type { Metadata, Viewport } from "next";
import { SkipLink } from "@/components/layout/SkipLink";
import { cn } from "@/lib/cn";
import { siteUrl } from "@/lib/structured-data";
import { fraunces, interTight } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Gee Tashu Furniture — Ergonomic Office & Executive Chairs, Meerut",
  icons: { icon: "/favicon.svg", apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  // Same value as --color-esp-900; browser chrome cannot read CSS variables.
  themeColor: "#22150C",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={cn(fraunces.variable, interTight.variable)}>
      <body>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
