# ScopeIQ Frontend (marketing site)

Public marketing site only: home, how-it-works, case studies, about, contact. Authentication, onboarding and dashboards live in `../app` (Vite + React); do not add them here. Sign In / Get Started link out to the app via `APP_SIGNIN_URL` in `src/lib/constants.ts` (env `NEXT_PUBLIC_APP_URL`).

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui (base-nova, Base UI). Forms: react-hook-form + zod. HTTP: axios.

## Commands
- `npm run dev` – dev server
- `npm run build` – production build (also type-checks); run before finishing a change
- `npm run lint` – eslint
- Add shadcn components: `npx shadcn@latest add <component>` (output goes to `src/components/ui`)

## Structure
- `src/app/` – routing only. Route group `(statics)`. A `page.tsx` just renders a module (e.g. `<HomeModule />`).
- `src/modules/<feature>/` – all feature code: `index.tsx` (entry), `components/`, `constants/`, `helpers/`, `services/` (API calls), `types/`, `assets/`.
- `src/components/ui/` – shadcn primitives (generated; avoid hand-editing beyond styling).
- `src/components/shared/` – app-wide components (Navbar, Footer, shells, ThemeProvider).
- `src/lib/utils.ts` (`cn`), `src/hooks/` – shared utilities and hooks. Alias `@/*` → `src/*`.

## Code rules (`.claude/rules/`, auto-loaded when editing `src/**/*.{ts,tsx}`)
These define how code is written here, mirroring the backend's rule set:
- `component-reuse.md` – search `components/shared`/`ui` first, never duplicate a component, rule of two, inventory of reusable components
- `code-patterns.md` – module layout, naming, `'use client'` policy, styling tokens, import order
- `type-safety.md` – no `any`, explicit return types, props interfaces, zod-inferred form types, API types
- `separation-of-concerns.md` – page → module → components/services/helpers boundaries
- `global-methods.md` – shared utilities (`cn`, theme, sonner toasts), copy in constants

Key points: pages only render modules; API calls only in `services/`; no hardcoded colors (use theme tokens); Server Components by default.
- Next 16 differs from older versions: when unsure about an API, check `node_modules/next/dist/docs/` rather than guessing.
- Never commit `.env*`; only `NEXT_PUBLIC_*` vars reach the browser.

## Workflow
- Match existing patterns in a neighboring module before adding new ones (`src/modules/home` is a good reference).
- After edits: `npm run lint` and `npm run build`. Check UI changes in the browser in both light and dark themes and at mobile width.
- Scaffold features with `/new-module`; review with the `ui-reviewer` subagent.
