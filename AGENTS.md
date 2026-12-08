# Repository Guidelines

## Project Structure

Mizatech’s marketing site is a Bun workspace with two apps. `apps/web` runs React Router SSR on Express. Register routes in `apps/web/src/routes.ts` and implement them in `src/routes/` within that workspace. Home page sections live in `src/components/home/`, shared shadcn components in `src/components/ui/`, site copy and data in `src/data/`, and static assets in `public/`. The Express entry point is `apps/web/server.ts`.

`apps/pocketbase/pb_hooks/` contains JavaScript hooks, `pb_migrations/` contains schema migrations, and `pb_data/` holds local database and uploaded files.

## Build and Development

Use Node.js 24+, Bun, and PocketBase 0.42.3 on your PATH. Run these commands from the repository root.

- `bun install` installs workspace dependencies from `bun.lock`.
- `bun --env-file=.env.local run dev` starts the web app on port 3000 and PocketBase on port 8090. See [HOW-TO-RUN.md](HOW-TO-RUN.md) for local setup.
- `npm run lint` runs Oxlint with the web workspace’s custom rules.
- `npm run typecheck` generates React Router types and checks TypeScript.
- `npm run build` builds the SSR app into `dist/apps/web`.

## Coding Conventions

Match neighboring files for indentation and quoting. Use lowercase, hyphenated module names where appropriate, such as `site-origin.server.ts`. Keep server-only code in `*.server.ts` modules and keep `server.ts` compatible with Node’s TypeScript type stripping. Published GET responses are shared across visitors, so keep SSR loaders independent of identity and handle authenticated requests through POST actions. Keep root `.env` and runtime database files out of commits.

## Verification and Pull Requests

The repository has no automated test suite or coverage target. Run lint, typecheck, and build, then smoke-test the affected routes locally. For contact form changes, verify submission and validation against local PocketBase.

Git history is empty. Use a short, imperative commit subject such as `Fix contact form validation`. In pull requests, summarize the change and how you verified it, link a related issue when available, and include screenshots for visible changes.
