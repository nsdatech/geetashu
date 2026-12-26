import { Check } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FieldMessage, useField } from "./Field";

type CheckboxProps = Omit<ComponentProps<"input">, "type" | "children"> & {
  /** Can hold links, e.g. to the privacy policy. */
  label: ReactNode;
  hint?: string;
  error?: string;
  wrapperClassName?: string;
};

export function Checkbox({
  label,
  hint,
  error,
  wrapperClassName,
  className,
  id,
  ...props
}: CheckboxProps) {
  const { controlId, messageId, aria } = useField({ id, hint, error });
  return (
    <div className={wrapperClassName}>
      <div className="flex items-start">
        {/* The input fills a 48px box so the tap target is larger than the tick. */}
        <span className="relative -ml-3 flex size-12 shrink-0 items-center justify-center">
          <input
            {...props}
            {...aria}
            id={controlId}
            type="checkbox"
            className={cn(
              "peer absolute inset-0 size-full cursor-pointer appearance-none rounded-thumb",
              className,
            )}
          />
          <span className="pointer-events-none size-6 rounded-md border border-muted bg-paper transition-colors peer-checked:border-esp-950 peer-checked:bg-esp-950 peer-aria-invalid:border-danger" />
          <Check
            aria-hidden
            className="pointer-events-none absolute size-4 text-on-dark opacity-0 peer-checked:opacity-100"
          />
        </span>
        <label htmlFor={controlId} className="cursor-pointer py-3 text-ui">
          {label}
        </label>
      </div>
      <FieldMessage id={messageId} hint={hint} error={error} />
    </div>
  );
}
