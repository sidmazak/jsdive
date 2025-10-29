import { Suspense } from 'react';

async function SyntaxContent() {
  const [weather, pokemon] = await Promise.all([
    fetch('https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m').then(r => r.json()),
    fetch('https://pokeapi.co/api/v2/pokemon/ditto').then(r => r.json()),
  ]);
  const name: string = pokemon?.name ?? 'unknown';
  const tempSample: number | undefined = weather?.hourly?.temperature_2m?.[0];
  return (
    <div>
      <ul>
        <li>Template: {`Pokemon ${name} — first temp ${tempSample ?? 'n/a'}`}</li>
        <li>Optional chaining: {pokemon?.abilities?.[0]?.ability?.name ?? 'n/a'}</li>
        <li>Nullish coalescing: {tempSample ?? 'No temperature'}</li>
      </ul>
      <details>
        <summary>Weather sample</summary>
        <pre>{JSON.stringify(weather?.hourly?.temperature_2m?.slice(0, 5) ?? [], null, 2)}</pre>
      </details>
    </div>
  );
}

export default async function SyntaxPromisesPage() {
  return (
    <section>
      <h2>JS Syntax & Promises</h2>
      <h3>Code</h3>
      <pre><code className="language-tsx">{`const [weather, pokemon] = await Promise.all([
  fetch('https://api.open-meteo.com/...').then(r => r.json()),
  fetch('https://pokeapi.co/api/v2/pokemon/ditto').then(r => r.json()),
])
const name = pokemon?.name ?? 'unknown'
const tempSample = weather?.hourly?.temperature_2m?.[0]
`}</code></pre>
      <Suspense fallback={<p>Loading example…</p>}>
        <SyntaxContent />
      </Suspense>
      <p><strong>Why:</strong> <code>Promise.all</code> runs concurrently; template literals, optional chaining, and <code>??</code> simplify JS syntax.</p>
    </section>
  );
}


