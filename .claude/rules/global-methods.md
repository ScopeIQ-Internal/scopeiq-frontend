---
paths:
  - "src/**/*.{ts,tsx}"
---

# Global Methods, Hooks & Shared Utilities

Prefer the shared building blocks over ad-hoc re-implementations.

## 1. Shared utilities
- `cn(...)` from `@/lib/utils` for every conditional/merged `className`.
- `useAppDispatch` / `useAppSelector` from `@/store/hooks`, never raw `useDispatch`/`useSelector`.
- `useTheme` from `@/components/shared/ThemeProvider` for theme-dependent rendering (e.g. swapping light/dark images).
- `useIsMobile` from `@/hooks/use-mobile` for responsive logic that CSS cannot express.
- Layout shells: `SiteShell` (public pages), `AuthShell` (auth pages) from `@/components/shared/layout`.
- Icons: `lucide-react` or `MaterialIcon`; do not add another icon set.

## 2. Messages & copy
- No hardcoded user-facing strings scattered in JSX for reusable text: success/error messages, labels lists, headings and marketing copy live in the module's `constants/index.ts` (or `content.ts`).
- Backend error messages are shown as returned; fall back to a constant default message.

## 3. Feedback & errors
- User feedback uses `toast` from `sonner` (the `<Toaster />` is mounted in the root layout). Call it from the module entry, not from services.
- Services throw; the caller catches `unknown`, narrows, and toasts. Do not swallow errors silently or `console.log` in committed code.

## 4. HTTP
- All backend calls go through axios in `services/`, targeting `${process.env.NEXT_PUBLIC_API_URL}/api/v1/...`. Prefer one shared axios instance (base URL, `Authorization: Bearer` from the store, `withCredentials` for the httpOnly refresh cookie, 401 → refresh) over per-service configuration. Create it in `src/lib/` if absent.
- Never put secrets in client code; only `NEXT_PUBLIC_*` env vars are exposed.

## 5. Next.js built-ins
- `next/link` for navigation, `next/image` for images, `next/font` for fonts, route `metadata` exports for SEO, `useRouter` from `next/navigation` for programmatic redirects.
- Post-login redirect: not profile-completed → complete-profile; otherwise by role (`project_manager` → PM dashboard, `client` → client dashboard).
