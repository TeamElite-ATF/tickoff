// src/components/create-list-form.tsx
"use client";

import { useState } from "react";

import { createList } from "@/app/actions/lists";
import { SubmitButton } from "@/components/submit-button";

export function CreateListForm() {
  const [error, setError] = useState("");

  async function action(formData: FormData) {
    const result = await createList(formData);
    setError(result.error ?? "");
  }

  return (
    <form action={action} className="mt-6">
      <div className="flex gap-2">
        <input
          name="name"
          aria-label="New list name"
          placeholder="New list name"
          maxLength={100}
          className="min-w-0 flex-1 rounded-md border border-line bg-surface px-3 py-2"
        />
        <SubmitButton>Create list</SubmitButton>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-danger">
          {error}
        </p>
      )}
    </form>
  );
}