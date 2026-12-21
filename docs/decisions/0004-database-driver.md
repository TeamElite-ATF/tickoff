<!-- docs/decisions/0004-database-driver.md -->
# 0004: Database driver

Status: Accepted. Date: 2026-12-21.

## Context

The app runs on Vercel and stores data in Neon Postgres. Neon's connection guidance for Vercel Fluid compute is a standard Postgres TCP driver with a connection pool.

## Decision

Use `pg` (node-postgres) with Drizzle's `node-postgres` driver and `attachDatabasePool` from `@vercel/functions`. The app connects through Neon's pooled connection string (`DATABASE_URL`). Migrations run over the direct connection string (`DATABASE_URL_UNPOOLED`).

## Alternatives considered

- **`@neondatabase/serverless` over HTTP (`neon-http`):** suited to platforms without connection pooling, and not Neon's recommendation for Vercel Fluid compute.
- **`@neondatabase/serverless` over WebSocket:** needed only for interactive transactions on platforms without pooling.

## Consequences

- Fluid compute must be enabled on the Vercel project.
- Two connection strings must be configured locally and on Vercel.
- A later move to Cloudflare with Hyperdrive keeps the same driver.