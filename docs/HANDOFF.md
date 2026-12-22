<!-- docs/HANDOFF.md -->
# Handoff

Single source of truth for project state across sessions. Update it in every pull request that changes state.

## Snapshot (Dec 22, 2026)

- Repo `TeamElite-ATF/tickoff`: public, MIT, created with initial commit `92df0ed`.
- Documentation skeleton committed as `63d2b69` (README, CONTRIBUTING, `docs/`, issue and pull request templates).
- Labels and one issue per requirement ID created (39 issues).
- Next.js 16.5.3 scaffold with Tailwind deployed to Vercel at https://tickoff-sepia.vercel.app (default page). Neon project exists. DEP-1 and SEC-3 verified (issues #19 and #23 closed).
- Foundation pushed to `main` (`7382546`). `feat/db-schema` adds `src/db/schema.ts`, moves the auth route under `src/app/`, and adds the first migration (applied to Neon).
- Installed: better-auth 1.7.31, drizzle-orm 0.45.4, pg, @vercel/functions, drizzle-kit 0.31.11.
- Sign-up, login, log out and a protected home page are built. Not done: lists, items.

## Decisions

- Next.js (App Router, TypeScript), Neon Postgres, Drizzle, Better Auth installed directly, Vercel.
- Package manager: pnpm.
- Speed is the priority. Rejected alternatives are in `docs/decisions/0001-stack.md`.
- The repo name `tickoff` can change if the team prefers another.
- Cache Components and partial prefetching are disabled (`docs/decisions/0002-disable-cache-components.md`).
- Hosting: Vercel Hobby, owned by the maintainer (`docs/decisions/0003-hosting.md`). Changes reach `main` only through pull requests the maintainer approves.
- `main` is protected by the `protect-main` ruleset: pull request with code owner approval; admins can bypass on pull requests only.
- Neon (AWS US East 1) and Vercel functions (`iad1`) are in the same region.

## Next

1. Lists (#6–#9, #16–#17), then items (#10–#15, #18).
2. Ship (#20, #22, #24–#30), then stretch goals.

## Open decisions

- Submission deadline: the brief does not state a date.
- Mutation mechanism (Server Actions or Route Handlers): decide in the first lists issue and record an ADR.
- `CODE_OF_CONDUCT.md`: needs an enforcement contact before it can be added.
- Whether a merged pull request authored by a teammate deploys on Vercel Hobby: check on the first teammate pull request.
- Cloudflare as an alternative host: evaluate after the required features work.
- Vercel Fluid compute setting: not confirmed yet.
- `DATABASE_URL_UNPOOLED` must be set in `.env.local` before `pnpm db:migrate`.

## Known problems

- Neon Free scales to zero after 5 minutes idle, so the first request after idle is slow.
- Local Turbopack builds can fail to resolve `better-auth` (cause unknown). Use `pnpm exec next build --webpack` locally.

## Session protocol

Start: run the command below from the repo root, attach the output, and say which issue to pick up.

```bash
{ echo "## git status"; git status -sb; echo "## last commits"; git log --oneline -10; echo "## tracked files"; git ls-files | head -200; echo "## handoff"; cat docs/HANDOFF.md; } > /tmp/context.txt; echo "estimated tokens: $(( $(wc -c < /tmp/context.txt) / 4 ))"; cat /tmp/context.txt
```

During: one issue per session. New files are delivered in full with the path on line 1; existing files get surgical edits with grep-able anchors.

End: update this file and `docs/requirements.md`, then commit with a Conventional Commit message that references the issue.

## Isolation test log

No runs yet.