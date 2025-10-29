import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex min-h-screen w-full max-w-5xl flex-col gap-8 py-20 px-6 sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <section className="space-y-2">
          <h1 className="max-w-2xl text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">JS Dive — Explore Next.js 16, React 19, and JavaScript</h1>
          <p className="max-w-3xl text-zinc-600 dark:text-zinc-400">A documentation-first learning app. Start from fundamentals and progress through practical, working demos using public APIs, Server Actions, Cache Components, Suspense, and more.</p>
          <p><a className="underline" href="/learn">Start Learning →</a></p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-md border border-black/10 p-4">
            <h2 className="mb-2 text-xl font-semibold">Fundamentals</h2>
            <ul className="list-disc pl-5 text-zinc-700 dark:text-zinc-300">
              <li><a className="underline" href="/learn/js-fundamentals">JavaScript Fundamentals</a></li>
              <li><a className="underline" href="/learn/react-fundamentals">React Fundamentals</a></li>
              <li><a className="underline" href="/learn/next16-overview">Next.js 16 Overview</a></li>
              <li><a className="underline" href="/learn/next-structure">Next.js App Structure</a></li>
            </ul>
          </div>
          <div className="rounded-md border border-black/10 p-4">
            <h2 className="mb-2 text-xl font-semibold">Core JS Modules</h2>
            <ul className="list-disc pl-5 text-zinc-700 dark:text-zinc-300">
              <li><a className="underline" href="/learn/arrays">Arrays & Array Functions</a></li>
              <li><a className="underline" href="/learn/objects">Objects & Object Functions</a></li>
              <li><a className="underline" href="/learn/syntax-promises">Syntax & Promises</a></li>
              <li><a className="underline" href="/learn/editor">Live JS Editor</a></li>
            </ul>
          </div>
          <div className="rounded-md border border-black/10 p-4">
            <h2 className="mb-2 text-xl font-semibold">Next.js 16 Features</h2>
            <ul className="list-disc pl-5 text-zinc-700 dark:text-zinc-300">
              <li><a className="underline" href="/learn/actions">Server Actions + SQLite + useOptimistic</a></li>
              <li><a className="underline" href="/learn/cache">Cache Components</a></li>
              <li><a className="underline" href="/learn/users/1">Async params (Users)</a></li>
              <li><a className="underline" href="/learn/images">Images API + next/image</a></li>
            </ul>
          </div>
          <div className="rounded-md border border-black/10 p-4">
            <h2 className="mb-2 text-xl font-semibold">React 19</h2>
            <ul className="list-disc pl-5 text-zinc-700 dark:text-zinc-300">
              <li><a className="underline" href="/learn/suspense">Suspense & Streaming</a></li>
              <li><a className="underline" href="/learn/transitions">View Transitions</a></li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
