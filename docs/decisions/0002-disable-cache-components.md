<!-- docs/decisions/0002-disable-cache-components.md -->
# 0002: Disable Cache Components and partial prefetching

Status: Accepted. Date: 2026-12-19.

## Context

The Next.js 16 scaffold enables `cacheComponents` and `partialPrefetching`. The bundled Next.js docs state that with Cache Components, a component that reads the session must sit behind a `<Suspense>` boundary, that reading `cookies()` outside one is a build error, and that validation flags every route that reads the session. `partialPrefetching` requires `cacheComponents`. Every page in this app is per-user.

## Decision

Remove both flags from `next.config.ts` and use the previous caching model.

## Consequences

- Pages that read the session are dynamic, with no Suspense requirement imposed by the framework.
- The docs state that both features will be enabled everywhere in the next major release and the options removed, so a future major upgrade needs a migration.
- Revisit only if performance needs it after the required features work.