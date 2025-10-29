type Post = { id: number; userId: number; title: string; body: string };

export default async function ArraysPage() {
  'use cache';
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    next: { revalidate: 3600, tags: ['posts'] },
  });
  const posts: Post[] = await res.json();

  const titles = posts.map(p => p.title);
  const longTitles = titles.filter(t => t.length > 30);
  const totalTitleLength = titles.reduce((sum, t) => sum + t.length, 0);

  return (
    <section>
      <h2>Arrays & Array Functions</h2>
      <p>This page is documentation-driven: we fetch posts and demonstrate <code>map</code>, <code>filter</code>, and <code>reduce</code> with real data.</p>

      <h3>Code</h3>
      <pre><code className="language-tsx">{`'use cache'
const res = await fetch('https://jsonplaceholder.typicode.com/posts', { next: { revalidate: 3600, tags: ['posts'] } })
const posts = await res.json()
const titles = posts.map(p => p.title)
const longTitles = titles.filter(t => t.length > 30)
const totalTitleLength = titles.reduce((sum, t) => sum + t.length, 0)
`}</code></pre>

      <h3>First 5 Titles</h3>
      <ul>
        {titles.slice(0, 5).map(t => (<li key={t}>{t}</li>))}
      </ul>

      <h3>Long Titles (length &gt; 30)</h3>
      <ul>
        {longTitles.slice(0, 5).map(t => (<li key={t}>{t}</li>))}
      </ul>

      <p>Total title length: {totalTitleLength}</p>
      <p><strong>Why:</strong> <code>map</code> transforms arrays, <code>filter</code> narrows them, and <code>reduce</code> aggregates values. We use Cache Components to cache the fetch with tag <code>posts</code>.</p>
    </section>
  );
}


