import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusMessage } from "./StatusMessage";

export function NotFoundMessage() {
  return (
    <StatusMessage
      eyebrow="Page not found"
      title="This seat is *empty.*"
      lead="The page has moved or never existed. Looking for a model? Search by its code."
    >
      <Button href="/search" iconLeft={<Search aria-hidden />}>
        Search models
      </Button>
      <Button href="/collections" variant="outline">
        See the collections
      </Button>
    </StatusMessage>
  );
}
