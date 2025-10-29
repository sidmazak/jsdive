'use client';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section>
      <h2>Something went wrong in Learn</h2>
      <pre>{error.message}</pre>
      <button onClick={reset}>Try again</button>
    </section>
  );
}


