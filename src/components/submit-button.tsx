// src/components/submit-button.tsx
"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({
  children,
  tone = "accent",
}: {
  children: string;
  tone?: "accent" | "danger";
}) {
  const { pending } = useFormStatus();
  const color = tone === "danger" ? "bg-danger" : "bg-accent";

  return (
    <button
      type="submit"
      disabled={pending}
      className={`rounded-md px-3 py-1.5 font-bold text-on-accent disabled:opacity-60 ${color}`}
    >
      {children}
    </button>
  );
}