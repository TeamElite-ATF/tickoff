<!-- README.md -->
# tickoff

A to-do list web app with user accounts, built in public for the warm-up exercise of an AI course build phase.

## Status

Early build. The Next.js scaffold is deployed at https://tickoff-sepia.vercel.app and still shows the default page. Authentication, lists, items and the test account are not built yet. Progress is tracked in [`docs/requirements.md`](docs/requirements.md).

## What it does

- Sign up, log in and log out with email and password.
- Create, rename and delete lists (delete asks for confirmation).
- Add, edit, complete, reopen and delete items in a list.
- Each list shows how many items are still open.
- All data is stored on the server. Every user sees only their own lists and items.

## Stack and hosting

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router, TypeScript) |
| Database | Neon Postgres |
| ORM | Drizzle |
| Auth | Better Auth |
| Hosting | Vercel |

Reasons for each choice are in [`docs/decisions/0001-stack.md`](docs/decisions/0001-stack.md).

## Run it locally

Follow [`docs/runbook.md`](docs/runbook.md).

## Known issues

- The Neon Free plan scales the database to zero after 5 minutes of inactivity, so the first request after an idle period is slower than later ones.

## Documentation

| File | Purpose |
| --- | --- |
| `docs/requirements.md` | Checklist mapped to the brief |
| `docs/architecture.md` | Stack, data model, auth flow, authorization rules |
| `docs/runbook.md` | Local setup, environment variables, deployment |
| `docs/testing.md` | Manual isolation checklist and test commands |
| `docs/submission.md` | Deliverables for the judges |
| `docs/TEAM-GUIDE.md`                     | How to pick up and finish a task, for everyone on the team                            |
| `docs/HANDOFF.md` | Current state, next step and session protocol |
| `docs/decisions/` | One short file per architectural decision |

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

MIT. See [`LICENSE`](LICENSE).