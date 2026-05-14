# Exhibitors AI — Marketing Site

Marketing site for exhibitors.ai. Source of truth for this repo is **Lovable.dev** (round-trips via GitHub), so coordinate with anyone editing there to avoid overwriting their changes.

## Stack

Vite + React 18 + TypeScript + Tailwind CSS + shadcn/ui + Supabase.

## Quick start

This project uses [**Bun**](https://bun.sh) as its package manager (Lovable.dev uses bun internally, and keeping a single lockfile avoids drift between Lovable's edits and local work).

```sh
# Install bun once, if you don't have it:
curl -fsSL https://bun.sh/install | bash

bun install
bun run dev   # http://localhost:8080 (or whatever Vite picks)
```

See [SETUP.md](./SETUP.md) for architecture, conventions, and the design-system integration plan that this branch is tracking.

## Key locations

- `src/pages/` — route components (Index, LeadIntelligence, Auth, Admin, NotFound)
- `src/components/` — marketing sections (Hero, Benefits, Pricing, etc.)
- `src/components/ui/` — shadcn primitives; generally don't hand-edit, re-generate via shadcn CLI
- `src/integrations/supabase/` — Supabase client + generated types
- `tailwind.config.ts` — semantic tokens mapped to CSS variables
- `src/index.css` — **actual design tokens live here** as `--brand-primary`, `--purple-light`, etc.
- `supabase/` — edge functions, migrations, config

## Design system work (this branch)

Branch `design-system-integration` is for integrating a shared design system. Modify CSS variables in `src/index.css` first — the Tailwind config reads from them. Don't hand-edit `src/components/ui/*` files; use the shadcn CLI to re-sync primitives.

## Scripts

Run via `bun run <script>` (or just `bun <script>`):

- `dev` — Vite dev server with HMR
- `build` — production build
- `build:dev` — development-mode build (source maps, no minify)
- `lint` — ESLint

## Environment

`.env` holds Supabase `VITE_*` variables. These are **public by design** (bundled into the client; Supabase anon key relies on Row-Level Security, not secrecy). Never put `service_role` keys here — those belong in Supabase edge-function secrets only.
