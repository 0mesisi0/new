import { NextResponse } from 'next/server';
import { getFareProvider } from '@/lib/providers';
import { startSearch } from '@/lib/search';
import { parseSearchInput } from '@/lib/validate';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const parsed = parseSearchInput(await req.json().catch(() => null));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const report = startSearch(parsed.input, getFareProvider(), {
    budget: Math.max(1, Math.min(60, Number(process.env.SEARCH_MAX_REQUESTS) || 14)),
    totalTimeoutMs: Number(process.env.SEARCH_TIMEOUT_MS) || 120_000,
  });
  return NextResponse.json({ id: report.id });
}
