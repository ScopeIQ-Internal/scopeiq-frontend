---
paths:
  - "src/**/*.{ts,tsx}"
---

# Code Patterns

## 1. Module structure & naming
Every feature lives in `src/modules/<feature>/` (kebab-case folder). Routes in `src/app/` only render a module.

```
src/modules/<feature>/
  index.tsx            # exports the module entry: <Feature>Module
  components/          # module-only UI, PascalCase files (CaseCard.tsx)
  constants/index.ts   # copy, options, static data, UPPER_SNAKE_CASE exports
  helpers/<feature>Helper.ts   # pure functions, exported as a `<feature>Helper` object
  services/<feature>Service.ts # API calls, exported as a `<feature>Service` object
  types/index.ts       # interfaces & type aliases
  assets/              # module-only images
```
- Nested sub-features get their own folder with the same layout.
- Components: PascalCase file + PascalCase function. Hooks: `use-kebab-case.ts` in `src/hooks` (shared) or `use<Name>.ts` inside the module. Slices: `<name>Slice.ts`.
- Module entries and page components use **named exports** (`export function HomeModule`) in new code; `page.tsx`/`layout.tsx` use the default export Next requires.
- Add `'use client'` only on files that need state, effects, event handlers, or browser APIs, and keep it as low in the tree as possible.

## 2. Coding patterns
- Function components with an explicit props interface (`interface HeroProps`); no class components.
- Tailwind utilities for styling; merge conditionals with `cn()` from `@/lib/utils`. No inline `style` unless a value is truly dynamic.
- Use the design tokens defined in `src/app/globals.css` (`bg-background`, `text-foreground`, `var(--primary)`, `var(--line)`, `var(--on-surface-variant)` ...) so light/dark both work. Never hardcode hex colors.
- Fonts come from the layout variables (Poppins sans, JetBrains Mono for mono/labels); do not import other fonts.
- Repeated class strings or markup used 2+ times become a shared component (see `component-reuse.md`); check `src/components/shared` before writing new UI.
- The React Compiler is on: do not add `useMemo`/`useCallback`/`React.memo` for performance.
- Animations via `framer-motion`; keep them subtle and short.
- DRY & SRP: one component = one responsibility; split any component past ~150 lines.

## 3. Import order
Separate groups with a blank line:
1. React / Next (`react`, `next/link`, `next/image`)
2. Third-party packages (`framer-motion`, `lucide-react`, `zod`)
3. `@/` absolute imports (`@/components/ui/...`, `@/lib/utils`)
4. Relative module imports (`./components/X`, `../types`, assets)
Use `import type` for type-only imports.

```tsx
import { useState } from 'react';
import Link from 'next/link';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { HERO_STATS } from '../constants';
import type { StatItem } from '../types';
```
