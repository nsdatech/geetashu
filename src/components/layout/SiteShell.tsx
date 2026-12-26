import type { ReactNode } from "react";
import { getSeatingSeries, getSettings, getSpaces } from "@/lib/queries";
import { toNavSeries, toNavSpace, toShellSettings } from "@/lib/site";
import { Analytics } from "./Analytics";
import { AnnouncementBar } from "./AnnouncementBar";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileActionBar } from "./MobileActionBar";

/** Header, footer and action bar around every public page and the 404 page. */
export async function SiteShell({
  children,
  solidHeader = false,
}: {
  children: ReactNode;
  /** For the 404 page, which has no route segment for the header to go by. */
  solidHeader?: boolean;
}) {
  const [series, spaces, settings] = await Promise.all([
    getSeatingSeries(),
    getSpaces(),
    getSettings(),
  ]);
  const shell = {
    series: series.map(toNavSeries),
    spaces: spaces.map(toNavSpace),
    settings: toShellSettings(settings),
  };

  return (
    <>
      <AnnouncementBar />
      <Header {...shell} solid={solidHeader} />
      {/* One <main> here, not in pages: Next keeps recently visited pages in
          the DOM, and the skip link needs a single #main. */}
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer {...shell} />
      <MobileActionBar settings={shell.settings} />
      <Analytics />
    </>
  );
}
