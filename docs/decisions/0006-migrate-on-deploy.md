<!-- docs/decisions/0006-migrate-on-deploy.md -->
# 0006: Run migrations during the Vercel build

Status: accepted (Dec 24, 2026)

## Decision

`vercel.json` builds the app, then runs `pnpm db:migrate` against that environment's database.

## Consequences

- `DATABASE_URL_UNPOOLED` must be set for Production and Preview.
- Migrations run before the new code is live, so they must work with the old code.
- Previews share one database. If it drifts, reset the `preview` branch from production.