import { Suspense } from 'react';

async function HeadersCookiesContent() {
  const headersList = await (await import('next/headers')).headers();
  const cookiesStore = await (await import('next/headers')).cookies();
  const ua = headersList.get('user-agent') || 'unknown';
  const demoCookie = cookiesStore.get('demo')?.value ?? 'not set';
  return (
    <div>
      <h3>Output</h3>
      <p>User-Agent: {ua}</p>
      <p>demo cookie: {demoCookie}</p>
    </div>
  );
}

export default async function HeadersCookiesPage() {
  return (
    <section>
      <h2>Await headers() and cookies() (Next.js 16)</h2>
      <p>Dynamic APIs in Next.js 16 are async. You must <code>await headers()</code> and <code>await cookies()</code> in Server Components and Route Handlers.</p>

      <h3>Code</h3>
      <pre><code className="language-tsx">{`export default async function Page() {
  const headersList = await headers()
  const cookiesStore = await cookies()
  const ua = headersList.get('user-agent')
  const demo = cookiesStore.get('demo')?.value ?? 'not set'
  return <p>User-Agent: {ua}, demo cookie: {demo}</p>
}`}</code></pre>

      <Suspense fallback={<p>Loading headers & cookies…</p>}>
        <HeadersCookiesContent />
      </Suspense>

      <p><strong>Tip:</strong> set a cookie in the browser devtools or add it via a route handler to observe changes.</p>
    </section>
  );
}


