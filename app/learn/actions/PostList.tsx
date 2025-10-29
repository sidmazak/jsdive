'use client';

import { useOptimistic, useState, useTransition } from 'react';

type ServerAction = (formData: FormData) => Promise<{ ok: boolean; error?: string }>;

export default function PostList({ initialTitles, action }: { initialTitles: string[]; action: ServerAction }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [optimisticTitles, addOptimisticTitle] = useOptimistic<string[], string>(initialTitles, (state, newTitle) => [newTitle, ...state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const title = String(formData.get('title') || '').trim();
    if (!title) {
      setError('Title is required');
      return;
    }
    addOptimisticTitle(title);
    startTransition(async () => {
      const res = await action(formData);
      if (!res.ok) setError(res.error ?? 'Failed to create');
      form.reset();
    });
  }

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
        <input name="title" placeholder="Post title" />
        <button type="submit" disabled={isPending}>{isPending ? 'Creating…' : 'Create (mock)'}</button>
        {error ? <small style={{ color: 'crimson' }}>{error}</small> : null}
      </form>
      <ul>
        {optimisticTitles.slice(0, 10).map((t, i) => (
          <li key={`${t}-${i}`}>{t}</li>
        ))}
      </ul>
    </div>
  );
}


