<!-- docs/decisions/0005-server-actions.md -->
# 0005: Server Actions for mutations

Status: accepted (Dec 22, 2026)

## Decision

List and item changes use Next.js Server Actions, not Route Handlers.

## Consequences

- Every action checks the session and filters by the owner, because actions can be called directly.
- There is no public REST API for lists or items.