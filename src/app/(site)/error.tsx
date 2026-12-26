"use client";

import { StatusMessage } from "@/components/sections/StatusMessage";
import { Button } from "@/components/ui/Button";

/** Next logs the error itself; nothing about it is shown to the visitor. */
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <StatusMessage
      eyebrow="Something went wrong"
      title="We could not load this *page.*"
      lead="Please try again. If it keeps happening, call us and we will help you directly."
    >
      <Button onClick={() => retry()}>Try again</Button>
      <Button href="/contact" variant="outline">
        Contact us
      </Button>
    </StatusMessage>
  );
}
