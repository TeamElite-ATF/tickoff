// src/components/add-item-form.tsx
"use client";

import { useState } from "react";

import { addItem } from "@/app/actions/items";
import { SubmitButton } from "@/components/submit-button";

export function AddItemForm({ listId, listName }: { listId: string; listName: string }) {
  const [error, setError] = useState("");

  async function action(formData: FormData) {
    const result = await addItem(formData);
    setError(result.error ?? "");
  }

  return (
    <form action={action} className="mt-2">
      <input type="hidden" name="listId" value={listId} />
      <div className="flex gap-2">
        <input
          name="text"
          aria-label={`New item in ${listName}`}
          placeholder="New item"
          maxLength={500}
          className="min-w-0 flex-1 rounded-md border border-line bg-surface px-3 py-1.5"
        />
        <SubmitButton>Add item</SubmitButton>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-danger">
          {error}
        </p>
      )}
    </form>
  );
}