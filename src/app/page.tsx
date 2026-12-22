// src/app/page.tsx
import { redirect } from "next/navigation";

import { SignOutButton } from "@/components/sign-out-button";
import { getSession } from "@/lib/session";

export default async function Home() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-8">
      <header className="flex items-center justify-between border-b border-line pb-4">
        <p className="font-display text-xl font-bold text-accent">✓ tickoff</p>
        <SignOutButton />
      </header>
      <p className="mt-8 break-all">Signed in as {session.user.email}</p>
    </main>
  );
}