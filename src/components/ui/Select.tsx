import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { controlClasses, Field, useField, type FieldProps } from "./Field";

type SelectProps = FieldProps &
  Omit<ComponentProps<"select">, "children" | "multiple"> & {
    options: readonly { value: string; label: string }[];
    /** First, empty option. */
    placeholder?: string;
  };

/** Native select: the best picker on phones, and keyboard-ready for free. */
export function Select({
  label,
  hint,
  error,
  wrapperClassName,
  className,
  id,
  options,
  placeholder = "Select",
  ...props
}: SelectProps) {
  const { controlId, messageId, aria } = useField({ id, hint, error });
  return (
    <Field
      {...{ controlId, messageId, label, hint, error, wrapperClassName }}
      required={props.required}
    >
      <div className="relative">
        <select
          {...props}
          {...aria}
          id={controlId}
          className={cn(
            controlClasses,
            "h-14 appearance-none pr-12",
            className,
          )}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-4.5 size-4.5 -translate-y-1/2 text-muted"
        />
      </div>
    </Field>
  );
}
