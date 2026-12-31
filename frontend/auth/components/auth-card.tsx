import { GraduationCapIcon } from "@/components/icons";

type AuthCardProps = {
  eyebrow: string;
  description: string;
  children: React.ReactNode;
};

// The centred white card of the forget password page.
export default function AuthCard({
  eyebrow,
  description,
  children,
}: AuthCardProps) {
  return (
    <main className="flex flex-1 items-center justify-center bg-sky-mid px-4 py-10">
      <section className="w-full max-w-[433px] rounded-[32px] bg-white px-6 py-11 shadow-2xl shadow-sky-900/25 sm:px-[41px]">
        <header className="mb-8 flex flex-col items-center text-center">
          <span className="flex size-15 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <GraduationCapIcon className="size-8" />
          </span>
          <p className="mt-7 text-[28px] leading-tight font-bold">
            TuitionKhoj
          </p>
          <h1 className="mt-1.5 text-xs font-semibold text-brand uppercase">
            {eyebrow}
          </h1>
          <p className="mt-2.5 text-[13px] text-muted">{description}</p>
        </header>
        {children}
      </section>
    </main>
  );
}
