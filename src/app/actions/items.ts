// src/app/actions/items.ts
"use server";

import { and, eq, inArray } from "drizzle-orm";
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

  await db.insert(items).values({ listId: list.id, text });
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