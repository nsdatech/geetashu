"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SmartLink } from "@/components/ui/SmartLink";

/**
 * Google map that loads only on request: nothing reaches Google, and nothing
 * slows the page down, until the visitor asks for it.
 */
export function ShowroomMap({
  address,
  directionsUrl,
}: {
  address: string[];
  directionsUrl: string;
}) {
  const [shown, setShown] = useState(false);
  const query = encodeURIComponent(address.join(", "));

  return (
    <div className="overflow-hidden rounded-panel bg-stone">
      {shown ? (
        <iframe
          // The button that had the focus is gone, so the map takes it.
          ref={(frame) => frame?.focus()}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          title="Map of the Gee Tashu showroom in Meerut"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="block h-80 w-full lg:h-105"
        />
      ) : (
        <div className="flex h-80 flex-col items-center justify-center px-5 text-center lg:h-105">
          <MapPin aria-hidden className="size-7 text-cog-700" />
          <h2 className="mt-4 font-serif text-h3 text-esp-950">
            Find the showroom
          </h2>
          <Button
            variant="espresso"
            onClick={() => setShown(true)}
            className="mt-5"
          >
            Show the map
          </Button>
          <p className="mt-3 text-small text-ink/75">
            Loads Google Maps, which receives your IP address.
          </p>
        </div>
      )}
      <div className="flex justify-center border-t border-line bg-sand px-5 py-2">
        <SmartLink
          href={directionsUrl}
          data-track="directions"
          className="inline-flex min-h-12 items-center font-medium underline underline-offset-4"
        >
          Get directions in Google Maps
        </SmartLink>
      </div>
    </div>
  );
}
