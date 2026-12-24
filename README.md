<!-- README.md -->
# tickoff

A to-do list web app with user accounts.

## Live Demo

**Application:** https://tickoff-sepia.vercel.app

### Demo Account

Use the following credentials to explore Tickoff:

| Field | Details |
|---|---|
| URL | https://tickoff-sepia.vercel.app |
| Email | demo@tickoff.com |
| Password | Demo@2026! |

The demo account is provided for evaluation and demonstration purposes.

## Demo Walkthrough

Watch the [Tickoff demo walkthrough](docs/media/tickoff-demo-walkthrough.mp4) to see the application's main features and user workflow.

## What was built

- Sign up, log in and log out with email and password.
- Create, rename and delete lists, with a confirmation before deleting.
- Add, edit, complete, reopen and delete items.
- Each list shows how many items are open.
- Reorder items within a list by dragging the handle, or use the accessible up/down controls.
- Data is stored on the server, and each user can reach only their own.

## Stack and hosting

Next.js (App Router, TypeScript), Neon Postgres, Drizzle, Better Auth, hosted on Vercel. Reasons are in [`docs/decisions/`](docs/decisions/).

## Run it locally

You need Node.js 24, pnpm 10 and a Neon database.

1. `git clone https://github.com/TeamElite-ATF/tickoff.git && cd tickoff`
2. `pnpm install`
3. `cp .env.example .env.local` and fill in the values (see [`docs/runbook.md`](docs/runbook.md)).
4. `pnpm db:migrate`
5. `pnpm dev`, then open http://localhost:3000.

## Known issues

- The first request after 5 idle minutes is slower, because the free database sleeps.
- Turbopack has failed locally to resolve `better-auth` (cause unknown). `pnpm dev` therefore uses webpack. For a local production build, run `pnpm exec next build --webpack`.

## Contributing and license

See [`CONTRIBUTING.md`](CONTRIBUTING.md). MIT, see [`LICENSE`](LICENSE).