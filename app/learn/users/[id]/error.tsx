'use client';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section>
      <h3>Failed to load user</h3>
      <pre>{error.message}</pre>
      <button onClick={reset}>Retry</button>
    </section>
  );
}


