export default async function ObjectsPage() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js', {
    next: { revalidate: 600, tags: ['repo-stats'] },
    headers: { 'Accept': 'application/vnd.github+json' },
  });
  const repo = await res.json();

  const basic = { name: repo.name, stars: repo.stargazers_count, issues: repo.open_issues };
  const withFlags = { ...basic, isPopular: basic.stars > 10000 };
  const entries = Object.entries(withFlags);

  return (
    <section>
      <h2>Objects & Object Functions</h2>
      <p>Documentation demo of object patterns using GitHub data. We compute fields and inspect keys/values.</p>

      <h3>Code</h3>
      <pre><code className="language-tsx">{`const basic = { name: repo.name, stars: repo.stargazers_count, issues: repo.open_issues }
const withFlags = { ...basic, isPopular: basic.stars > 10000 }
const entries = Object.entries(withFlags)
`}</code></pre>

      <pre>{JSON.stringify(basic, null, 2)}</pre>
      <pre>{JSON.stringify(withFlags, null, 2)}</pre>

      <h3>Entries</h3>
      <ul>
        {entries.map(([k, v]) => (<li key={k}><strong>{k}:</strong> {String(v)}</li>))}
      </ul>
      <p><strong>Why:</strong> Spread creates new objects immutably; <code>Object.entries</code>/<code>keys</code>/<code>values</code> enable iteration.</p>
    </section>
  );
}


