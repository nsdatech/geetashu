import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gee Tashu Furniture — Ergonomic Office & Executive Chairs, Meerut",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
