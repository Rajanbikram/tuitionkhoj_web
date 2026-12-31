export default function SubmitButton(props: React.ComponentProps<"button">) {
  return (
    <button
      type="submit"
      className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand font-medium text-white shadow-lg shadow-brand/40 transition-colors hover:bg-brand-dark focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60"
      {...props}
    />
  );
}
