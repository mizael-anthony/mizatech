# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The Mizatech LLC marketing site, exported from the Hostinger Horizons builder platform. A Bun-managed monorepo with two workspaces:

- `apps/web` — React Router 8 SSR app on Express (port 3000)
- `apps/pocketbase` — PocketBase 0.42.3 backend with its data (`pb_data/`), migrations, and hooks

## Commands

```sh
bun install                                        # deps (bun.lock is the source of truth)

# from the repo root — runs web (:3000) and PocketBase (:8090) concurrently
bun --env-file=.env.local run dev
# or, on Linux: set -a && . ./.env.local && set +a && bun run dev

npm run lint                                       # oxlint (apps/web; custom plugins at apps/web/*.mjs)
npm run typecheck                                  # react-router typegen && tsc --noEmit
npm run build                                      # react-router build → dist/apps/web

npm run migrations:up --prefix apps/pocketbase     # apply PocketBase migrations
npm run migrations:snapshot --prefix apps/pocketbase  # snapshot current collections
```

No test suite is configured. `knip` is installed at the root for unused-code detection (`npx knip`; config in `knip.json`).

Do not run PocketBase's `npm start` locally — it points at `/data` (production layout); its `dev` script serves `pb_data/`.

## Environment

- The root `.env` holds every secret (PocketBase superuser creds, `PB_ENCRYPTION_KEY`, `BUILDER_MAILER_*`, `CORS_ORIGIN`, `INTERNAL_REQUEST_SECRET`, `WEBSITE_DOMAIN`, `WEBSITE_ID`). Never commit it. Run commands with it loaded — the dev script does not load it itself.
- On the published site, `/hcgi/api/*` reaches the platform's API server and `/hcgi/platform/*` reaches PocketBase. Locally those map to `http://localhost:3001` and `http://localhost:8090` (see `HOW-TO-RUN.md`). Full URLs built from `WEBSITE_DOMAIN` deliberately point at the published site — leave them. There is no proxy in this codebase: the platform edge does the routing in production.

## Architecture

### Process entry: `apps/web/server.ts`

Node runs this file directly (type stripping) in both dev and production, so it stays **erasable TypeScript only** (`import type`, no enums, no parameter properties). It owns the single HTTP server:

- Express serves React Router SSR — Vite middleware in dev, the build in prod (`dist/apps/web`).
- WebSocket upgrades on `/ws` go to the realtime server; Vite's HMR socket shares the same server via its own subprotocol.
- The reloadable module graph is `server/app.ts` — anything that should hot-reload in dev is imported there, not in `server.ts`.

### Edge-cache constraint (governs all data handling)

Published sites edge-cache **every server GET response (HTML and `.data`) by URL for all visitors**. Therefore:

- Server-rendered output must never depend on who is asking. No per-user data in loaders; auth lives in the browser.
- Auth is client-side (`src/lib/require-auth.ts`, PocketBase authStore in localStorage) and runs in `clientLoader` with `clientLoader.hydrate = true` + a `HydrateFallback`.
- Any authenticated API endpoint must be an action (POST), never a GET — `/api/*` GET responses are cached too.

### Routing and API routes

Routes are declared explicitly in `src/routes.ts` (React Router config routes, not file-based). `src/routes/api.$.ts` is the catch-all that returns JSON 404; more specific `/api/*` routes win. Resource routes wrap their handler in `withApi` from `src/lib/api.server.ts` — that wrapper is what applies JSON shapes, security headers, rate limiting, and body limits, because there is no global middleware. `src/lib/site-origin.server.ts` derives the public origin (HTTPS except localhost; never trust `X-Forwarded-Proto`).

### PocketBase access tiers (`src/lib/`)

Three clients, in order of preference:

1. `pocketbase-public.server.ts` — default for loaders/actions. `pocketbasePublic(request)` acts as an anonymous visitor (collection rules apply, including guest creates); `pocketbaseAsUser(request, token)` acts as the signed-in user (owner rules) in **actions only**. Each builds a fresh per-request client and forwards the visitor's IP so per-IP rate limits aren't shared.
2. `pocketbase-client.server.ts` — superuser client (`pocketbaseAdmin`) with lazy auth + health retries. Only for work that must bypass collection rules (webhooks, aggregation).
3. `pocketbase-client.ts` — the browser client, base URL `/hcgi/platform`, localStorage session, auto-clears auth and reloads on a 401.

The `.server.ts` suffix keeps a module out of the client bundle (with the exception noted in `server.ts`, which resolves `@/` through Vite and can't import these directly).

### Realtime (`/ws`)

Transport is template-owned: `src/lib/realtime.server.ts` implements the handshake, rooms, per-client delivery, keepalive, and abuse limits. Room behavior belongs to `src/realtime/handler.server.ts`, which exports a definition from `defineRealtime` (one room kind) or `defineRealtimeChannels` (several, distinguished by `<channel>:` prefixes in the room id); `server/app.ts` wires it up. Currently the exported definition is `null`, so `/ws` is closed until a feature needs it. Without an `onMessage` handler a room is a pure relay.

### Lint-enforced conventions (oxlint, `.oxlintrc.json`)

`correctness` is off globally, so only explicitly listed rules run, plus the custom `horizons/*` rules — these encode real invariants:

- PocketBase filters must be built with `filter(expr, params)`, never template literals or concatenation (injection).
- `toLocaleString`-style formatters must take an explicit locale + options (locale-dependent output breaks SSR hydration).
- No `\uXXXX` escapes in JSX text — visitors would see them verbatim.
- `src/components/**` and `src/hooks/**` may not import `*.server` modules.

### Content

- `src/components/home/*` — page sections composing the single route's content.
- `src/data/*.ts` — static content (services, principles, founder, business).
- `src/components/ui/` — stock shadcn/radix kit; oxlint deliberately ignores it, as it ignores `plugins/**`.
- `src/lib/seo.ts` — page `meta` helper (title/description/image + JSON-LD).

### `plugins/` (apps/web)

Platform-owned Horizons runtime, not app code: the visual-editor/preview iframe channel, banner, session journal, build guard, and PocketBase-auth Vite plugins, plus `plugins/horizons-runtime/` runtime scripts. Touch only when a platform-behavior bug is the issue.

### PocketBase workspaces (`apps/pocketbase`)

- `pb_data/` holds the databases (`data.db`, `auxiliary.db`) and `types.d.ts` (generated collection types).
- `pb_migrations/` holds collection migrations (schema changes go through `pocketbase migrate`, with snapshots written via `migrations:snapshot`).
- `pb_hooks/*.pb.js` are PocketBase JS hooks, including the platform's `horizons-promote` deploy machinery and the builder mailer — mostly platform-owned; custom apps add their own `.pb.js`/`.js` files here.
- Domain data is minimal: system auth collections (`users`, `_superusers`, …) plus one custom `inquiries` collection backing the contact form.
