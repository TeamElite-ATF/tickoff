// src/components/item-row.tsx
"use client";

import { useState } from "react";

import { deleteItem, editItem, setItemDone } from "@/app/actions/items";
import type { ActionResult } from "@/app/actions/lists";
import { SubmitButton } from "@/components/submit-button";

const plain = "rounded-md border border-line px-2 py-1 text-sm";

export function ItemRow({ id, text, done }: { id: string; text: string; done: boolean }) {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  function run(action: (data: FormData) => Promise<ActionResult>) {
    return async (formData: FormData) => {
      const result = await action(formData);
      setError(result.error ?? "");
      if (!result.error) setEditing(false);
    };
  }

  return (
    <div className="min-w-0 flex-1 py-2">
      {editing ? (
        <form action={run(editItem)} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={id} />
          <input
            name="text"
            aria-label="Item text"
            defaultValue={text}
            maxLength={500}
            autoFocus
            className="min-w-0 flex-1 rounded-md border border-line bg-surface px-3 py-1.5"
          />
          <SubmitButton>Save</SubmitButton>
          <button type="button" className={plain} onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <div className="flex items-center gap-2">
          <form action={run(setItemDone)}>
            <input type="hidden" name="id" value={id} />
            <input type="hidden" name="done" value={String(!done)} />
            <button
              type="submit"
              role="checkbox"
              aria-checked={done}
              aria-label={text}
              className={`flex size-6 items-center justify-center rounded border-2 border-accent ${done ? "bg-accent text-on-accent" : ""}`}
            >
              {done ? "✓" : ""}
            </button>
          </form>
          <span className={`min-w-0 flex-1 break-words ${done ? "text-muted line-through" : ""}`}>
            {text}
          </span>
          <button type="button" className={plain} onClick={() => setEditing(true)}>
            Edit
          </button>
          <form action={run(deleteItem)}>
            <input type="hidden" name="id" value={id} />
            <button type="submit" className={plain}>
              Delete
            </button>
          </form>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-1 text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
