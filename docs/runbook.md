<!-- docs/runbook.md -->
# Runbook

## Prerequisites

- Git and the GitHub CLI (`gh`)
- Node.js, a current LTS release
- A Neon account (https://console.neon.tech)
- A Vercel account

## Environment variables

Defined in `.env.example`. Copy it to `.env.local` and fill in the values.

| Variable | Purpose | How to get it |
| --- | --- | --- |
| `DATABASE_URL` | Neon Postgres connection string | Copy from your Neon project in the Neon console |
| `BETTER_AUTH_SECRET` | Signs sessions | Run `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Base URL of the app | `http://localhost:3000` locally; the production URL on Vercel |

## Neon

1. Create a project in the Neon console.
2. Copy its connection string into `DATABASE_URL`.

## Vercel

1. Import the `TeamElite-ATF/tickoff` repository.
2. Add the three environment variables above in the project settings. Use the production URL for `BETTER_AUTH_URL`.
3. Deploy. Every pull request gets a preview deployment once the project is connected.

## Local commands

Install, migrate, seed and dev-server commands are added to this file in the same pull request that introduces the scaffold.