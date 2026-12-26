import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { controlClasses, Field, useField, type FieldProps } from "./Field";

type InputProps = FieldProps & ComponentProps<"input">;

export function Input({
  label,
  hint,
  error,
  wrapperClassName,
  className,
  id,
  ...props
}: InputProps) {
  const { controlId, messageId, aria } = useField({ id, hint, error });
  return (
    <Field
      {...{ controlId, messageId, label, hint, error, wrapperClassName }}
      required={props.required}
    >
      <input
        type="text"
        {...props}
        {...aria}
        id={controlId}
        className={cn(controlClasses, "h-14", className)}
      />
    </Field>
  );
}
