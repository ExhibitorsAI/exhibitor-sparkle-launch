# Setup & Architecture

Detailed setup notes for the Exhibitors AI marketing site. For a quick summary, see [CLAUDE.md](./CLAUDE.md).

## Prerequisites

- [**Bun**](https://bun.sh) — the package manager for this project. Install with `curl -fsSL https://bun.sh/install | bash`. We use bun (not npm) because Lovable.dev edits the repo using bun; keeping a single lockfile prevents drift between Lovable's commits and local work.
- A Supabase project (already configured — credentials in `.env`).

## Install & run

```sh
bun install
bun run dev
```

Vite will print the local URL (typically `http://localhost:8080` per `vite.config.ts`).

### Why bun specifically

Bun is a drop-in replacement for npm that also runs JS/TS directly (no transpile step for scripts), installs much faster, and reads/writes its own binary lockfile (`bun.lockb`). For this project the *reproducibility* argument is the key one: since Lovable uses bun, if we also use bun, the lockfile stays consistent across every edit surface — Lovable, local dev, CI. Mixing npm with bun historically led to two lockfiles describing slightly different dependency trees and unreproducible bugs.

## Project layout

```
src/
├── App.tsx                # Router + providers (React Query, Tooltip, Toaster)
├── main.tsx               # Entry point
├── index.css              # DESIGN TOKENS (CSS custom properties)
├── pages/                 # Route-level components
│   ├── Index.tsx          # "/"
│   ├── LeadIntelligence.tsx  # "/leads"
│   ├── Auth.tsx           # "/auth"
│   ├── Admin.tsx          # "/admin" (wrapped in ProtectedRoute, requireAdmin)
│   └── NotFound.tsx       # "*"
├── components/            # Marketing-site sections
│   ├── Hero.tsx
│   ├── Navigation.tsx
│   ├── Benefits.tsx
│   ├── ProblemsAndSolutions.tsx
│   ├── ValueProposition.tsx
│   ├── ProductShowcase.tsx
│   ├── Pricing.tsx
│   ├── Testimonial.tsx / TestimonialCarousel.tsx
│   ├── LogosSection.tsx
│   ├── WaitlistForm.tsx / WaitlistAdmin.tsx
│   ├── ProposalCTA.tsx
│   ├── ProtectedRoute.tsx # Auth gate wrapper
│   └── ui/                # shadcn primitives (do not hand-edit)
├── integrations/
│   └── supabase/          # Supabase client, generated types
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities (utils.ts → cn() helper)
└── assets/                # Static images

supabase/
├── config.toml            # Local dev config
├── functions/             # Edge Functions (Deno)
└── migrations/            # SQL migrations

public/                    # Static files served as-is
```

## Design system (the focus of this branch)

### How theming works

Theming uses **shadcn/ui's CSS-variable pattern**. There are three layers:

1. **`src/index.css`** — defines CSS custom properties like `--background`, `--primary`, `--brand-primary`, `--purple-light`, `--gradient-hero`, `--shadow-glow`, etc. Both a light theme (`:root`) and a dark theme (`.dark`) live here.
2. **`tailwind.config.ts`** — maps semantic names to those variables, e.g. `primary: 'hsl(var(--primary))'`. This is what lets you write `bg-primary` or `text-brand-primary` in components.
3. **Components** — use the semantic Tailwind classes (`bg-primary`, `text-muted-foreground`) rather than raw colors.

**Implication for design-system work:** to change the theme, edit CSS variables in `index.css`. Rarely touch `tailwind.config.ts`. Never edit component files to hardcode colors.

### Custom tokens beyond shadcn defaults

Already defined in `tailwind.config.ts`:
- `brand-primary`, `purple-light`, `purple-medium`, `purple-blue` — brand colors
- `gradient-hero`, `gradient-card`, `gradient-accent`, `gradient-white` — background images
- `shadow-glow`, `shadow-elegant` — box shadows
- Animations: `fade-in`, `slide-up`, `glow-pulse`, `wiggle`, `accordion-down/up`

### shadcn primitives

Configured via `components.json`:
- Style: `default`
- Base color: `slate`
- CSS variables: enabled
- Aliases: `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`, `@/lib`

To add a new shadcn component: `npx shadcn@latest add <component>`. Do not hand-edit files in `src/components/ui/`.

## Supabase integration

Client is instantiated in `src/integrations/supabase/`. Auth state drives `ProtectedRoute.tsx`.

**Public env vars (checked into repo):**
- `VITE_SUPABASE_PROJECT_ID` — project ref
- `VITE_SUPABASE_URL` — API URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` — anon JWT. Public by design. Security relies on Row-Level Security policies, not on key secrecy.

**Never commit:** `service_role` keys, which bypass RLS. If an edge function needs one, set it via `supabase secrets set` — it's only available to the function at runtime.

## Lovable.dev round-trip

This repo is the GitHub side of a [Lovable](https://lovable.dev/projects/d3d84254-fee0-4009-a02c-16546e37da3b) project. The loop:

1. Edits in Lovable → auto-commit to `main`.
2. Local `git push` → reflected in Lovable.

**Coordination risks:**
- If someone is actively prompting Lovable while you're working locally, you'll get merge conflicts. Communicate before long sessions.
- Lovable edits go to `main`. This branch (`design-system-integration`) won't be touched by Lovable until it's merged.
- `lovable-tagger` (a dev dependency) annotates components during build so Lovable can map edits back to source. Leave it alone.

## Routing

React Router v6 (`BrowserRouter`). Routes defined in `src/App.tsx`. The catch-all `*` route must stay last.

## State & data

- **Server state:** TanStack Query (`@tanstack/react-query`) — a single `QueryClient` lives at the app root.
- **Forms:** `react-hook-form` + `zod` for validation (via `@hookform/resolvers`).
- **Notifications:** both `Toaster` (shadcn) and `Sonner` are mounted — prefer `sonner` for new code (simpler API).

## Form integrations

Two separate backend options are documented:
- [GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md) — Google Sheets backend for waitlist
- [MICROSOFT_FORMS_SETUP.md](./MICROSOFT_FORMS_SETUP.md) — Microsoft Forms alternative

## Git workflow

- `main` — the trunk; auto-updated by Lovable.
- `design-system-integration` — this branch, for design-system work.
- Push with `git push -u origin design-system-integration` on first push to set upstream, then open a PR against `main`.

## Known house-keeping items

- **`.env` is tracked in git.** It's been added to `.gitignore` so new edits won't auto-commit, but the existing file is still in the repo. That's fine for now (only public anon keys), and keeping it tracked means fresh clones work without extra setup. If a server-side secret (e.g. `SUPABASE_SERVICE_ROLE_KEY`) is ever added to `.env`, run `git rm --cached .env` to fully untrack it first.
