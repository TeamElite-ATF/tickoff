<!-- docs/architecture.md -->
# Architecture

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router, TypeScript) |
| Styling | Tailwind CSS |
| Database | Neon Postgres |
| ORM and migrations | Drizzle |
| Auth | Better Auth, installed directly |
| Hosting | Vercel |

See `docs/decisions/0001-stack.md` for the reasoning.

## Data model (proposed, finalized in the schema issue)

Better Auth owns the `user`, `session`, `account` and `verification` tables. Its CLI generates their schema.

`lists`

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | primary key |
| user_id | text | not null, references `user.id`, cascade on delete |
| name | text | not null, trimmed, non-empty |
| created_at | timestamptz | default now |
| updated_at | timestamptz | default now |

`items`

| Column | Type | Notes |
| --- | --- | --- |
| id | uuid | primary key |
| list_id | uuid | not null, references `lists.id`, cascade on delete |
| text | text | not null, trimmed, non-empty |
| done | boolean | not null, default false |
| created_at | timestamptz | default now |
| updated_at | timestamptz | default now |

Indexes: `lists(user_id)`, `items(list_id)`.

The open count per list is computed from `items` where `done` is false, grouped by list.

## Authorization rules

1. Every read and write of `lists` filters by the signed-in user's id taken from the server-side session, never from client input.
2. Every read and write of `items` joins through `lists` and applies rule 1.
3. A resource the user does not own returns not found, not forbidden, so its existence is not revealed.
4. Every server entry point re-checks the session. Redirecting signed-out visitors to the login page is a convenience, not the security control.
5. Passwords are hashed by Better Auth. The app never handles plain-text passwords beyond the sign-in request.

## Auth flow

1. Sign-up and sign-in go through Better Auth, which sets a session cookie.
2. The session persists across refreshes until logout or expiry.
3. Protected pages and data access check the session on the server and redirect or reject when it is missing.

## Deployment

Vercel hosts the app over HTTPS. Neon hosts the database. Environment variables are listed in `docs/runbook.md`.