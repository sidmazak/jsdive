export default function Next16Overview() {
  return (
    <section>
      <h2>Next.js 16 Overview</h2>
      <p>Key changes and best practices introduced in Next.js 16 used throughout this app.</p>

      <h3>Highlights</h3>
      <ul>
        <li>Cache Components with <code>"use cache"</code> and <code>"use cache: private"</code></li>
        <li>Server Actions with <code>updateTag</code>, <code>revalidateTag</code>, and <code>revalidatePath</code></li>
        <li>Async <code>params</code>, <code>searchParams</code>, <code>cookies()</code>, <code>headers()</code></li>
        <li>Proxy API (<code>proxy.ts</code>) replacing <code>middleware.ts</code></li>
        <li>Streaming with Suspense; Turbopack + file system cache</li>
      </ul>

      <h3>Examples in this App</h3>
      <ul>
        <li>Cache: <a href="/learn/cache">/learn/cache</a></li>
        <li>Actions + SQLite: <a href="/learn/actions">/learn/actions</a></li>
        <li>Async params: <a href="/learn/users/1">/learn/users/[id]</a></li>
        <li>Proxy: <code>proxy.ts</code> at project root</li>
        <li>Images: <a href="/learn/images">/learn/images</a></li>
        <li>Headers & Cookies: <a href="/learn/headers-cookies">/learn/headers-cookies</a></li>
      </ul>

      <h3>Prefetching</h3>
      <p>Next.js 16 improves prefetching with layout deduplication and smart cancellation. Use <code>prefetch</code> on <code>Link</code> to enable it (default true):</p>
      <pre><code className="language-tsx">{`import Link from 'next/link'
<Link href="/learn/arrays" prefetch>Arrays</Link>
`}</code></pre>
    </section>
  );
}


