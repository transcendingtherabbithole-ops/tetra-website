
import { NextResponse } from 'next/server';
import { fetchEpisodes } from '@/lib/rss';

export async function GET() {
  await fetchEpisodes(true);
  return NextResponse.json({ ok: true, revalidated: true, when: new Date().toISOString() });
}
