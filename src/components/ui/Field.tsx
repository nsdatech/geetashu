import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Props every labelled control shares. */
export type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  /** Applied to the wrapper, for grid placement. */
  wrapperClassName?: string;
};

/** Look shared by Input, Select and Textarea. 16px text stops iOS zooming on focus. */
export const controlClasses =
  "w-full rounded-input border border-line bg-paper px-4.5 text-body text-ink transition-colors placeholder:text-muted hover:border-muted aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-60";

/** Ids and aria attributes that tie a control to its label, hint and error. */
export function useField({
  id,
  hint,
  error,
}: {
  id?: string;
  hint?: string;
  error?: string;
}) {
  const generated = useId();
  const controlId = id ?? generated;
  const messageId = `${controlId}-message`;
  return {
    controlId,
    messageId,
    aria: {
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error || hint ? messageId : undefined,
    },
  };
}

export function FieldMessage({
  id,
  hint,
  error,
}: {
  id: string;
  hint?: string;
  error?: string;
}) {
  if (!error && !hint) return null;
  return (
    <p
      id={id}
      className={cn("mt-1.5 text-small", error ? "text-danger" : "text-muted")}
    >
      {error ?? hint}
    </p>
  );
}

export function Field({
  controlId,
  messageId,
  label,
  required,
  hint,
  error,
  wrapperClassName,
  children,
}: FieldProps & {
  controlId: string;
  messageId: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wrapperClassName}>
      <label
        htmlFor={controlId}
        className="mb-1.5 block text-small font-medium text-ink"
      >
        {label}
        {!required && (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      <FieldMessage id={messageId} hint={hint} error={error} />
    </div>
  );
}
