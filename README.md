# Enterprise React App

A production-ready enterprise React application boilerplate built with **React 18**, **TypeScript**, **Vite**, **Redux Toolkit**, **React Query**, and **React Router v6**.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| Redux Toolkit | Global state management |
| TanStack Query (React Query) | Server state & data fetching |
| React Router v6 | Client-side routing |
| Axios | HTTP client |
| React Hook Form | Form management |
| Zod | Schema validation |
| i18next | Internationalisation |
| Vitest + Testing Library | Unit & integration tests |
| Playwright | End-to-end tests |

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** >= 18.x ([download](https://nodejs.org))
- **npm** >= 9.x (comes with Node.js)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy the development environment file to your root:

```bash
cp config/.env.development .env
```

Update the values in `.env` as needed:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_NAME=EnterpriseApp
VITE_ENV=development
```

### 3. Start the development server

```bash
npm run dev
```

The app will open at [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run unit tests with Vitest |
| `npm run test:ui` | Open Vitest UI |
| `npm run test:coverage` | Generate test coverage report |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run lint` | Lint all TypeScript files |
| `npm run lint:fix` | Auto-fix lint issues |
| `npm run format` | Format code with Prettier |
| `npm run type-check` | Run TypeScript type checking only |

---

## Project Structure

```
src/
├── assets/              # Static files (images, fonts, icons)
├── components/
│   ├── ui/              # Dumb, reusable components (Button, Input, Modal...)
│   └── shared/          # Business-aware shared components (Header, Sidebar...)
├── features/            # Feature modules (self-contained)
│   ├── auth/
│   ├── dashboard/
│   └── users/
├── hooks/               # Global custom hooks
├── layouts/             # Page layout wrappers
├── lib/                 # Third-party library config (axios, react-query, i18n)
├── pages/               # Route-level page components
├── routes/              # Router config & route guards
├── services/            # API service layer
├── store/               # Redux store + slices
├── styles/              # Global CSS
├── types/               # Global TypeScript types
└── utils/               # Pure utility functions & constants
```

Each feature folder (`features/auth`, `features/users`, etc.) is **self-contained**:

```
features/auth/
├── components/     # UI components for this feature
├── hooks/          # Custom hooks
├── services/       # API calls
├── store/          # Redux slice (if feature needs local state)
├── types/          # TypeScript types
└── index.ts        # Barrel export
```

---

## Path Aliases

All aliases are configured in `tsconfig.json` and `vite.config.ts`:

```ts
import { Button } from '@components/ui'
import { useAuth } from '@hooks/useAuth'
import { authApi } from '@services/api/authApi'
import { store } from '@store/index'
```

| Alias | Maps to |
|---|---|
| `@/*` | `src/*` |
| `@components/*` | `src/components/*` |
| `@features/*` | `src/features/*` |
| `@hooks/*` | `src/hooks/*` |
| `@layouts/*` | `src/layouts/*` |
| `@lib/*` | `src/lib/*` |
| `@pages/*` | `src/pages/*` |
| `@routes/*` | `src/routes/*` |
| `@services/*` | `src/services/*` |
| `@store/*` | `src/store/*` |
| `@utils/*` | `src/utils/*` |
| `@types/*` | `src/types/*` |

---

## Adding a New Feature

1. Create a folder under `src/features/your-feature/`
2. Add sub-folders: `components/`, `hooks/`, `services/`, `types/`
3. Create a barrel `index.ts` that exports what other modules need
4. Add a route in `src/routes/routes.config.ts` and `AppRouter.tsx`
5. Create a thin page component in `src/pages/YourFeature/`

---

## State Management

**Global state** lives in Redux (`src/store/slices/`). Use it for:
- Authentication state
- UI state (sidebar, theme, notifications)

**Server state** is managed by React Query. Use it for:
- API data fetching, caching, and synchronization

**Local/form state** uses `useState` or `react-hook-form`. Use it for:
- Form inputs
- Component-level toggles

---

## Authentication Flow

1. User submits `LoginForm`
2. `useAuth.login()` calls `authApi.login()` via Axios
3. On success, Redux `setCredentials` action stores the user + token
4. Token is persisted in `localStorage`
5. Axios interceptor automatically attaches token to all subsequent requests
6. `PrivateRoute` guards protected routes — redirects to `/login` if unauthenticated

---

## Environment Files

| File | Usage |
|---|---|
| `config/.env.development` | Local development |
| `config/.env.production` | Production builds |
| `config/.env.staging` | Staging environment |

Copy the relevant file to `.env` at the root before running or building.

---

## Testing

Unit and integration tests use **Vitest** + **Testing Library**:

```bash
# Run all tests
npm run test

# Run with UI dashboard
npm run test:ui

# Generate coverage report (output: ./coverage)
npm run test:coverage
```

E2E tests use **Playwright**:

```bash
# Run e2e tests
npm run test:e2e
```

---

## Production Build

```bash
npm run build
```

Output is generated in the `dist/` folder. The build is split into optimised chunks:
- `vendor` — React, ReactDOM
- `router` — React Router
- `state` — Redux Toolkit
- `query` — TanStack Query

---

## Contributing

1. Branch off `main`: `git checkout -b feature/your-feature`
2. Make changes, write tests
3. Run `npm run lint && npm run type-check && npm run test`
4. Open a pull request

---

## License

MIT
