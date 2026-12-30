import AuthTabs from "@/auth/components/auth-tabs";
import { GraduationCapIcon } from "@/components/icons";

// The app opens here: login and register share this one page.
export default function Page() {
  return (
    <main className="flex flex-1 flex-col items-center bg-linear-to-b from-sky-top to-sky-bottom px-4 py-8">
      <header className="mb-7 flex flex-col items-center text-center text-white">
        <span className="flex size-15 items-center justify-center rounded-2xl bg-white text-sky-top shadow-md">
          <GraduationCapIcon className="size-9" />
        </span>
        <p className="mt-1 text-[32px] leading-tight font-bold">TuitionKhoj</p>
        <p className="mt-2 max-w-80 text-sm text-white/90">
          Find verified home/online tutors or start teaching today
        </p>
      </header>

      <section className="w-full max-w-[475px] overflow-hidden rounded-[32px] bg-white shadow-2xl shadow-sky-900/25">
        <AuthTabs />
      </section>
    </main>
  );
}
