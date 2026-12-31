import { useId } from "react";
import { FieldError } from "./field";

type CheckboxFieldProps = React.ComponentProps<"input"> & { error?: string };

export default function CheckboxField({
  children,
  error,
  ...props
}: CheckboxFieldProps) {
  const id = useId();

  return (
    <div>
      <label className="flex cursor-pointer items-center gap-2 text-[13px] text-muted">
        <input
          type="checkbox"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="size-4 cursor-pointer accent-brand-dark"
          {...props}
        />
        <span>{children}</span>
      </label>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
