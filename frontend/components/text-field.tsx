import { useId } from "react";
import Field from "./field";

type TextFieldProps = React.ComponentProps<"input"> & {
  label: string;
  icon: React.ReactNode;
  error?: string;
  action?: React.ReactNode;
};

export default function TextField({
  label,
  icon,
  error,
  action,
  ...props
}: TextFieldProps) {
  const id = useId();

  return (
    <Field id={id} label={label} error={error}>
      <span className="pl-4 text-slate-400">{icon}</span>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
        {...props}
      />
      {action}
    </Field>
  );
}
