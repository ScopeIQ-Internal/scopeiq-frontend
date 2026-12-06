---
paths:
  - "src/**/*.{ts,tsx}"
---

# Type Safety

## 1. Explicit typing
- No `any` in new code. Use precise interfaces, generics, or `unknown` and narrow it. `catch (error: unknown)` and narrow before reading `.message`.
- Explicit return types on every service method, helper, hook, and exported function. Async functions return `Promise<T>`.
  ```ts
  // YES
  submitDemoRequest: async (data: ContactFormInput): Promise<ApiMessage> => { ... }
  // NO
  submitDemoRequest: async (data) => { ... }
  ```
- Component props: a named `interface <Component>Props`; do not use `React.FC`. Type `children` as `React.ReactNode`.
- No non-null assertions (`!`) or `as` casts to silence errors; fix the type or narrow with a guard. `as const` on constant tables is encouraged.
- Prefer string-literal unions (`'client' | 'project_manager'`) over enums.
- Handle `null`/`undefined` explicitly (optional chaining, early return) before accessing properties.

## 2. API & data types
- Mirror every backend request/response shape in the module's `types/index.ts` (e.g. `AuthUser`, `LoginResponse` matching `../backend` DTOs and `memory_banks/auth.md`). Roles: `'client' | 'project_manager' | 'admin'`.
- Type axios calls: `axios.post<LoginResponse>(...)`. Services return typed domain data, not raw `AxiosResponse`.
- Forms: define a zod schema, derive the type with `z.infer<typeof schema>`, and use `useForm<FormValues>({ resolver: zodResolver(schema) })`. Do not hand-write a duplicate form interface.
- Redux: type state with an interface, actions with `PayloadAction<T>`, and always use `useAppDispatch` / `useAppSelector` from `@/store/hooks`.
- Static tables in `constants/` are typed against an interface from `types/` (`export const HERO_STATS: StatItem[] = [...]`).
