export default function NextStructurePage() {
  return (
    <section>
      <h2>Next.js App Router Structure & Conventions</h2>
      <p>This page documents the recommended folder layout and key conventions for Next.js 16 with the App Router.</p>

      <h3>Folder layout</h3>
      <pre><code>{`src/
  app/
    layout.tsx        // Root layout (Server Component)
    page.tsx          // Home page (Server Component)
    (marketing)/      // Route group
    (dashboard)/      // Route group
    api/              // Route handlers (app/api/*/route.ts)
  components/
    ui/               // Reusable UI components
    layout/           // Layout parts
    forms/            // Form components
  lib/                // DB, auth, utils, constants
  hooks/              // Client hooks
  styles/             // Global styles
  types/              // TypeScript types
  proxy.ts            // Next.js 16 Proxy API (replaces middleware.ts)
`}</code></pre>

      <h3>Conventions</h3>
      <ul>
        <li>Default to Server Components; use <code>'use client'</code> only when needed.</li>
        <li>Use route groups like <code>(marketing)</code> to organize features.</li>
        <li>Mutations go in Server Actions with cache invalidation via <code>updateTag</code>/<code>revalidateTag</code>/<code>revalidatePath</code>.</li>
        <li>Use Cache Components (<code>"use cache"</code>) for explicit caching and PPR.</li>
        <li>Use Route Handlers for APIs and <code>NextResponse</code> for responses.</li>
      </ul>
      <p><strong>Why:</strong> This structure keeps routes clean, promotes reuse, and leverages Next.js 16 caching and streaming capabilities.</p>
    </section>
  );
}


