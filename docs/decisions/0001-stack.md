<!-- docs/decisions/0001-stack.md -->
# 0001: Stack

Status: Accepted. Date: 2026-12-19.

## Context

The brief requires a live public HTTPS URL, user accounts, per-user data isolation and a reproducible local setup. Speed to a working deployment is the priority.

## Decision

Next.js (App Router, TypeScript) on Vercel, Neon Postgres with Drizzle, and Better Auth installed directly.

## Alternatives considered

- **Supabase:** rejected because the maintainer's account has reached its project limit.
- **Neon Auth:** not chosen. It is built on Better Auth, but Next.js support was not confirmed when this decision was made. Installing Better Auth directly keeps the schema under our control.
- **Vite/React with a separate API:** rejected for speed. It needs an extra API layer, routing and a second dev process, which delays the first live URL.

## Consequences

- No database-level row security. Isolation is enforced in server code, as defined in `docs/architecture.md`, and verified with `docs/testing.md`.
- Neon Free allows 100 projects with 1 GB of storage each, which is far above this app's needs.
- Neon Free scales to zero after 5 minutes of inactivity. The first request after idle is slower and is listed as a known issue.