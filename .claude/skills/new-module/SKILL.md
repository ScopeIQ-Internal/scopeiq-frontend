---
name: new-module
description: Scaffold a new frontend feature module and its route (page, module entry, components, constants, helpers, services, types) following ScopeIQ conventions. Use when adding a page or feature.
disable-model-invocation: true
argument-hint: <module-name> [route]
---

Create `src/modules/$0/` and its route, following `.claude/rules/`.

1. Read a reference module (`src/modules/home` or `src/modules/auth/signin`) and the matching `src/app/**/page.tsx` first.
2. Create `index.tsx` (exports `<Name>Module`), `components/`, `constants/index.ts`, `helpers/`, `services/`, `types/index.ts`.
3. Add `src/app/<group>/<route>/page.tsx` that only renders the module. Place it in the right route group (`(auth)`, `(statics)`, or a new one with a layout).
4. Reuse `@/components/ui` primitives; add missing ones with `npx shadcn@latest add`.
5. Run `npm run lint && npm run build`, then verify in the browser (light + dark, mobile + desktop).
