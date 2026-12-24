// src/app/actions/items.ts
"use server";

import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import type { ActionResult } from "@/app/actions/lists";
import { db } from "@/db";
import { items, lists } from "@/db/schema";
import { requireUser } from "@/lib/session";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MISSING = { error: "That item no longer exists." };

function readText(formData: FormData) {
  const text = String(formData.get("text") ?? "").trim();
  if (!text) return { text, error: "Enter some text for the item." };
  if (text.length > 500) return { text, error: "Keep the item to 500 characters." };
  return { text };
}

function ownedItem(id: string, userId: string) {
  const ownLists = db
    .select({ id: lists.id })
    .from(lists)
    .where(eq(lists.userId, userId));
  return and(eq(items.id, id), inArray(items.listId, ownLists));
}

export async function addItem(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const listId = String(formData.get("listId"));
  const missingList = { error: "That list no longer exists." };
  if (!UUID.test(listId)) return missingList;
  const { text, error } = readText(formData);
  if (error) return { error };

  const [list] = await db
    .select({ id: lists.id })
    .from(lists)
    .where(and(eq(lists.id, listId), eq(lists.userId, user.id)));
  if (!list) return missingList;

  const [highestPosition] = await db
    .select({ position: items.position })
    .from(items)
    .where(eq(items.listId, list.id))
    .orderBy(desc(items.position))
    .limit(1);
  const nextPosition = highestPosition ? highestPosition.position + 1 : 0;
  await db.insert(items).values({ listId: list.id, text, position: nextPosition });
  revalidatePath("/");
  return {};
}

export async function editItem(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const id = String(formData.get("id"));
  if (!UUID.test(id)) return MISSING;
  const { text, error } = readText(formData);
  if (error) return { error };

  const rows = await db
    .update(items)
    .set({ text })
    .where(ownedItem(id, user.id))
    .returning({ id: items.id });
  revalidatePath("/");
  return rows.length ? {} : MISSING;
}

export async function setItemDone(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const id = String(formData.get("id"));
  if (!UUID.test(id)) return MISSING;

  const rows = await db
    .update(items)
    .set({ done: formData.get("done") === "true" })
    .where(ownedItem(id, user.id))
    .returning({ id: items.id });
  revalidatePath("/");
  return rows.length ? {} : MISSING;
}

export async function deleteItem(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const id = String(formData.get("id"));
  if (!UUID.test(id)) return MISSING;

  const rows = await db
    .delete(items)
    .where(ownedItem(id, user.id))
    .returning({ id: items.id });
  revalidatePath("/");
  return rows.length ? {} : MISSING;
}

/**
 * Persist the complete order for one of the signed-in user's lists.
 * The submitted IDs must be a duplicate-free permutation of that list's items.
 */
export async function reorderItems(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const listId = String(formData.get("listId") ?? "");
  const rawIds = String(formData.get("itemIds") ?? "");

  if (!UUID.test(listId)) {
    return { error: "That list no longer exists." };
  }

  let itemIds: unknown;

  try {
    itemIds = JSON.parse(rawIds);
  } catch {
    return { error: "The new item order is invalid." };
  }

  if (
    !Array.isArray(itemIds) ||
    itemIds.length > 500 ||
    !itemIds.every(
      (id): id is string =>
        typeof id === "string" && UUID.test(id),
    ) ||
    new Set(itemIds).size !== itemIds.length
  ) {
    return { error: "The new item order is invalid." };
  }

  const [ownedList] = await db
    .select({ id: lists.id })
    .from(lists)
    .where(
      and(
        eq(lists.id, listId),
        eq(lists.userId, user.id),
      ),
    );

  if (!ownedList) {
    return { error: "That list no longer exists." };
  }

  const currentItems = await db
    .select({ id: items.id })
    .from(items)
    .where(eq(items.listId, listId));

  const submittedIds = new Set(itemIds);

  if (
    currentItems.length !== itemIds.length ||
    currentItems.some((item) => !submittedIds.has(item.id))
  ) {
    return { error: "The list changed. Refresh and try again." };
  }

  // Update every item's position in one database statement.
  await db.execute(sql`
    UPDATE ${items}
    SET position = reordered.ordinality - 1
    FROM unnest(${sql.param(itemIds)}::uuid[])
      WITH ORDINALITY AS reordered(id, ordinality)
    WHERE ${items.id} = reordered.id
      AND ${items.listId} = ${listId}
  `);

  revalidatePath("/");
  return {};
}
