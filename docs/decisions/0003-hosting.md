<!-- docs/decisions/0003-hosting.md -->
# 0003: Hosting

Status: Accepted (interim). Date: 2026-12-19.

## Context

The app needs a public HTTPS URL that stays up through judging. The team has no paid hosting plan.

## Decision

Deploy on Vercel Hobby, owned by the project maintainer. Contributions reach `main` only through pull requests the maintainer approves.

## Alternatives considered

- **Netlify Free:** 300 credits per month, and projects pause when they are used up, which risks downtime during judging.
- **Render Free:** web services spin down after 15 minutes without traffic, with a spin-up of about a minute. A keep-awake cron job is possible but not officially supported.
- **Cloudflare:** preferred by the maintainer. Its team model and Next.js 16 support have not been evaluated yet.

## Consequences

- On Vercel Hobby, only the account owner can trigger deployments. Whether a merged pull request authored by a teammate deploys has not been verified. Check it when the first teammate pull request merges.
- If that check fails, options are deploying through the Vercel CLI, moving to another host, or a paid Vercel team.
- Revisit hosting after the required features work, and before judging.