import Image from 'next/image';

type Picsum = { id: string; author: string; width: number; height: number; download_url: string };

export default async function ImagesApiPage() {
  'use cache';
  const res = await fetch('https://picsum.photos/v2/list?page=1&limit=8', { next: { revalidate: 1800, tags: ['images'] } });
  const photos: Picsum[] = await res.json();

  return (
    <section>
      <h2>Images API + next/image</h2>
      <p>We fetch images from the public <code>picsum.photos</code> API and render responsive images using <code>next/image</code>. The fetch is cached with a tag for invalidation.</p>

      <h3>Code</h3>
      <pre><code className="language-tsx">{`import Image from 'next/image'
'use cache'
const res = await fetch('https://picsum.photos/v2/list?page=1&limit=8', { next: { revalidate: 1800, tags: ['images'] } })
const photos = await res.json()
// Render with <Image /> to get optimization and responsive sizes
// Example single image usage:
// <Image src={"https://picsum.photos/id/10/600/400"} alt="Sample" width={600} height={400}
//        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" className="w-full h-auto object-cover"/>
`}</code></pre>

      <h3>next/image props</h3>
      <ul>
        <li><code>src</code>: absolute URL or path in <code>public/</code>.</li>
        <li><code>width</code>/<code>height</code>: intrinsic size for layout/stabilizing CLS.</li>
        <li><code>sizes</code>: responsive hints; lets Next generate optimal srcset.</li>
        <li><code>alt</code>: required for accessibility.</li>
        <li><code>className</code>: for styling; image is responsive with <code>w-full h-auto</code>.</li>
      </ul>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {photos.map(p => (
          <figure key={p.id} className="overflow-hidden rounded-md border border-white/10">
            <Image
              src={`https://picsum.photos/id/${p.id}/600/400`}
              alt={`Photo by ${p.author}`}
              width={600}
              height={400}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="h-auto w-full object-cover"
            />
            <figcaption className="p-2 text-xs text-zinc-400">{p.author}</figcaption>
          </figure>
        ))}
      </div>

      <p><strong>Why:</strong> <code>next/image</code> optimizes images (responsive sizing, lazy loading). Caching the API response avoids unnecessary network calls.</p>
    </section>
  );
}


