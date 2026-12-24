<!-- docs/TEAM-GUIDE.md -->
# Team guide

Live app: https://tickoff-sepia.vercel.app
All tasks: https://github.com/TeamElite-ATF/tickoff/issues

## The one rule

Nobody changes `main` directly. Every change is a pull request (a proposal to change the project) that the maintainer approves and merges.

You need a free GitHub account to do any of the options below.

## Pick how you want to help

### A. No code

- Open the live app, try things, and report anything broken: Issues, New issue, Bug.
- Once features exist, follow the checklist in `docs/testing.md` and report what fails.

### B. Edit text on the GitHub website (nothing to install)

1. Open the file in the repository, for example `README.md`.
2. Click the pencil icon (Edit).
3. Make your change.
4. Click "Commit changes" (or "Propose changes"), then "Create pull request".
5. In the description write `Closes #12`, using the number of your issue.

### C. Code

Needs Git, the GitHub CLI (`gh`) signed in to GitHub, Node.js 24, pnpm 10 and a free Neon account. Setup is in `docs/runbook.md`.

One-time setup:

```bash
gh repo clone TeamElite-ATF/tickoff
cd tickoff
```

You are a collaborator, so you don't need a fork.

For each issue:

```bash
git checkout main
git pull origin main
git checkout -b feat/12-toggle-done
```

Use your own issue number and a short name. Start with `feat`, `fix` or `docs`.

Make your change, then check it:

```bash
pnpm install
pnpm lint
pnpm build
```

Commit and open the pull request:

```bash
git add .
git commit -m "feat: let users mark items done"
git push -u origin feat/12-toggle-done
gh pr create --repo TeamElite-ATF/tickoff --title "feat: let users mark items done" --body "Closes #12"
```

## Picking an issue

1. Open the issues list. Labels: `auth`, `lists`, `items`, `deploy`, `ux`, `docs`. Issues labeled `stretch` wait until everything else works.
2. Pick one nobody has taken and comment "I'll take this". The first comment wins and the maintainer confirms.
3. Work on one issue at a time. If you are stuck or out of time, comment so someone else can pick it up.

Each issue title starts with its ID (for example `AUTH-1`), which matches `docs/requirements.md`.

## Done means

The feature works as the issue describes. After merging, the maintainer checks it on the live site and ticks it in `docs/requirements.md`.

## Rules

- Never commit passwords, keys or `.env` files.
- Schema changes: merge the latest `main`, run `pnpm db:generate`, and commit the `drizzle/` files. Don't rename or drop anything the live code uses.
- One issue per pull request, and keep changes small.
- Do not edit files unrelated to your issue.
- If Vercel shows a message or a failed check on your pull request, ignore it and tell the maintainer.

## Stuck?

Comment on your issue with what you tried and what you saw. Screenshots help.