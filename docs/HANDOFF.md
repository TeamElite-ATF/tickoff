<!-- docs/HANDOFF.md -->
# Handoff

Single source of truth for project state across sessions. Update it in every pull request that changes state.

## Snapshot (Dec 19, 2026)

- Repo `TeamElite-ATF/tickoff`: public, MIT, created with initial commit `92df0ed`.
- Documentation skeleton added (README, CONTRIBUTING, `docs/`, issue and pull request templates).
- No app scaffold, database, deployment or test account yet.

## Decisions

- Next.js (App Router, TypeScript), Neon Postgres, Drizzle, Better Auth installed directly, Vercel.
- Speed is the priority. Rejected alternatives are in `docs/decisions/0001-stack.md`.
- The repo name `tickoff` can change if the team prefers another.

## Next

1. Create labels and one issue per requirement ID in `docs/requirements.md`.
2. Scaffold Next.js into the repo.
3. Connect Vercel and deploy the empty shell to get a live HTTPS URL.
4. Create the Neon project, schema and migrations.
5. Build auth, then lists, then items.

## Open decisions

- Package manager (npm, pnpm or yarn).
- Submission deadline: the brief does not state a date.
- Mutation mechanism (Server Actions or Route Handlers): decide in the first lists issue and record an ADR.
- `CODE_OF_CONDUCT.md`: needs an enforcement contact before it can be added.

## Known problems

- Neon Free scales to zero after 5 minutes idle, so the first request after idle is slow.

## Session protocol

Start: run the command below from the repo root, attach the output, and say which issue to pick up.

```bash
{ echo "## git status"; git status -sb; echo "## last commits"; git log --oneline -10; echo "## tracked files"; git ls-files | head -200; echo "## handoff"; cat docs/HANDOFF.md; } > /tmp/context.txt; echo "estimated tokens: $(( $(wc -c < /tmp/context.txt) / 4 ))"; cat /tmp/context.txt
```

During: one issue per session. New files are delivered in full with the path on line 1; existing files get surgical edits with grep-able anchors.

End: update this file and `docs/requirements.md`, then commit with a Conventional Commit message that references the issue.

## Isolation test log

No runs yet.