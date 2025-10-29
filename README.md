## JS Dive — Next.js 16 + React 19 Educational App

An educational Next.js 16 (App Router) app showcasing the latest Next.js 16 and React 19 features while teaching core JavaScript concepts with real, interactive examples using public APIs.

### What you’ll learn
- **Next.js 16 features**: Cache Components, Server Actions, `updateTag`, Proxy API (`proxy.ts`), async `params`/`searchParams`, Suspense streaming, Turbopack, layout deduped prefetching.
- **React 19 features**: Actions, View Transitions, useOptimistic, improved Suspense semantics, form actions.
- **JavaScript essentials**: Arrays and array functions, Objects and object functions, JS syntax, Promises, Next.js params and routes, folder structure and conventions.

---

## Tech Stack
- **Next.js 16** (App Router, TypeScript, Turbopack)
- **React 19**
- **Tailwind CSS 4**
- Public APIs (examples: `jsonplaceholder.typicode.com`, `api.github.com`, `api.open-meteo.com`, `pokeapi.co`)

---

## Next.js 16 — Key Features
- **Cache Components** with explicit directives:
  - `"use cache"` for shared cached results
  - `"use cache: private"` for per-user caching
  - Compiler generates cache keys automatically
- **Server Actions** as first-class mutations:
  - Use `'use server'`
  - Always invalidate caches using `revalidatePath`, `revalidateTag`, or `updateTag`
- **`updateTag()` for read-your-writes**: instant UI freshness after mutations
- **Async Dynamic APIs**: `await params`, `await searchParams`, `await cookies()`, `await headers()`
- **Proxy API replaces middleware**: `proxy.ts` in project root (`/`) for request interception
- **Streaming with Suspense**: granular `loading.tsx` and Suspense boundaries
- **Route Handlers** in `app/api/*/route.ts` with `NextResponse`
- **Turbopack (stable)** + file system cache for faster dev/build
- **Prefetch improvements**: layout deduplication, incremental prefetching, smart cancellation

---

## React 19 — Highlights
- **Actions** for forms and mutations (pairs perfectly with Server Actions)
- **View Transitions** with native attribute on links/elements
- **useOptimistic** for instant optimistic UI updates
- **Improved Suspense semantics** and streaming support
- **Stable Compiler support** (optional; can be enabled in config)

---

## Project Structure (App Router)

```
src/
  app/
    layout.tsx
    page.tsx
    (marketing)/
    (dashboard)/
    api/
  components/
    ui/
    layout/
    forms/
  lib/
    utils.ts
    auth.ts
    db.ts
  hooks/
  styles/
  types/
  proxy.ts
```

Notes:
- Default to **Server Components**. Use `'use client'` only for interactivity.
- Use **route groups** `(group)` to organize features.
- Prefer **Route Handlers** in `app/api/*/route.ts`.
- Use **cache tags** and `updateTag`/`revalidateTag` after mutations.

---

## Educational Modules and Routes

Each module demonstrates a JS concept and a Next.js/React feature.

### 0) Next.js App Structure & Conventions
- Route: `/learn/next-structure`
- Covers: App Router layout, route groups, components vs lib vs hooks, Proxy API
- Includes: Code block of recommended `src/` structure and key conventions

### 1) JavaScript Arrays & Array Functions
- Route: `/learn/arrays`
- Demonstrates: `map`, `filter`, `reduce`, `find`, `some`, `every`, `flatMap`, immutability
- Public API: Fetch posts and transform client-side and server-side

```tsx
// Server Component (cached example)
export default async function ArraysPage() {
  'use cache'
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', { next: { revalidate: 3600, tags: ['posts'] } })
  const posts: Array<{ id: number; userId: number; title: string; body: string }> = await res.json()
  const titles = posts.map(p => p.title)
  return <ul>{titles.slice(0, 10).map(t => <li key={t}>{t}</li>)}</ul>
}
```

Explanation:
- We cache the fetch using Cache Components and tag it as `posts` so mutations can refresh it.
- Array methods shown on real API data: `map` to collect titles, `filter` to subset, `reduce` to aggregate.

### 2) JavaScript Objects & Object Functions
- Route: `/learn/objects`
- Demonstrates: object literal, `Object.keys/values/entries`, spread, destructuring, cloning, merging
- Public API: Enrich GitHub user data with computed fields

```tsx
// Simple object operations
const user = { id: 1, name: 'Ada', role: 'admin' }
const withFlag = { ...user, isPrivileged: user.role === 'admin' }
const entries = Object.entries(withFlag)
```

Explanation:
- Spread (`...`) clones/extends objects immutably.
- `Object.entries` converts objects to `[key, value]` pairs for iteration.

### 3) JavaScript Syntax & Promises
- Route: `/learn/syntax-promises`
- Demonstrates: let/const, template literals, optional chaining, nullish coalescing, `Promise.all`, `Promise.race`
- Public API: Combine Open-Meteo + PokeAPI requests

```tsx
// Promise utilities example
const [weather, pokemon] = await Promise.all([
  fetch('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m').then(r => r.json()),
  fetch('https://pokeapi.co/api/v2/pokemon/ditto').then(r => r.json())
])
```

Explanation:
- `Promise.all` runs requests concurrently; results are destructured once both resolve.
- Optional chaining and `??` handle missing fields safely.

### 4) Next.js Params, Dynamic Routes, and searchParams (Next.js 16 style)
- Route: `/learn/users/[id]`
- Demonstrates: `await params`, Suspense streaming, error handling, `dynamic = 'auto'`

```tsx
// app/learn/users/[id]/page.tsx (Next.js 16)
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { cache: 'no-store' })
  const user = await res.json()
  return <pre>{JSON.stringify(user, null, 2)}</pre>
}
```

Explanation:
- In Next.js 16, `params` is async. Await it to access route params.
- We set `cache: 'no-store'` to force dynamic data for each user request.

### 5) Server Actions + Cache Invalidation
- Route: `/learn/actions`
- Demonstrates: `'use server'`, form Actions, `updateTag('posts')` for instant refresh

```tsx
'use server'
import { updateTag } from 'next/cache'

export async function createPost(formData: FormData) {
  const title = String(formData.get('title') || '')
  await fetch('https://jsonplaceholder.typicode.com/posts', { method: 'POST', body: JSON.stringify({ title }) })
  updateTag('posts') // immediate freshness
}
```

Explanation:
- Server Actions run on the server; after mutation we call `updateTag('posts')` for read-your-writes.
- The UI can pair this with React 19 `useOptimistic` to show instant updates.

### 6) Cache Components and Private Cache
- Route: `/learn/cache`
- Demonstrates: `"use cache"`, `"use cache: private"`, tags and revalidation

```tsx
// Shared cache
async function SharedStats() {
  'use cache'
  const res = await fetch('https://api.github.com/repos/vercel/next.js', { next: { tags: ['repo-stats'], revalidate: 600 } })
  const repo = await res.json()
  return <p>Stars: {repo.stargazers_count}</p>
}
```

Explanation:
- Using `"use cache"` caches the result; tags control invalidation and `revalidate` controls TTL.

### 7) Proxy API (Next.js 16)
- File: `src/proxy.ts`
- Demonstrates: replacing `middleware.ts`, request rewriting/redirects for learning flows

```ts
// src/proxy.ts
import { NextRequest, NextResponse } from 'next/server'

export default function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next()
}
```

### 8) Images API + next/image
- Route: `/learn/images`
- Demonstrates: Fetching images from a public API (`picsum.photos`), rendering with `next/image`, caching with tags

```tsx
'use cache'
const res = await fetch('https://picsum.photos/v2/list?page=1&limit=8', { next: { revalidate: 1800, tags: ['images'] } })
const photos = await res.json()
```

### 9) React 19 View Transitions and useOptimistic
- Route: `/learn/transitions`
- Demonstrates: browser View Transitions API with React `useTransition`, optimistic UI with Actions

```tsx
// Example approach inside a Client Component
const [isPending, startTransition] = useTransition()
const onClick = (href: string) => startTransition(() => {
  if ('startViewTransition' in document) (document as any).startViewTransition(() => { window.location.href = href })
  else window.location.href = href
})
```

### 10) React 19 Suspense
- Route: `/learn/suspense`
- Demonstrates: Multiple Suspense boundaries with streaming and cache integration

```tsx
<Suspense fallback={<p>Loading weather…</p>}> <SlowWeather /> </Suspense>
<Suspense fallback={<p>Loading repo…</p>}> <SlowRepo /> </Suspense>
```

---

## Public APIs Used
- **JSONPlaceholder**: `https://jsonplaceholder.typicode.com` (posts, users)
- **GitHub API**: `https://api.github.com` (repo stats)
- **Open‑Meteo**: `https://api.open-meteo.com` (weather)
- **PokeAPI**: `https://pokeapi.co` (Pokémon data)

Tips:
- Add proper `next: { tags, revalidate }` where applicable
- Use `cache: 'no-store'` for dynamic examples
- Prefer Server Components for fetching; keep Client Components minimal

---

## Getting Started

```bash
npm install
npm run dev
# or: yarn dev / pnpm dev / bun dev
```

Open `http://localhost:3000`.

---

## Scripts
- `dev`: start Next.js dev server (Turbopack)
- `build`: production build
- `start`: start production server
- `lint`: run ESLint

---

## Conventions and Best Practices
- Default to Server Components; use `'use client'` sparingly
- Use Suspense and `loading.tsx` for async UI
- Validate data in Server Actions; handle errors
- Invalidate caches after mutations (`updateTag`, `revalidateTag`, `revalidatePath`)
- Use route groups `(group)` and proper `app/` structure
- Prefer `NextResponse` in route handlers

---

## Roadmap
- Add quizzes per module (arrays, objects, promises)
- Add code sandbox panes for live editing
- Add advanced caching demos (`"use cache: private"` per user)
- Integrate analytics for learning progress

---

## License
MIT
