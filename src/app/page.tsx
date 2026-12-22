// src/app/page.tsx
import { asc, eq } from "drizzle-orm";

import { CreateListForm } from "@/components/create-list-form";
import { ListRow } from "@/components/list-row";
import { SignOutButton } from "@/components/sign-out-button";
import { db } from "@/db";
import { lists } from "@/db/schema";
import { requireUser } from "@/lib/session";

export default async function Home() {
  const user = await requireUser();
  const rows = await db
    .select({ id: lists.id, name: lists.name })
    .from(lists)
    .where(eq(lists.userId, user.id))
    .orderBy(asc(lists.createdAt));

  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-8">
      <header className="flex items-center justify-between border-b border-line pb-4">
        <p className="font-display text-xl font-bold text-accent">✓ tickoff</p>
        <SignOutButton />
      </header>
      <p className="mt-4 break-all text-sm text-muted">Signed in as {user.email}</p>
      <h1 className="mt-6 font-display text-3xl font-bold">Your lists</h1>
      <CreateListForm />
      {rows.length ? (
        <ul className="mt-6 divide-y divide-line">
          {rows.map((list) => (
            <ListRow key={list.id} id={list.id} name={list.name} />
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-muted">No lists yet. Name one above to start.</p>
      )}
    </main>
  );
}