"use client";

import Script from "next/script";
import { useEffect } from "react";
import { linkEvent, rememberUtm, track } from "@/lib/analytics";

/** TODO(env): set NEXT_PUBLIC_GA_ID. Without it no script loads and nothing is sent. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Google tag for the public pages, plus one listener for call, WhatsApp and map links. */
export function Analytics() {
  useEffect(() => {
    rememberUtm();
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link) return;
      const name =
        link.dataset.track === "directions"
          ? "directions_click"
          : linkEvent(link.href);
      if (name) track(name, { page: window.location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script id="ga-init">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",${JSON.stringify(GA_ID)});`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
      />
    </>
  );
}
