'use client';

import Link from 'next/link';
import { useTransition } from 'react';

function TransitionLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [isPending, startTransition] = useTransition();
  
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    startTransition(() => {
      if (typeof window !== 'undefined' && 'startViewTransition' in document) {
        (document as any).startViewTransition(() => {
          window.location.href = href;
        });
      } else {
        window.location.href = href;
      }
    });
  };

  return (
    <a href={href} onClick={handleClick} style={{ opacity: isPending ? 0.6 : 1 }}>
      {children}
    </a>
  );
}

export default function TransitionsPage() {
  return (
    <section>
      <h2>View Transitions (React 19)</h2>
      <p>Navigate with browser View Transitions + React <code>useTransition</code>:</p>
      <h3>Code</h3>
      <pre><code className="language-tsx">{`'use client'
import { useTransition } from 'react'
function TransitionLink({ href, children }) {
  const [isPending, startTransition] = useTransition()
  const handleClick = (e) => {
    e.preventDefault()
    startTransition(() => {
      if ('startViewTransition' in document) (document as any).startViewTransition(() => { window.location.href = href })
      else window.location.href = href
    })
  }
  return <a href={href} onClick={handleClick} style={{ opacity: isPending ? 0.6 : 1 }}>{children}</a>
}
`}</code></pre>
      <p>
        <TransitionLink href="/learn/arrays">Go to Arrays</TransitionLink>
        {" "}|{" "}
        <Link href="/learn/objects" prefetch>Go to Objects</Link>
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400">Browser support required for smooth cross-route animations.</p>
    </section>
  );
}


