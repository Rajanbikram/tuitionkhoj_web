import { useId } from "react";
import Field from "./field";
import { ChevronDownIcon, PhoneIcon } from "./icons";

type PhoneFieldProps = React.ComponentProps<"input"> & {
  label: string;
  error?: string;
  countryCodeProps: React.ComponentProps<"select">;
};

export default function PhoneField({
  label,
  error,
  countryCodeProps,
  ...props
}: PhoneFieldProps) {
  const id = useId();

  return (
    <Field id={id} label={label} error={error}>
      <div className="relative flex h-full items-center border-r border-line text-slate-400">
        <PhoneIcon className="pointer-events-none absolute left-3 size-4" />
        <ChevronDownIcon className="pointer-events-none absolute left-8 size-3" />
        <select
          aria-label="Country code"
          className="h-full cursor-pointer appearance-none bg-transparent pr-3 pl-12.5 text-sm text-ink outline-none"
          {...countryCodeProps}
        >
          <option value="+977">+977</option>
        </select>
      </div>
      <input
        id={id}
        type="tel"
        autoComplete="tel-national"
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-full min-w-0 flex-1 bg-transparent px-3.5 text-sm outline-none placeholder:text-slate-400"
        {...props}
      />
    </Field>
  );
}
