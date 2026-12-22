// src/components/sign-out-button.tsx
"use client";

import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();

  async function handleClick() {
    const { error } = await authClient.signOut();
    if (!error) {
      router.replace("/login");
      router.refresh();
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="rounded-md border border-line px-3 py-1.5"
    >
      Log out
    </button>
  );
}