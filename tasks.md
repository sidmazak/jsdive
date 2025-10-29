# JS Dive — Build Plan and Task Tracker

This document tracks implementation tasks to build the educational app showcasing Next.js 16 and React 19 features while teaching core JavaScript concepts with real API examples.

Status legend: [ ] pending, [~] in progress, [x] done

## 0) Foundations
- [x] Create this plan and checklists (tasks.md)
- [x] Verify Tailwind, TypeScript, ESLint, Turbopack configured
- [x] Add top-level navigation between modules (in `src/app/layout.tsx`)
- [ ] Add minimal design system components in `src/components/ui`

## 1) Project Structure & Conventions (App Router)
Goal: Teach folder structure and conventions.
- [x] Ensure `src/app` structure is used with route groups `(marketing)`, `(dashboard)`
- [x] Add `src/proxy.ts` (Next.js 16 Proxy API replacing middleware)
- [x] Add `app/api/*/route.ts` examples with `NextResponse`
- [x] Document structure in README and in-page tips

Deliverables:
- [x] `src/proxy.ts` with simple admin redirect
- [x] `app/api/echo/route.ts` that echoes request data

## 2) Next.js 16 Features
- Cache Components
  - [x] Demo `"use cache"` shared caching
  - [x] Demo `"use cache: private"` per-user caching
  - [x] Use tags and `next: { tags, revalidate }`
- Server Actions
  - [x] Simple form action with `'use server'`
  - [x] Use `updateTag('posts')` for read-your-writes
- Async dynamic APIs
  - [x] Use `await params` and `await searchParams`
  - [x] Use `await cookies()` and `await headers()` in a route
- Proxy API
  - [x] `src/proxy.ts` redirect `/admin` → `/login`
- Streaming & Suspense
  - [x] Add `loading.tsx` for slow routes
  - [x] Use `<Suspense>` boundaries in a page
- Prefetch optimizations
  - [x] Enable prefetch on `Link` components and show effect

Routes involved:
- [x] `/learn/actions`
- [x] `/learn/cache`
- [x] `/learn/users/[id]`

## 3) React 19 Features
- [x] View Transitions with Link + browser View Transitions
- [x] `useOptimistic` with a form action for optimistic UI
- [x] Improved Suspense semantics in streaming pages

Routes involved:
- [x] `/learn/transitions`
- [x] `/learn/actions` (optimistic updates)

## 4) JavaScript Modules (with Public APIs)

### 4.1 Arrays & Array Functions — `/learn/arrays`
Topics: `map`, `filter`, `reduce`, `find`, `some`, `every`, `flatMap`, immutability.
- [x] Server Component fetch from JSONPlaceholder posts
- [x] Transformations with array utilities
- [x] Show side-by-side original vs transformed
- [ ] Add small exercises (optional)

### 4.2 Objects & Object Functions — `/learn/objects`
Topics: object literal, spread, destructuring, `Object.keys/values/entries`, merging.
- [x] Fetch GitHub repo data and enrich with computed fields
- [x] Demonstrate cloning, merging, and safe access (optional chaining)

### 4.3 Syntax & Promises — `/learn/syntax-promises`
Topics: let/const, template literals, optional chaining, nullish coalescing, `Promise.all`, `Promise.race`.
- [x] Combine Open‑Meteo + PokeAPI requests with `Promise.all`
- [x] Show basic syntax examples inline with results

### 4.4 Dynamic Params & searchParams — `/learn/users/[id]`
Topics: Next.js 16 async params/searchParams.
- [x] `export default async function Page({ params }: { params: Promise<{ id: string }> })`
- [x] `await params`, fetch JSONPlaceholder user
- [x] Add `loading.tsx` and handle errors

## 5) Server Actions & Cache Invalidation — `/learn/actions`
- [x] Form with `'use server'` action
- [x] Persist to SQLite (local)
- [x] Call `updateTag('posts')` to refresh cached lists instantly
- [x] Show optimistic UI (React 19 `useOptimistic`)

## 6) Cache Components — `/learn/cache`
- [x] Shared cache demo with GitHub repo stats (`"use cache"`)
- [x] Private cache demo (`"use cache: private"`) showing per-user variation
- [x] Tagging + `revalidate` timing demonstration

## 7) React 19 View Transitions — `/learn/transitions`
- [x] Add links and navigate to visualize transitions

## 8) API Routes — `app/api/*/route.ts`
- [x] `GET /api/echo` returns query and headers using `NextResponse`
- [x] (Optional) `POST /api/echo` echoes JSON body

## 9) UI/UX and DX
- [x] Global nav with links to all modules (prefetch enabled)
- [x] `loading.tsx`, `error.tsx`, `not-found.tsx` where appropriate
- [x] Minimal styling for readability
- [x] ESLint clean

---

## Mapping: Topics → Routes/Features
- Next.js 16
  - Cache Components → `/learn/cache`
  - Server Actions + `updateTag` → `/learn/actions`
  - Async `params`/`searchParams` → `/learn/users/[id]`
  - Proxy API (`src/proxy.ts`) → redirects
  - Streaming/Suspense → `loading.tsx` + Suspense in modules
- React 19
  - View Transitions → `/learn/transitions`
  - `useOptimistic` → `/learn/actions`
- Public APIs
  - JSONPlaceholder, GitHub, Open‑Meteo, PokeAPI used across modules
- JS Concepts
  - Arrays → `/learn/arrays`
  - Objects → `/learn/objects`
  - Syntax & Promises → `/learn/syntax-promises`

---

## Acceptance Criteria
- Each module loads data from at least one public API (Server Component preferred)
- Each topic includes a minimal, clear code example visible in UI
- Next.js 16 features are demonstrated with working code paths:
  - `await params` and `await searchParams`
  - Server Action that mutates and calls `updateTag`
  - Cache Components with tags and revalidate
  - Proxy redirect works
  - Route handler responds with `NextResponse`
- React 19 features are visible:
  - View transitions on navigation
  - Optimistic UI on mutation
- Navigation exists to reach every module easily
- Lint passes and app runs without runtime errors

---

## Links/References
- Next.js 16 docs and release notes
- React 19 docs
- Public APIs: JSONPlaceholder, GitHub API, Open‑Meteo, PokeAPI


