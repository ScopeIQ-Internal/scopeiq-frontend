---
paths:
  - "src/**/*.{ts,tsx}"
---

# Global Methods, Hooks & Shared Utilities

Prefer the shared building blocks over ad-hoc re-implementations.

## 1. Shared utilities
- `cn(...)` from `@/lib/utils` for every conditional/merged `className`.
- `useTheme` from `@/components/shared/ThemeProvider` for theme-dependent rendering (e.g. swapping light/dark images).
- `useIsMobile` from `@/hooks/use-mobile` for responsive logic that CSS cannot express.
- Layout shell: `SiteShell` from `@/components/shared/layout`.
- Icons: `lucide-react` or `MaterialIcon`; do not add another icon set.

## 2. Messages & copy
- No hardcoded user-facing strings scattered in JSX for reusable text: success/error messages, labels lists, headings and marketing copy live in the module's `constants/index.ts` (or `content.ts`).
- Backend error messages are shown as returned; fall back to a constant default message.

## 3. Feedback & errors
- User feedback uses `toast` from `sonner` (the `<Toaster />` is mounted in the root layout). Call it from the module entry, not from services.
- Services throw; the caller catches `unknown`, narrows, and toasts. Do not swallow errors silently or `console.log` in committed code.

## 4. HTTP & the app
- This is the marketing site: it has **no authentication, sessions or dashboards**. Those live in `../app`. Link to them only through `APP_URL` / `APP_SIGNIN_URL` from `@/lib/constants` (plain `<a href>`, not `next/link`); never hardcode the app's origin.
- Backend calls (e.g. contact/demo forms) go through axios in `services/`, with the base URL from a `NEXT_PUBLIC_*` env var. Never put secrets in client code; only `NEXT_PUBLIC_*` vars are exposed.

## 5. Next.js built-ins
- `next/link` for navigation, `next/image` for images, `next/font` for fonts, route `metadata` exports for SEO, `useRouter` from `next/navigation` for programmatic redirects.
