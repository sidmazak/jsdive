import Link from "next/link";
import type { ReactNode } from "react";

export default function LearnLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr]">
      <aside className="sticky top-20 h-max space-y-2 rounded-md border border-black/10 p-4">
        <h3 className="text-sm font-semibold">Docs — Modules</h3>
        <nav className="flex flex-col gap-2 text-sm">
          <Link className="hover:underline" href="/learn/js-fundamentals" prefetch>JS Fundamentals</Link>
          <Link className="hover:underline" href="/learn/react-fundamentals" prefetch>React Fundamentals</Link>
          <Link className="hover:underline" href="/learn/next16-overview" prefetch>Next.js 16 Overview</Link>
          <Link className="hover:underline" href="/learn/next-structure" prefetch>Next.js Structure</Link>
          <Link className="hover:underline" href="/learn/arrays" prefetch>Arrays</Link>
          <Link className="hover:underline" href="/learn/objects" prefetch>Objects</Link>
          <Link className="hover:underline" href="/learn/syntax-promises" prefetch>Syntax & Promises</Link>
          <Link className="hover:underline" href="/learn/users/1" prefetch>Users (params)</Link>
          <Link className="hover:underline" href="/learn/actions" prefetch>Server Actions</Link>
          <Link className="hover:underline" href="/learn/cache" prefetch>Cache</Link>
          <Link className="hover:underline" href="/learn/images" prefetch>Images API</Link>
          <Link className="hover:underline" href="/learn/headers-cookies" prefetch>Headers & Cookies</Link>
          <Link className="hover:underline" href="/learn/editor" prefetch>Live Editor</Link>
          <Link className="hover:underline" href="/learn/transitions" prefetch>View Transitions</Link>
          <Link className="hover:underline" href="/learn/suspense" prefetch>Suspense</Link>
        </nav>
      </aside>
      <main className="prose max-w-none prose-invert prose-pre:rounded-md prose-pre:bg-black/70 prose-pre:p-4 prose-code:before:content-[''] prose-code:after:content-[''] min-w-0">
        {children}
      </main>
    </div>
  );
}


