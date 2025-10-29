import { Suspense } from 'react';

async function SharedStats() {
  'use cache';
  const res = await fetch('https://api.github.com/repos/vercel/next.js', {
    next: { tags: ['repo-stats'], revalidate: 600 },
    headers: { 'Accept': 'application/vnd.github+json' },
  });
  const repo = await res.json();
  return <p>Stars (shared cache): {repo.stargazers_count}</p>;
}

async function PrivateGreeting() {
  'use cache: private';
  const now = new Date().toISOString();
  return <p>Private cache example (per user/session): {now}</p>;
}

export default async function CachePage() {
  return (
    <section>
      <h2>Cache Components</h2>
      <p>Documentation of Cache Components: shared caches with tags and revalidate.</p>
      <h3>Code</h3>
      <pre><code className="language-tsx">{`async function SharedStats() {
  'use cache'
  const res = await fetch('https://api.github.com/repos/vercel/next.js', { next: { tags: ['repo-stats'], revalidate: 600 } })
  const repo = await res.json()
  return <p>Stars (shared cache): {repo.stargazers_count}</p>
}`}</code></pre>
      <Suspense fallback={<p>Loading shared cache…</p>}>
        <SharedStats />
      </Suspense>
      <h3>Private cache</h3>
      <pre><code className="language-tsx">{`async function PrivateGreeting() {
  'use cache: private'
  const now = new Date().toISOString()
  return <p>Private cache example (per user/session): {now}</p>
}`}</code></pre>
      <Suspense fallback={<p>Loading private cache…</p>}>
        <PrivateGreeting />
      </Suspense>
      <p><strong>Why:</strong> The compiler generates cache keys; tags group related data, and <code>revalidate</code> sets TTL.</p>
    </section>
  );
}


