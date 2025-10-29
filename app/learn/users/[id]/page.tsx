export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to load user');
  }
  const user = await res.json();
  return (
    <section>
      <h2>User #{id}</h2>
      <p><strong>Next.js 16:</strong> <code>params</code> is async; await it to get <code>id</code>. We use <code>cache: 'no-store'</code> to disable caching for this dynamic route.</p>
      <h3>Code</h3>
      <pre><code className="language-tsx">{`export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const res = await fetch('https://jsonplaceholder.typicode.com/users/' + id, { cache: 'no-store' })
  const user = await res.json()
  return <pre>{JSON.stringify(user, null, 2)}</pre>
}`}</code></pre>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </section>
  );
}


