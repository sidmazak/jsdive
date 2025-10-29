import { Suspense } from 'react';
import { createPost } from './actions';
import PostList from './PostList';
import { listPosts } from '@/lib/db';

async function InitialPosts() {
  const posts = await listPosts();
  const titles: string[] = posts.map(p => p.title);
  return <PostList initialTitles={titles} action={createPost} />;
}

export default async function ActionsPage() {

  return (
    <section>
      <h2>Server Actions & Optimistic UI</h2>
      <p>Server Action <code>createPost</code> inserts into a local SQLite DB and then calls <code>updateTag('posts')</code> to refresh cached lists. The list below uses React 19 <code>useOptimistic</code> to show the new title instantly.</p>
      <h3>Action code</h3>
      <pre><code className="language-tsx">{`'use server'
import { updateTag } from 'next/cache'
import { createPostRecord } from '@/lib/db'
export async function createPost(formData: FormData) {
  const title = String(formData.get('title') || '').trim()
  if (!title) return { ok: false, error: 'Title is required' } as const
  createPostRecord(title)
  updateTag('posts')
  return { ok: true } as const
}`}</code></pre>
      <Suspense fallback={<p>Loading posts…</p>}>
        <InitialPosts />
      </Suspense>
      <p>Submitting triggers updateTag('posts') for instant refresh of cached lists.</p>
    </section>
  );
}


