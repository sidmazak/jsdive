'use server';

import { updateTag } from 'next/cache';
import { createPostRecord } from '@/lib/db';

export async function createPost(formData: FormData) {
  const title = String(formData.get('title') || '').trim();
  if (!title) return { ok: false, error: 'Title is required' } as const;

  createPostRecord(title);
  updateTag('posts');
  return { ok: true } as const;
}


