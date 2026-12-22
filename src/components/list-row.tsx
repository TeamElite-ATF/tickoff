// src/components/list-row.tsx
"use client";

import { useState, type ReactNode } from "react";

import { deleteList, renameList } from "@/app/actions/lists";
import { SubmitButton } from "@/components/submit-button";

const plain = "rounded-md border border-line px-3 py-1.5";

export function ListRow({
  id,
  name,
  openCount,
  children,
}: {
  id: string;
  name: string;
  openCount: number;
  children: ReactNode;
}) {
  const [mode, setMode] = useState<"view" | "rename" | "delete">("view");
  const [error, setError] = useState("");

  function open(next: "view" | "rename" | "delete") {
    setError("");
    setMode(next);
  }

  async function submit(formData: FormData) {
    const action = mode === "delete" ? deleteList : renameList;
    const result = await action(formData);
    if (result.error) setError(result.error);
    else open("view");
  }

  return (
    <li className="py-3">
      {mode === "view" ? (
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="min-w-0 flex-1 break-words font-display text-xl font-bold">
            {name}
          </h2>
          <span className="text-sm text-muted">{openCount} open</span>
          <button type="button" className={plain} onClick={() => open("rename")}>
            Rename
          </button>
          <button type="button" className={plain} onClick={() => open("delete")}>
            Delete
          </button>
        </div>
      ) : (
        <form action={submit} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="id" value={id} />
          {mode === "rename" ? (
            <>
              <input
                name="name"
                aria-label="List name"
                defaultValue={name}
                maxLength={100}
                autoFocus
                className="min-w-0 flex-1 rounded-md border border-line bg-surface px-3 py-1.5"
              />
              <SubmitButton>Save</SubmitButton>
            </>
          ) : (
            <>
              <span className="min-w-0 flex-1 break-words">
                Delete “{name}” and all its items?
              </span>
              <SubmitButton tone="danger">Delete list</SubmitButton>
            </>
          )}
          <button type="button" className={plain} onClick={() => open("view")}>
            Cancel
          </button>
        </form>
      )}
      {error && (
        <p role="alert" className="mt-2 text-danger">
          {error}
        </p>
      )}
      {children}
    </li>
  );
}