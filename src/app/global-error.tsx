"use client";

import { StatusMessage } from "@/components/sections/StatusMessage";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { fraunces, interTight } from "./fonts";
import "./globals.css";

/** Last resort, when the layout itself fails: no header, footer or data. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en-IN" className={cn(fraunces.variable, interTight.variable)}>
      <body>
        <title>Something went wrong | Gee Tashu Furniture</title>
        <main id="main">
          <StatusMessage
            eyebrow="Something went wrong"
            title="We could not load this *page.*"
            lead="Please try again in a moment."
          >
            <Button onClick={() => retry()}>Try again</Button>
          </StatusMessage>
        </main>
      </body>
    </html>
  );
}
