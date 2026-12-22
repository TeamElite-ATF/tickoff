// src/app/actions/lists.ts
"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { lists } from "@/db/schema";
import { requireUser } from "@/lib/session";

export type ActionResult = { error?: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MISSING = { error: "That list no longer exists." };

function readName(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { name, error: "Enter a name for the list." };
  if (name.length > 100) return { name, error: "Keep the name to 100 characters." };
  return { name };
}

function ownedList(id: string, userId: string) {
  return and(eq(lists.id, id), eq(lists.userId, userId));
}

export async function createList(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const { name, error } = readName(formData);
  if (error) return { error };

  await db.insert(lists).values({ name, userId: user.id });
  revalidatePath("/");
  return {};
}

export async function renameList(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const id = String(formData.get("id"));
  if (!UUID.test(id)) return MISSING;
  const { name, error } = readName(formData);
  if (error) return { error };

  const rows = await db
    .update(lists)
    .set({ name })
    .where(ownedList(id, user.id))
    .returning({ id: lists.id });
  revalidatePath("/");
  return rows.length ? {} : MISSING;
}

export async function deleteList(formData: FormData): Promise<ActionResult> {
  const user = await requireUser();
  const id = String(formData.get("id"));
  if (!UUID.test(id)) return MISSING;

  await db.delete(lists).where(ownedList(id, user.id));
  revalidatePath("/");
  return {};
}