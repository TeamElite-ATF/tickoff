// src/app/page.tsx
import { asc, eq } from "drizzle-orm";

import { AddItemForm } from "@/components/add-item-form";
import { CreateListForm } from "@/components/create-list-form";
import { ItemList } from "@/components/item-list";
import { ListRow } from "@/components/list-row";
import { SignOutButton } from "@/components/sign-out-button";
import { db } from "@/db";
import { items, lists } from "@/db/schema";
import { requireUser } from "@/lib/session";

export default async function Home() {
  const user = await requireUser();
  const [rows, itemRows] = await Promise.all([
    db
      .select({ id: lists.id, name: lists.name })
      .from(lists)
      .where(eq(lists.userId, user.id))
      .orderBy(asc(lists.createdAt)),

    db
      .select({
        id: items.id,
        listId: items.listId,
        text: items.text,
        done: items.done,
        position: items.position,
      })
      .from(items)
      .innerJoin(lists, eq(items.listId, lists.id))
      .where(eq(lists.userId, user.id))
      .orderBy(
        asc(items.listId),
        asc(items.position),
        asc(items.createdAt),
      ),
  ]);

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
          {rows.map((list) => {
            const own = itemRows.filter((item) => item.listId === list.id);
            return (
              <ListRow
                key={list.id}
                id={list.id}
                name={list.name}
                openCount={own.filter((item) => !item.done).length}
              >
                <ItemList
                  key={`${list.id}:${JSON.stringify(
                    own.map(({ id, text, done, position }) => [
                      id,
                      text,
                      done,
                      position,
                    ])
                  )}`}
                  listId={list.id}
                  items={own.map(({ id, text, done, position }) => ({
                    id,
                    text,
                    done,
                    position,
                  }))}
                />
                <AddItemForm listId={list.id} listName={list.name} />
              </ListRow>
            );
          })}
        </ul>
      ) : (
        <p className="mt-6 text-muted">No lists yet. Name one above to start.</p>
      )}
    </main>
  );
}
