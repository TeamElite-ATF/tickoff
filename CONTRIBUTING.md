<!-- CONTRIBUTING.md -->
# Contributing to tickoff

## Workflow

1. Pick an open issue. There is one issue per requirement in `docs/requirements.md`.
2. Branch from `main`: `<type>/<issue-number>-<short-name>`, for example `feat/12-create-list`.
3. Commit with Conventional Commits: `feat`, `fix`, `docs`, `chore`, `refactor`, `test`.
4. Open a pull request that closes exactly one issue (`Closes #<issue-number>`).
5. The project maintainer approves and merges. Do not push directly to `main`. Keep branches short-lived.

## Rules

- Never commit secrets. `.env*` files stay out of the repository; only `.env.example` is committed.
- Every query on user data is scoped by the signed-in user. See `docs/architecture.md`.
- Run your tests and the checks in `docs/testing.md` on your own machine before opening a pull request.
- A requirement is ticked in `docs/requirements.md` only after it works on the live URL.
- Update `docs/HANDOFF.md` in every pull request that changes project state.

## Slices

Work is split by vertical slice so people do not collide: `auth`, `lists`, `items`, `deploy`, `ux`, `docs`.

## Reporting problems

Use the issue templates in `.github/ISSUE_TEMPLATE/`.