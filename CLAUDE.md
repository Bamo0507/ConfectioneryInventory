# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

---

## Project Overview

**Sweet Lab** — A Next.js web application for managing a bakery/pastry business with admin and client portals.

**Tech Stack:**
- Next.js latest
- React latest
- TypeScript latest — Strict mode
- Tailwind CSS latest — CSS variables, semantic tokens
- shadcn/ui — New York style
- @tabler/icons-react latest — Icon library (NEVER use lucide-react)
- TanStack React Query latest — All data fetching
- React Hook Form 7 + Zod 4 — Forms with validation
- Sonner 2 — Toast notifications
- date-fns 4 — Date utilities
- next-themes — Theme management
- pnpm — Package manager

---

## Development Commands

```bash
pnpm dev          # Start dev server with Turbopack
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # ESLint
pnpm typecheck    # TypeScript (tsc --noEmit)
pnpm validate     # lint + typecheck (runs before every commit)
```

---

## Environment Variables

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001   # Required — throws at startup if missing
```

---

## Architecture: Scream Architecture

**Rule:** `src/app/` contains ONLY Next.js pages. All UI components, hooks, types, and business logic live in `src/features/`.

```
src/
├── app/                          # Next.js routes — pages only
│   ├── layout.tsx                # Root layout (server): fonts, providers, toaster
│   ├── page.tsx                  # Login page (server): exports metadata, renders LoginForm
│   └── (authenticated)/          # Route group for authenticated pages
│       ├── layout.tsx            # Auth layout (CLIENT): SidebarProvider + AppSidebar
│       ├── admin/
│       │   ├── dashboard/page.tsx
│       │   ├── pedidos/
│       │   │   ├── page.tsx      # List page
│       │   │   └── [id]/page.tsx # Detail page
│       │   ├── productos/...
│       │   ├── restaurantes/...
│       │   └── resenias/...
│       └── client/
│           ├── pedidos/...
│           └── resenias/...
│
├── features/                     # ALL business logic
│   ├── auth/                     # Authentication feature
│   ├── admin/                    # Admin portal features
│   │   ├── pedidos/
│   │   ├── productos/
│   │   ├── restaurantes/
│   │   ├── resenias/
│   │   ├── dashboard/
│   │   └── shared/               # Shared only within admin features
│   ├── client/                   # Client portal features
│   │   ├── pedidos/
│   │   └── resenias/
│   └── shared/                   # Shared across ALL features
│
├── components/
│   ├── ui/                       # shadcn/ui components + app-sidebar
│   └── shared/                   # Custom shared components (InputField, DateField, etc.)
│
├── hooks/                        # Global hooks (useLogout, useIsMobile)
│
└── lib/
    ├── api/apiClient.ts          # Central fetch wrapper
    ├── types/Option.ts           # Generic Option<T> type
    └── utils.ts                  # cn() utility
```

---

## Feature Structure Pattern

Every feature follows this exact structure:

```
src/features/[domain]/
├── [sub-feature]/
│   ├── components/
│   │   ├── [Feature]Page.tsx         # Page-level component ("use client")
│   │   ├── [Feature]Header.tsx       # Filters, search, action buttons
│   │   ├── [Feature]Table.tsx        # Table or grid rendering
│   │   └── [Feature]DetailPage.tsx   # Detail view
│   ├── hooks/
│   │   ├── use[Feature]List.ts       # List state + TanStack Query
│   │   └── use[Feature]Detail.ts     # Detail state + TanStack Query
│   └── types/
│       └── index.ts
├── shared/                           # Shared within this domain only
│   ├── components/
│   └── types/
│       └── [domain].type.ts
└── [domain]-api.ts                   # ALL API methods for this domain
```

**Example — Admin Pedidos:**
```
src/features/admin/pedidos/
├── list/
│   ├── components/
│   │   ├── AdminPedidosListPage.tsx
│   │   ├── AdminPedidosListHeader.tsx
│   │   ├── AdminPedidosListTable.tsx
│   │   └── PedidoStatusBadge.tsx
│   └── hooks/
│       └── useAdminPedidosList.ts
├── [id]/
│   ├── components/
│   │   ├── AdminPedidoDetailPage.tsx
│   │   └── PedidoInfoCard.tsx
│   └── hooks/
│       └── useAdminPedidoDetail.ts
├── shared/
│   └── types/
│       └── pedido.type.ts
└── admin-pedidos-api.ts
```

---

## Server vs Client Component Rules

### Server Components (default)
Every file is a server component unless it has `"use client"` at the top.

**Always server components:**
- All `src/app/*/page.tsx` files — they export `metadata` and render one feature component
- `src/app/layout.tsx` — root layout, imports Providers server-side

**Page pattern (server component):**
```tsx
// src/app/(authenticated)/admin/pedidos/page.tsx
import type { Metadata } from "next";
import { AdminPedidosListPage } from "@/features/admin/pedidos/list/components/AdminPedidosListPage";

export const metadata: Metadata = {
  title: "Pedidos — Sweet Lab",
};

export default function Page() {
  return <AdminPedidosListPage />;
}
```

This is the ONLY content a page file should have: metadata export + render one feature component.

### Client Components ("use client")
Required when using: hooks, state, event handlers, browser APIs, TanStack Query.

**Always client components:**
- `src/app/(authenticated)/layout.tsx` — uses SidebarProvider context
- All feature `components/*.tsx` — they call hooks and handle interactions
- All feature `hooks/*.ts` — they use React hooks + TanStack Query
- `src/components/shared/` form field components — they use React Hook Form context
- `src/components/ui/app-sidebar.tsx` — reads localStorage

**IMPORTANT:** The authenticated layout MUST be "use client" because `SidebarProvider` requires client-side context. This means metadata cannot be in that layout — it lives in individual page files instead.

---

## Page Component Pattern

Page components (e.g. `AdminPedidosListPage`) follow this exact structure:

```tsx
"use client"

import { useFeatureList } from "../hooks/useFeatureList"
import { FeatureHeader } from "./FeatureHeader"
import { FeatureTable } from "./FeatureTable"

export function FeatureListPage() {
  const listState = useFeatureList()

  return (
    <div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
      <FeatureHeader
        // Pass only the slice of state each component needs
        dateRange={listState.dateRange}
        onDateRangeChange={listState.setDateRange}
        hasFilters={listState.hasFilters}
        onClearFilters={listState.clearFilters}
      />
      <FeatureTable listState={listState} />
    </div>
  )
}
```

**Rules:**
- Page component calls the hook and distributes state downward as props
- Header and Table components receive only what they need
- Spacing: `space-y-6 px-2 py-2 md:px-4 xl:px-8` is the standard page padding
- No business logic in the page component — only composition

---

## Hooks Pattern

### List Hook (most common pattern):

```tsx
"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query"
import type { DateRange } from "react-day-picker"
import { getOrders, updateOrderStatus } from "../../admin-pedidos-api"
import type { PedidoEstado } from "../../shared/types/pedido.type"

export function useAdminPedidosList() {
  const queryClient = useQueryClient()

  // Filters
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  // Derive API params from state
  const fechaInicio = dateRange?.from?.toISOString()
  const fechaFin = ...

  // Data fetching
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["admin", "pedidos", "list", { fechaInicio, fechaFin, currentPage, pageSize }],
    queryFn: () => getOrders({ page: currentPage, pageSize, fechaInicio, fechaFin }),
    staleTime: 2 * 60 * 1000,
    placeholderData: keepPreviousData,   // Smooth pagination transitions
  })

  // Extract data
  const pedidos = data?.data ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  // Mutations
  const { mutate: changeStatus, isPending: isUpdatingStatus } = useMutation({
    mutationFn: ({ id, estado }: { id: string; estado: PedidoEstado }) =>
      updateOrderStatus(id, estado),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["admin", "pedidos", "list"] })
    },
  })

  // Handlers (reset page when filters change)
  const handleDateRangeChange = (range: DateRange | undefined) => {
    setDateRange(range)
    setCurrentPage(1)
  }

  const clearFilters = () => {
    setDateRange(undefined)
    setCurrentPage(1)
  }

  return {
    pedidos,
    isLoading: isLoading || isFetching,
    error, refetch,
    dateRange,
    setDateRange: handleDateRangeChange,
    hasFilters: Boolean(dateRange?.from || dateRange?.to),
    clearFilters,
    currentPage, pageSize, total, totalPages,
    onPageChange: handlePageChange,
    onPageSizeChange: handlePageSizeChange,
    changeStatus, isUpdatingStatus,
  }
}
```

### Detail Hook:

```typescript
export function useAdminPedidoDetail(id: string) {
  return useQuery({
    queryKey: ["admin", "pedidos", "detail", id],
    queryFn: () => getOrderById(id),
    staleTime: 5 * 60 * 1000,
  })
}
```

### Query Key Strategy:
- Namespace with arrays: `["admin", "pedidos", "list"]`
- Include filter/pagination state: `[..., { currentPage, pageSize, fechaInicio }]`
- Invalidate the prefix only: `{ queryKey: ["admin", "pedidos", "list"] }` — matches all subkeys

---

## API Layer

### Central Client: `src/lib/api/apiClient.ts`

```typescript
export const apiClient = {
  get<T>(endpoint, options?, onUnauthorized?): Promise<T>
  post<T>(endpoint, body?, options?, onUnauthorized?): Promise<T>
  put<T>(endpoint, body?, options?, onUnauthorized?): Promise<T>
  delete<T>(endpoint, options?, onUnauthorized?): Promise<T>
}
```

**Behavior:**
- Prepends `NEXT_PUBLIC_API_URL`
- Auto-sets `Content-Type: application/json` when body is present
- Unwraps `.data` field from response (returns full response if no `.data`)
- Throws `Error` with server message on non-2xx responses
- Calls `onUnauthorized()` callback on 401

### Feature API File Pattern:

```typescript
// src/features/admin/pedidos/admin-pedidos-api.ts
import { apiClient } from "@/lib/api/apiClient"
import type { Pedido, PedidoDetalle } from "./shared/types/pedido.type"

// Use apiClient for standard endpoints
export async function getOrderById(id: string): Promise<PedidoDetalle> {
  return apiClient.get<PedidoDetalle>(`/admin/pedidos/${id}`)
}

export async function updateOrderStatus(id: string, estado: PedidoEstado): Promise<void> {
  return apiClient.put<void>(`/admin/pedidos/${id}/estado`, { estado })
}

// Use raw fetch when you need the full response shape (e.g., pagination with total)
export async function getOrders(params?: GetOrdersParams): Promise<{ data: Pedido[]; total: number }> {
  const query = new URLSearchParams(...)
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/pedidos?${query}`)
  return response.json()
}
```

**Rule:** Use `apiClient` for standard CRUD. Use raw `fetch` only when you need the full response envelope (pagination metadata, etc.) that `apiClient` would strip.

---

## Authentication

### Flow:
1. `src/app/page.tsx` (server) → renders `LoginForm`
2. `LoginForm` ("use client") → calls `useLogin()` on submit
3. `useLogin()` → TanStack `useMutation` → calls `loginUser()` → POST `/auth/login`
4. On success: stores `_id`, `nombre_usuario`, `tipo_usuario` to `localStorage`
5. Redirects: admin → `/admin/dashboard`, client → `/client/pedidos`

### localStorage Keys:
- `_id` — User ID
- `nombre_usuario` — Username
- `tipo_usuario` — `"admin"` or `"client"`

### Sidebar routing:
`AppSidebar` reads `localStorage.getItem("tipo_usuario")` to show the correct menu items:
- Admin: Dashboard, Pedidos, Productos, Restaurantes, Reseñas
- Client: Pedidos, Reseñas

### Logout:
`useLogout()` (in `src/hooks/`) redirects to `/`.

---

## Authenticated Layout

```tsx
// src/app/(authenticated)/layout.tsx
"use client"  // Required — SidebarProvider needs client context

export default function AuthenticatedLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex w-full min-h-screen">
        <AppSidebar className="peer" />
        <SidebarInset className="flex-1 md:peer-data-[variant=inset]:rounded-none ...">
          <Toolbar />
          <main className="flex-grow w-full md:w-[90%] mx-auto px-2 sm:px-4 pt-2 sm:pt-4 md:pt-8 mb-8">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
```

Because this layout is `"use client"`, individual page files must export their own `metadata`.

---

## Shadcn/UI Components

### Installed Components (in `src/components/ui/`):

| Component | Usage |
|-----------|-------|
| `button` | Primary action buttons, icon buttons |
| `card` | Content containers with header/footer |
| `input` | Text inputs |
| `label` | Form labels |
| `dialog` | Modal dialogs |
| `pagination` | Page navigation |
| `table` | Data tables |
| `badge` | Status indicators |
| `sheet` | Side panels |
| `popover` | Floating content (date pickers, selects) |
| `calendar` | Date picker (react-day-picker) |
| `dropdown-menu` | Context menus, action menus |
| `sidebar` | Navigation sidebar (provider, inset, menu) |
| `tooltip` | Hover tooltips |
| `separator` | Divider lines |
| `skeleton` | Loading placeholders |
| `sonner` | Toast notifications |

### Adding a new shadcn component:
```bash
pnpm dlx shadcn@latest add <component>
```

### Import pattern:
```tsx
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
```

**Rule:** ALWAYS use shadcn/ui for standard UI elements. Never create custom inputs, buttons, cards, dialogs, or tables from scratch.

---

## Shared Form Field Components (`src/components/shared/`)

These wrap shadcn/ui + React Hook Form into reusable controlled fields:

| Component | Purpose |
|-----------|---------|
| `InputField.tsx` | Text/number input with RHF Controller, supports money/DPI formatting |
| `DateField.tsx` | Date picker with Popover + Calendar |
| `SearchableSelect.tsx` | Popover with search + checkmark selection |
| `SingleSelectField.tsx` | Dropdown menu select |
| `MultiSelectField.tsx` | Multi-select with badge display |
| `toolbar.tsx` | Authenticated layout top toolbar with sidebar trigger |

All are `"use client"` and integrate with React Hook Form context via `useController` or `Controller`.

---

## Styling Rules

### NEVER hardcode colors:
```tsx
// ❌ Bad
<div className="bg-pink-300 text-white border-gray-200">

// ✅ Good
<div className="bg-primary text-primary-foreground border-border">
```

### Available semantic tokens (from `globals.css`):

**Base:**
- `bg-background` / `text-foreground`
- `bg-card` / `text-card-foreground`
- `bg-popover` / `text-popover-foreground`

**Interactive:**
- `bg-primary` / `text-primary-foreground` — Pink (#fbc1e3 light, gray dark)
- `bg-secondary` / `text-secondary-foreground` — Blue-gray
- `bg-accent` / `text-accent-foreground` — Yellow-tinted
- `bg-destructive` / `text-destructive-foreground` — Red

**Neutral:**
- `bg-muted` / `text-muted-foreground` — Subdued elements
- `border-border` — Standard borders
- `border-input` — Input borders
- `ring-ring` — Focus rings

**Sidebar-specific:**
- `bg-sidebar` / `text-sidebar-foreground`
- `bg-sidebar-primary` / `text-sidebar-accent`

### cn() utility:
```typescript
import { cn } from "@/lib/utils"

// Merges Tailwind classes intelligently (clsx + tailwind-merge)
<div className={cn("base-classes", condition && "conditional-class", className)} />
```

### Font:
Google Sans is the project font, imported via CDN in `globals.css`. Set via `--font-sans`.

### Responsive pattern (mobile-first):
```tsx
<div className="px-2 sm:px-4 md:px-8">
<div className="flex flex-col md:flex-row">
<main className="w-full md:w-[90%]">
```

### Page spacing standard:
```tsx
<div className="space-y-6 px-2 py-2 md:px-4 xl:px-8">
```

---

## Icons

**ALWAYS use `@tabler/icons-react`. NEVER use lucide-react.**

```tsx
import { IconCake, IconSearch, IconEye, IconChevronLeft } from "@tabler/icons-react"

// Standard usage
<IconCake className="size-6 text-primary" />
<IconSearch className="size-4 text-muted-foreground" />
```

**Commonly used icons:**
- `IconLayoutDashboard` — Dashboard nav
- `IconClipboardList` — Orders nav
- `IconPackage` — Products nav
- `IconBuildingStore` — Restaurants nav
- `IconMessageStar` — Reviews nav
- `IconEye` / `IconEyeOff` — Password toggle, view action
- `IconChevronLeft` / `IconChevronDown` — Navigation, expand
- `IconSearch` — Search inputs
- `IconX` — Close/clear
- `IconCheck` — Selection state
- `IconLogout` — Logout button
- `IconUser` — User avatar
- `IconCake` — App logo
- `IconCaretDownFilled` — Dropdown indicators

---

## Types

### Domain types live in `features/[domain]/shared/types/`:
```typescript
// Interfaces for domain models
export interface Pedido {
  _id: string
  fecha_pedido: string
  nombre_usuario: string
  nombre_restaurante: string
  total: number
  estado: PedidoEstado
}

// Extended types for detail views
export interface PedidoDetalle extends Pedido {
  productos: PedidoProducto[]
}

// Input types for mutations
export interface CreatePedidoInput {
  restaurante_id: string
  productos: { producto_id: string; cantidad: number }[]
}
```

### Cross-feature shared types live in `features/shared/types/`:
```typescript
// src/features/shared/types/pedido.type.ts
export type PedidoEstado = "En cocina" | "En camino" | "Recibido"

export const PEDIDO_ESTADOS: PedidoEstado[] = ["En cocina", "En camino", "Recibido"]

// Color mappings — use THESE, never hardcode status colors
export type EstadoColorKey = "cocina" | "camino" | "recibido"
export const ESTADO_COLOR_CLASSES: Record<EstadoColorKey, { bg: string; text: string; dot: string }> = {
  cocina: { bg: "bg-amber-100 hover:bg-amber-100", text: "text-amber-800", dot: "bg-amber-500" },
  camino: { bg: "bg-blue-100 hover:bg-blue-100", text: "text-blue-800", dot: "bg-blue-500" },
  recibido: { bg: "bg-green-100 hover:bg-green-100", text: "text-green-800", dot: "bg-green-500" },
}

export function getPedidoEstadoLabel(estado: PedidoEstado): string { ... }
export function getPedidoEstadoColorKey(estado: PedidoEstado): EstadoColorKey { ... }
```

### Generic utility type:
```typescript
// src/lib/types/Option.ts
export type Option<T = string> = {
  label: string
  value: T
}
```

---

## Localization

- Language: Spanish (Guatemala)
- Date format: `new Date(str).toLocaleDateString("es-GT")` → DD/MM/YYYY
- Currency: `number.toLocaleString("es-GT", { style: "currency", currency: "GTQ" })` → Q format
- date-fns with Spanish locale: `format(date, "dd 'de' MMMM 'de' yyyy", { locale: es })`
- HTML lang: `"es"` (set in root layout)

---

## Toast Notifications

```typescript
import { toast } from "sonner"

toast.success("Pedido actualizado")
toast.error("Error al actualizar")
```

`<Toaster />` is mounted once in `src/app/layout.tsx`.

---

## Table Loading Pattern

All data tables follow this pattern:

```tsx
// Loading state
if (isLoading) return <Skeleton rows={pageSize} />

// Error state
if (error) return (
  <div className="text-center py-8">
    <p className="text-destructive">Error al cargar datos</p>
    <Button variant="outline" onClick={() => refetch()}>Reintentar</Button>
  </div>
)

// Empty state
if (pedidos.length === 0) return (
  <p className="text-center text-muted-foreground py-8">No se encontraron registros</p>
)

// Data
return <Table>...</Table>
```

---

## Pagination

Use `PaginationControls` from `src/features/admin/shared/components/`:
- Handles page size selector + page navigation
- Shows total count
- Integrates with `onPageChange` / `onPageSizeChange` from list hooks

---

## Dialog/Modal Pattern

```tsx
const [open, setOpen] = useState(false)

<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Crear Restaurante</DialogTitle>
    </DialogHeader>
    {/* Scrollable form content */}
    <div className="space-y-4 py-4">
      ...fields...
    </div>
    <DialogFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
      <Button onClick={handleSubmit}>Guardar</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

---

## File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `AdminPedidosListPage.tsx` |
| Hooks | camelCase with `use` prefix | `useAdminPedidosList.ts` |
| Global hooks | kebab-case | `use-logout.ts`, `use-mobile.ts` |
| Type files | kebab-case with `.type.ts` | `pedido.type.ts` |
| API files | kebab-case with `-api.ts` | `admin-pedidos-api.ts` |
| Feature directories | kebab-case | `admin-pedidos`, `client-resenias` |

---

## Import Paths

Always use `@/` alias — never relative paths from deep nesting:

```typescript
import { apiClient } from "@/lib/api/apiClient"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputField } from "@/components/shared/InputField"
import type { Pedido } from "@/features/admin/pedidos/shared/types/pedido.type"
```

---

## Code Quality & Git

### Pre-commit hooks (Husky):
- `pre-commit`: runs `pnpm validate` (lint + typecheck)
- `commit-msg`: validates conventional commit format

### Conventional Commits:
```
type(scope): subject

feat(admin): add restaurant creation dialog
fix(auth): resolve redirect after login
refactor(shared): extract pagination component
style(pedidos): adjust table column widths
chore(deps): update tanstack query to v5.80
```

Types: `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `chore`

### TypeScript strict rules:
- No `any` without explicit `// eslint-disable-next-line @typescript-eslint/no-explicit-any` comment
- All component props must be typed (prefer `interface` for props)
- Use `void` operator for intentionally ignored promises: `void queryClient.invalidateQueries(...)`

---

## Adding a New Feature — Checklist

1. **Create feature structure** in `src/features/[domain]/[sub-feature]/`:
   - `components/[Feature]Page.tsx` — "use client", calls hook, renders Header + Table
   - `components/[Feature]Header.tsx` — filters, search, action buttons
   - `components/[Feature]Table.tsx` — data rendering with loading/error/empty states
   - `hooks/use[Feature]List.ts` — TanStack Query useQuery + pagination + filter state
   - `types/index.ts` — TypeScript interfaces

2. **Create API methods** in `src/features/[domain]/[domain]-api.ts`:
   - Use `apiClient.get/post/put/delete` for standard endpoints
   - Raw `fetch` only if pagination envelope is needed

3. **Create app route** in `src/app/(authenticated)/[route]/page.tsx`:
   - Server component
   - Export `metadata` with `title: "Page Name — Sweet Lab"`
   - Render exactly one feature component

4. **Add navigation** in `src/components/ui/app-sidebar.tsx`:
   - Use appropriate `@tabler/icons-react` icon
   - Add to correct user type section (admin/client)

5. **Run `pnpm validate`** before committing.

---

## Providers (`src/components/providers.tsx`)

```tsx
// Wraps the app with:
// - QueryClientProvider (TanStack Query)
// - ThemeProvider (next-themes)
```

Mounted once in `src/app/layout.tsx`. The `QueryClient` is initialized here.

---

## Dashboard

`src/features/admin/dashboard/components/DashboardPage.tsx` embeds MongoDB Charts via `<iframe>` with auto-refresh enabled and full viewport height.
