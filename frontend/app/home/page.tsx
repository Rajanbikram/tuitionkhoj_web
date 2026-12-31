import type { Metadata } from "next";

export const metadata: Metadata = { title: "Home" };

// Left blank on purpose. The homepage content comes later.
export default function Page() {
  return <main className="flex-1" />;
}
