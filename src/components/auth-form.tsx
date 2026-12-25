// src/components/auth-form.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { authClient } from "@/lib/auth-client";

const field =
  "w-full rounded-md border border-line bg-surface px-3 py-2.5 text-base";

function PasswordVisibilityButton({
  visible,
  onClick,
  label,
}: {
  visible: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${visible ? "Hide" : "Show"} ${label}`}
      aria-pressed={visible}
      title={`${visible ? "Hide" : "Show"} ${label}`}
      className="absolute inset-y-0 right-0 flex items-center px-3 text-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-accent"
    >
      {visible ? (
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A11.4 11.4 0 0 1 12 5c5 0 9.3 3.1 11 7-0.7 1.6-1.8 3-3.2 4" />
          <path d="M6.6 6.6C4.1 7.8 2.4 9.7 1 12c1.7 3.9 6 7 11 7 1.6 0 3.1-.3 4.5-.9" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  );
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isSignup = mode === "signup";
  const action = isSignup ? "Create account" : "Log in";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const confirmPassword = String(data.get("confirmPassword") ?? "");

    if (!email || !password) {
      setError("Enter both your email and your password.");
      return;
    }

    if (isSignup && password.length < 8) {
      setError("Use a password of at least 8 characters.");
      return;
    }

    if (isSignup && password !== confirmPassword) {
      setError("Your passwords do not match.");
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
      <p className="font-display text-xl font-bold text-accent">tickoff</p>

      <h1 className="mt-8 font-display text-3xl font-bold">
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <label className="block space-y-1">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            className={field}
          />
        </label>

        <label className="block space-y-1">
          <span>Password</span>
          <span className="relative block">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              maxLength={128}
              className={`${field} pr-12`}
            />
            <PasswordVisibilityButton
              visible={showPassword}
              onClick={() => setShowPassword((current) => !current)}
              label="password"
            />
          </span>

          {isSignup && (
            <span className="block text-sm text-muted">
              At least 8 characters.
            </span>
          )}
        </label>

        {isSignup && (
          <label className="block space-y-1">
            <span>Confirm password</span>
            <span className="relative block">
              <input
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                maxLength={128}
                className={`${field} pr-12`}
              />
              <PasswordVisibilityButton
                visible={showConfirmPassword}
                onClick={() =>
                  setShowConfirmPassword((current) => !current)
                }
                label="confirm password"
              />
            </span>
          </label>
        )}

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
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="text-accent underline"
        >
          {isSignup ? "Log in" : "Create an account"}
        </Link>
      </p>
    </main>
  );
}
