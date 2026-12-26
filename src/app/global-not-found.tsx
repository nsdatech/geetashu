import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { NotFoundMessage } from "@/components/sections/NotFoundMessage";
import RootLayout, { metadata as rootMetadata } from "./layout";

export { viewport } from "./layout";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "Page not found | Gee Tashu Furniture",
};

/** Every URL without a route. Next renders this file without any layout. */
export default function GlobalNotFound() {
  return (
    <RootLayout params={Promise.resolve({})}>
      <SiteShell solidHeader>
        <NotFoundMessage />
      </SiteShell>
    </RootLayout>
  );
}
