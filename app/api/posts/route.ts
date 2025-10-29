import { NextResponse } from 'next/server';
import { listPosts } from '@/lib/db';

export async function GET() {
  const posts = listPosts();
  return NextResponse.json({ ok: true, posts });
}


