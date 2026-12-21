<!-- docs/runbook.md -->
# Runbook

## Prerequisites

- Git and the GitHub CLI (`gh`)
- Node.js 24 and pnpm 10, the versions this project is developed with
- A Neon account (https://console.neon.tech)
- A Vercel account

## Environment variables

Defined in `.env.example`. Copy it to `.env.local` and fill in the values.

| Variable | Purpose | How to get it |
| --- | --- | --- |
| `DATABASE_URL` | Neon pooled connection string, used at runtime | Neon console, Connect dialog, with connection pooling on |
| `DATABASE_URL_UNPOOLED`               | Neon direct connection string, used for migrations                                               | Same dialog, with connection pooling off                                                         |
| `BETTER_AUTH_SECRET` | Signs sessions | Run `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Base URL of the app | `http://localhost:3000` locally; the production URL on Vercel |

## Neon

1. Create a project in the Neon console.
2. Copy the pooled connection string into `DATABASE_URL` and the direct one into `DATABASE_URL_UNPOOLED`.

## Vercel

1. Import the `TeamElite-ATF/tickoff` repository.
2. Add the three environment variables above in the project settings. Use the production URL for `BETTER_AUTH_URL`.
3. Deploy. Every pull request gets a preview deployment once the project is connected.

## Local commands

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Fill in `.env.local` using the table above. The dev server runs at http://localhost:3000. Before opening a pull request, run `pnpm lint` and `pnpm build`.

Database migration and seed commands are added with the schema issue.