type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
};

// Label on top, the bordered box, and the error message below it.
export default function Field({ id, label, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] font-semibold">
        {label}
      </label>
      <div
        className={`flex h-11 items-center overflow-hidden rounded-xl border bg-field focus-within:ring-2 ${
          error
            ? "border-red-400 focus-within:ring-red-200"
            : "border-line focus-within:border-brand focus-within:ring-brand/30"
        }`}
      >
        {children}
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  );
}
