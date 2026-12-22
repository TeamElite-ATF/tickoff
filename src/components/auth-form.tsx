// src/components/auth-form.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { authClient } from "@/lib/auth-client";

const field =
  "w-full rounded-md border border-line bg-surface px-3 py-2.5 text-base";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const isSignup = mode === "signup";
  const action = isSignup ? "Create account" : "Log in";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));

    if (!email || !password) {
      setError("Enter both your email and your password.");
      return;
    }
    if (isSignup && password.length < 8) {
      setError("Use a password of at least 8 characters.");
      return;
    }

    setError("");
    setPending(true);
    try {
      const result = isSignup
        ? await authClient.signUp.email({ email, password, name: email })
        : await authClient.signIn.email({ email, password });

      if (result.error) {
        const { code, message } = result.error;
        if (code?.startsWith("USER_ALREADY_EXISTS")) {
          setError("An account with this email already exists. Log in instead.");
        } else if (code === "INVALID_EMAIL_OR_PASSWORD") {
          setError("Wrong email or password.");
        } else {
          setError(message || "That didn't work. Try again.");
        }
        setPending(false);
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setError("Can't reach the server. Check your connection and try again.");
      setPending(false);
    }
  }

  return (
    <main className="mx-auto w-full max-w-sm px-6 py-16">
      <p className="font-display text-xl font-bold text-accent">✓ tickoff</p>
      <h1 className="mt-8 font-display text-3xl font-bold">
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <label className="block space-y-1">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" className={field} />
        </label>
        <label className="block space-y-1">
          <span>Password</span>
          <input
            name="password"
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            maxLength={128}
            className={field}
          />
          {isSignup && (
            <span className="block text-sm text-muted">At least 8 characters.</span>
          )}
        </label>

        {error && (
          <p role="alert" className="text-danger">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-md bg-accent px-4 py-2.5 font-bold text-on-accent disabled:opacity-60"
        >
          {pending ? "Please wait" : action}
        </button>
      </form>

      <p className="mt-6">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link href={isSignup ? "/login" : "/signup"} className="text-accent underline">
          {isSignup ? "Log in" : "Create an account"}
        </Link>
      </p>
    </main>
  );
}