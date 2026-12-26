import { Analytics } from "@/components/layout/Analytics";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { getSeatingSeries, getSettings, getSpaces } from "@/lib/queries";
import { toNavSeries, toNavSpace, toShellSettings } from "@/lib/site";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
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
      <Header {...shell} />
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
