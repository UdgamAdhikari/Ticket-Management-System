# FieldDesk

A frontend dashboard for managing support tickets across multiple organizations.
Users have different roles and access levels: some work across every
organization, others are limited to a single organization, and some only to the
tickets assigned to them.

There is **no backend**. All data lives in the frontend as seed data served
through a mock service layer with simulated loading delays.

---

## Tech stack

| Concern | Choice |
| --- | --- |
| Build tool | Vite |
| UI | React + TypeScript |
| Styling | Tailwind CSS |
| Data fetching / loading states | TanStack Query |
| Global state (session + permissions) | Zustand (persisted to `localStorage`) |
| Routing | React Router |
| Charts | Recharts |
| Icons | lucide-react |

---

## Install and run

```bash
cd task
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

Other scripts:

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
```

---

## How to test different users and organizations

Everything is driven from the **top bar**:

- **Switch user** – pick any of the ten seeded users to instantly become that
  role. The app re-scopes all data and controls to that user.
- **Viewing organization** – shown only for platform users (Super Admin,
  Auditor). Choose "All organizations" or a single one to narrow the scope.

### Seeded users

| User | Role | Organization |
| --- | --- | --- |
| Sabina Shrestha | Super Admin | all |
| Anil Adhikari | Auditor | all |
| Nabin Karki | Organization Admin | Sagarmatha Logistics |
| Nisha Gurung | Team Lead | Sagarmatha Logistics |
| Niraj Tamang | Agent | Sagarmatha Logistics |
| Aarati Thapa | Organization Admin | Himalayan Cloud |
| Ashish Rai | Team Lead | Himalayan Cloud |
| Anish Magar | Agent | Himalayan Cloud |
| Gita Poudel | Organization Admin | Annapurna Retail |
| Gopal Bhandari | Agent | Annapurna Retail |

Things worth trying:

- Sign in as **Nabin Karki** (Sagarmatha) — you never see Himalayan or Annapurna
  data.
- Sign in as **Niraj Tamang** — you only see tickets assigned to you.
- Sign in as **Anil Adhikari** (Auditor) — you can read everything but every
  create/edit/delete control is gone.
- Open a ticket URL from one org while signed in as another org's user — access
  is blocked with a restricted-access screen.

---

## How permissions are stored and updated

Permissions are **editable application data**, not hard-coded role checks.

- The full model is a matrix of `role → permission → boolean`, seeded in
  [`src/mock/seed.ts`](src/mock/seed.ts) and held in a Zustand store,
  [`src/store/permissionStore.ts`](src/store/permissionStore.ts). It is the
  single source of truth and is persisted to `localStorage`.
- Every component asks the same hook,
  [`usePermissions()`](src/hooks/usePermissions.ts), via `can("ticket.edit")`.
- The Super Admin edits the matrix on the **Permissions** page. Because the
  whole app reads from that one store, a toggle updates navigation, routes,
  buttons and form fields **immediately, with no reload**.

Try it: sign in as Super Admin, open **Permissions**, turn off "Delete tickets"
for Team Lead, then switch to Neil Lead — the delete button is gone.

### Two layers of access control

The app separates **what you can do** from **what data you can see**:

1. **Permissions** (the editable matrix) decide which _actions_ a role has.
2. **Scope** (in [`src/lib/access.ts`](src/lib/access.ts)) decides which
   _organizations/tickets_ a role can reach:
   - `PLATFORM` — Super Admin, Auditor → every organization
   - `ORGANIZATION` — Org Admin, Team Lead → their own organization only
   - `ASSIGNED` — Agent → only tickets assigned to them

Both layers live in exactly one place each, so access rules are never
duplicated across the codebase.

---

## Important technical decisions

- **Mock service layer** ([`src/services`](src/services)) mimics an API: async
  functions that read/write an in-memory database
  ([`src/mock/db.ts`](src/mock/db.ts)) with a `delay()` so loading states are
  real. Swapping these for `fetch` calls later would not touch the UI.
- **Services do no access control.** They only move data. All scoping and
  permission logic sits in `lib/access.ts` and the hooks, keeping the rules in
  one layer.
- **Guarding is declarative.** `<RouteGuard>` protects pages and
  `<PermissionGate>` protects individual controls, both reading the same hook.
- **Scope is filtered at the hook level** (`useTickets`, `useStaff`,
  `useOrganizations`), so a page can never accidentally render data from another
  organization.

### Project structure

```
src/
  types/         shared TypeScript types
  mock/          seed data + in-memory database
  services/      mock API (async + simulated delay)
  store/         Zustand stores: session + permission matrix
  lib/           access rules, constants, nav config, formatting
  hooks/         scoped data hooks + usePermissions
  components/
    ui/          buttons, cards, modal, states
    auth/        RouteGuard, PermissionGate
    layout/      sidebar, top bar (session switcher), shell
    tickets/     ticket form + badges
  pages/         one file per screen
```

---

## Known limitations

- Data resets to the seed on hard refresh (only the session and permission
  matrix persist to `localStorage`). This keeps the demo predictable.
- The session switcher lists the seeded users; staff created at runtime are not
  added to the login switcher.
- No real authentication — sessions are simulated, which is intentional per the
  assignment.
- Basic validation only (required fields); no email format checks or optimistic
  UI rollback.
- Not optimized for small mobile screens; layout targets tablet and desktop.
