import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { navSeries, navSpaces, siteSettings } from "@/lib/site";

const shell = {
  series: navSeries,
  spaces: navSpaces,
  settings: siteSettings,
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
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
      <MobileActionBar settings={siteSettings} />
    </>
  );
}
