import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { controlClasses, Field, useField, type FieldProps } from "./Field";

type TextareaProps = FieldProps & ComponentProps<"textarea">;

export function Textarea({
  label,
  hint,
  error,
  wrapperClassName,
  className,
  id,
  ...props
}: TextareaProps) {
  const { controlId, messageId, aria } = useField({ id, hint, error });
  return (
    <Field
      {...{ controlId, messageId, label, hint, error, wrapperClassName }}
      required={props.required}
    >
      <textarea
        rows={4}
        {...props}
        {...aria}
        id={controlId}
        className={cn(controlClasses, "block min-h-24 py-4", className)}
      />
    </Field>
  );
}
