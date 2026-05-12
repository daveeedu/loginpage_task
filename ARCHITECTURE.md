# Architecture Guide

Enterprise-grade React + TypeScript architecture designed for scalable, multi-team development with a .NET backend.

---

## Folder Structure

```
src/
├── app/                          # App shell & bootstrap
│   ├── App.tsx                   # Root component — composes providers + router
│   ├── providers.tsx             # All providers stacked (Redux, React Query, ErrorBoundary, Notifications)
│   └── router.tsx                # Centralized route config with lazy loading + guards
│
├── config/                       # Application configuration (zero business logic)
│   ├── env.ts                    # Typed env vars from import.meta.env
│   ├── routes.ts                 # Route path constants — single source of truth for URLs
│   ├── constants.ts              # App-wide constants (storage keys, query keys, enums)
│   └── index.ts                  # Barrel export
│
├── lib/                          # Third-party library wrappers
│   ├── axios.ts                  # Axios instance + interceptor composition
│   ├── api-client.ts             # Generic typed request functions (get/post/put/patch/del)
│   ├── query-client.ts           # TanStack Query client config (staleTime, retry logic)
│   ├── logger.ts                 # Structured logger (debug/info/warn/error)
│   ├── interceptors/
│   │   ├── auth.interceptor.ts   # Injects Bearer token on every request
│   │   ├── refresh.interceptor.ts # 401 → refresh token → retry queued requests
│   │   └── error.interceptor.ts  # Normalizes .NET ProblemDetails → AppError
│   └── index.ts
│
├── features/                     # Feature modules (domain-driven)
│   ├── auth/                     # Authentication domain
│   │   ├── api/                  # Auth API calls (login, refresh, logout)
│   │   ├── components/           # Auth-specific components (LoginForm, SocialButtons)
│   │   ├── hooks/                # Auth hooks (useAuth — login, logout, state)
│   │   ├── pages/                # Auth pages (LoginPage)
│   │   ├── store/                # Auth Redux slice (user, tokens, isAuthenticated)
│   │   ├── types/                # Auth type re-exports
│   │   └── index.ts              # Barrel export — public API of this feature
│   ├── dashboard/                # Dashboard domain
│   │   ├── api/                  # Dashboard API (overview, analytics)
│   │   ├── components/           # Dashboard widgets
│   │   ├── hooks/                # React Query hooks (useDashboardOverview)
│   │   ├── pages/                # DashboardPage
│   │   ├── types/
│   │   └── index.ts
│   └── admin/                    # Admin domain
│       ├── pages/                # AdminPage
│       └── index.ts
│
├── components/                   # Shared reusable components
│   ├── ui/                       # Design-system primitives (Button, Input, Spinner)
│   ├── layout/                   # Page layouts (AuthLayout, MainLayout, AdminLayout)
│   ├── feedback/                 # User feedback (ErrorBoundary, Skeleton, Notifications)
│   └── guards/                   # Route guards (RouteGuard, RoleGuard)
│
├── hooks/                        # Shared custom hooks
│   ├── use-debounce.ts
│   ├── use-media-query.ts
│   └── use-local-storage.ts
│
├── services/                     # Shared API services
│   └── api/
│       ├── endpoints.ts          # All API endpoint URLs centralized
│       └── base.service.ts       # Generic CRUD factory: createCrudService<T>()
│
├── store/                        # Global Redux store
│   ├── index.ts                  # Store config + type exports (RootState, AppDispatch)
│   ├── hooks.ts                  # Typed useAppDispatch / useAppSelector
│   └── slices/
│       └── ui.slice.ts           # Global UI state (sidebar, theme, modals)
│
├── types/                        # Shared TypeScript types
│   ├── api.types.ts              # API response wrappers, pagination
│   ├── auth.types.ts             # Auth entities (user, tokens, credentials)
│   ├── common.types.ts           # Component prop types
│   ├── dto/                      # .NET DTO mirrors
│   │   └── auth.dto.ts           # LoginRequestDto, LoginResponseDto, etc.
│   └── index.ts
│
├── utils/                        # Pure utility functions
│   ├── cn.ts                     # clsx + tailwind-merge
│   ├── storage.ts                # Typed localStorage wrapper
│   ├── format.ts                 # Date, currency, number formatters
│   └── validators.ts             # Yup validation schemas
│
├── assets/                       # Static assets
│   ├── images/
│   ├── icons/
│   │   └── index.ts              # Barrel export for all icon imports
│   └── fonts/
│
└── __tests__/                    # Test infrastructure
    ├── setup.ts                  # Vitest global setup
    ├── utils.tsx                 # Custom render with all providers
    └── mocks/                    # MSW mock handlers
        ├── handlers.ts
        └── server.ts
```

---

## State Management

### The Two-Layer Model

| Layer            | Tool           | What lives here                                             |
| ---------------- | -------------- | ----------------------------------------------------------- |
| **UI State**     | Redux Toolkit  | Auth (user, tokens), sidebar, theme, modals, global loading |
| **Server State** | TanStack Query | All API data — cached, refetched, paginated automatically   |

### Rules

1. **Never duplicate server data in Redux.** If it comes from the API, it belongs in React Query.
2. **Use `useAppSelector`/`useAppDispatch`** (from `store/hooks.ts`) — never raw `useSelector`/`useDispatch`.
3. **Feature slices** live inside `features/{name}/store/`. Global slices live in `store/slices/`.
4. **React Context** is only for truly scoped state (theme, toast) — never for data that crosses feature boundaries.

---

## API Architecture

### Request Flow

```
Component → useAuth() / useQuery() → api function → api-client (typed) → Axios instance
                                                                              │
                                                         ┌──────────────────────┤
                                                         │ auth.interceptor     │ → Inject Bearer token
                                                         │ refresh.interceptor  │ → 401 → refresh → retry
                                                         │ error.interceptor    │ → Normalize to AppError
                                                         └──────────────────────┘
```

### Adding a new API call

1. Add endpoint URL to `services/api/endpoints.ts`
2. Create DTO types in `types/dto/{entity}.dto.ts`
3. Create API functions in `features/{name}/api/{name}.api.ts` using `get`/`post` from `lib/api-client`
4. Create a React Query hook in `features/{name}/hooks/use-{name}.ts`
5. Use the hook in your component — never call API functions directly from components

### Token Refresh

The refresh interceptor handles concurrent 401s:

- First 401 triggers a refresh
- Concurrent requests are queued until refresh completes
- All queued requests retry with the new token
- If refresh fails → clear tokens → redirect to login

---

## Routing

### Lazy Loading

All feature pages use `React.lazy()` + `<Suspense>` with `<PageSkeleton />` fallback.

### Guard Layers

1. **RouteGuard** — authentication check (`mode: 'authenticated' | 'guest'`)
2. **RoleGuard** — role-based access (`allowedRoles: UserRole[]`)

### Adding a new route

1. Create the page in `features/{name}/pages/{Name}Page.tsx`
2. Add the path to `config/routes.ts`
3. Add the lazy import + route entry in `app/router.tsx`
4. Wrap with the appropriate guard

---

## Code Standards

### Naming Conventions

| Type            | Convention                      | Example         |
| --------------- | ------------------------------- | --------------- |
| Component files | PascalCase                      | `LoginForm.tsx` |
| Hook files      | kebab-case with `use-` prefix   | `use-auth.ts`   |
| Slice files     | kebab-case with `.slice` suffix | `auth.slice.ts` |
| API files       | kebab-case with `.api` suffix   | `auth.api.ts`   |
| Type files      | kebab-case with `.types` suffix | `api.types.ts`  |
| DTO files       | kebab-case with `.dto` suffix   | `auth.dto.ts`   |
| Utility files   | kebab-case                      | `format.ts`     |
| Config files    | kebab-case                      | `routes.ts`     |

### Import Aliases

`@/` maps to `src/`. Always use path aliases over relative paths:

```tsx
// Good
import { useAuth } from '@/features/auth/hooks/use-auth';

// Bad
import { useAuth } from '../../../features/auth/hooks/use-auth';
```

### Barrel Exports

Every folder exposes an `index.ts` that controls its public API. Import from the barrel:

```tsx
// Good — imports from barrel
import { LoginPage, useAuth } from '@/features/auth';

// Acceptable — imports from specific file (for tree-shaking clarity)
import { useAuth } from '@/features/auth/hooks/use-auth';

// Bad — imports internals that aren't part of the public API
import { someInternalHelper } from '@/features/auth/utils/internal';
```

### Pre-commit Hooks

Husky + lint-staged runs on every commit:

- `.ts/.tsx` files → ESLint fix + Prettier
- `.css/.json/.md` files → Prettier

---

## Anti-Patterns to Avoid

1. **Raw `fetch()` in components** → Always use the `lib/api-client` + feature API layer
2. **`any` type** → Use proper DTOs and generics. `unknown` + type guards if truly dynamic.
3. **Prop drilling 3+ levels** → Extract to a hook or use store
4. **God components (300+ lines)** → Split into container + presentational, extract logic to hooks
5. **Duplicating server state in Redux** → Server data belongs in React Query
6. **Business logic in JSX** → Extract to hooks or utility functions
7. **Inline styles mixed with Tailwind** → Pick one approach per component
8. **Importing across feature boundaries** → Features should only import from other features' barrel exports
9. **Modifying generated files** (package-lock.json) → Use `npm install`
10. **Console.log in production** → Use `lib/logger` which filters by environment

---

## Adding a New Feature

1. Create folder: `src/features/{name}/`
2. Add subfolders: `api/`, `components/`, `hooks/`, `pages/`, `types/`
3. If feature needs Redux state, add `store/` with a slice
4. Create `index.ts` barrel export at the feature root
5. Add route to `config/routes.ts`
6. Add lazy import + route in `app/router.tsx`
7. If feature has its own API, add endpoints to `services/api/endpoints.ts`

---

## Testing Strategy

- **Unit tests**: Co-located with feature (`features/{name}/__tests__/`)
- **Integration tests**: In `__tests__/` root with MSW for API mocking
- **Custom render**: `__tests__/utils.tsx` wraps components with all providers
- **Tools**: Vitest + React Testing Library + MSW

---

## CI Pipeline (Recommended)

```yaml
steps:
  - npm ci
  - npm run lint
  - npm run typecheck
  - npm run test
  - npm run build
```
