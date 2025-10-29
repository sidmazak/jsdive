import { Suspense } from 'react';

async function SlowWeather() {
  const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m');
  await new Promise(r => setTimeout(r, 1200));
  const data = await res.json();
  return (
    <div>
      <h4>Weather sample</h4>
      <pre>{JSON.stringify(data?.hourly?.temperature_2m?.slice(0, 5) ?? [], null, 2)}</pre>
    </div>
  );
}

async function SlowRepo() {
  'use cache';
  const res = await fetch('https://api.github.com/repos/vercel/next.js', { next: { revalidate: 600, tags: ['repo-stats'] }, headers: { 'Accept': 'application/vnd.github+json' } });
  await new Promise(r => setTimeout(r, 1800));
  const repo = await res.json();
  return <p>Repo stars: {repo.stargazers_count}</p>;
}

export default async function SuspenseDocsPage() {
  return (
    <section>
      <h2>React 19 Suspense</h2>
      <p>Suspense lets you declaratively specify loading states for async components and stream parts of the UI as they are ready.</p>

      <h3>Code</h3>
      <pre><code className="language-tsx">{`import { Suspense } from 'react'

function Page() {
  return (
    <>
      <Suspense fallback={<p>Loading weather…</p>}>
        <SlowWeather />
      </Suspense>
      <Suspense fallback={<p>Loading repo…</p>}>
        <SlowRepo />
      </Suspense>
    </>
  )
}
`}</code></pre>

      <Suspense fallback={<p>Loading weather…</p>}>
        <SlowWeather />
      </Suspense>

      <Suspense fallback={<p>Loading repo…</p>}>
        <SlowRepo />
      </Suspense>

      <p><strong>Why:</strong> Suspense boundaries allow progressive rendering and improved user experience, especially when combining multiple async components. In Next.js 16, Suspense integrates with streaming and Cache Components seamlessly.</p>
    </section>
  );
}


