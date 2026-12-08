---
paths:
  - "src/**/*.tsx"
---

# Component Reuse (no duplicate components)

Before writing any component, markup block, or styled class string: **search first** (`Grep`/`Glob` in `src/components/shared`, `src/components/ui`, and the current module's `components/`). If something equivalent exists, use or extend it. Never create a second version of an existing component.

## Where reusable things live
1. `src/components/ui/` - shadcn primitives (Button, Input, Dialog, ...). Use these instead of raw styled `<button>`/`<input>`. Missing one? `npx shadcn@latest add <name>`.
2. `src/components/shared/` - building blocks used by 2+ modules (inventory below). Add here as soon as a second module needs the same thing.
3. `src/modules/<feature>/components/` - used only inside that feature. Move up to `shared` the moment another module needs it.

## Rules
- **Rule of two**: the second time you need the same markup/behaviour, extract a shared component. Same for repeated class strings, badges, cards, form fields, buttons, loaders.
- Extract with a typed props interface; accept `className` (merged via `cn`) and `children` where sensible; expose variants as props instead of copying.
- Parameterise differences, never fork: if two usages differ slightly, add a prop.
- Data-driven UI: repeated cards/sections/list items come from a typed array in `constants/` rendered by one component.
- No local re-definitions of shared components inside a module file (e.g. a private `IconBadge` or `Field` function) - import the shared one.
- One component per file, named like the file; shared components contain no module-specific copy or API calls.
- When extracting, replace **all** existing usages in the same change and delete the old inline versions.

## Inventory (marketing site) - use these, do not recreate
| Need | Component |
|---|---|
| Icon in a tinted rounded square | `shared/IconBadge` |
| Highlighted metric label ("92% Precision") | `shared/StatPill` |
| Labelled input / textarea for public forms | `shared/FormField` |
| Icons | `shared/MaterialIcon` or `lucide-react` |
| Call-to-action link styled as a button (lime / ghost / dark / line) | `shared/LinkButton` (`linkButtonClass()` for the same look on a non-link, e.g. a dialog trigger) |
| Section eyebrow + headline + lead | `shared/SectionHeading` |
| Fade/slide in when scrolled into view | `shared/Reveal` |
| Card with pointer-following glow + its hover-lit icon square | `shared/SpotlightCard`, `shared/SpotlightIcon` |
| Scroll progress through a pinned (sticky) section | `hooks/use-pinned-progress` |
| Navigation / footer / shells | `shared/Navbar`, `shared/Footer`, `shared/layout/SiteShell` |
| Case-study / how-it-works cards | `modules/case-studies/components/CaseCard`, `modules/how-it-works/components/ViewCard` (move to `shared` if another module needs a card) |

Keep this table updated whenever you add a shared component.
