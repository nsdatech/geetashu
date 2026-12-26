import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { telHref, whatsappHref } from "@/lib/contact";
import { whatsappGreeting, type ShellSettings } from "@/lib/site";

/**
 * Fixed Call · WhatsApp · Get a quote bar below `md`. WhatsApp appears as soon
 * as settings hold a valid number; until then the other two share the width.
 */
export function MobileActionBar({ settings }: { settings: ShellSettings }) {
  const whatsapp = whatsappHref(settings.whatsapp, whatsappGreeting);
  const buttonClasses = "gap-2 px-2 text-[0.90625rem]";

  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <div
        className={cn(
          "grid gap-2",
          whatsapp ? "grid-cols-[1fr_1fr_1.3fr]" : "grid-cols-[1fr_1.3fr]",
        )}
      >
        <Button
          href={telHref(settings.phones[0])}
          variant="outline"
          iconLeft={<Phone aria-hidden />}
          className={cn(buttonClasses, "border-line")}
        >
          Call
        </Button>
        {whatsapp && (
          <Button
            href={whatsapp}
            variant="outline"
            iconLeft={<MessageCircle aria-hidden />}
            className={cn(buttonClasses, "border-line")}
          >
            WhatsApp
          </Button>
        )}
        <Button
          href="/quote"
          variant="espresso"
          iconLeft={<ShoppingBag aria-hidden />}
          className={buttonClasses}
        >
          Get a quote
        </Button>
      </div>
    </nav>
  );
}
