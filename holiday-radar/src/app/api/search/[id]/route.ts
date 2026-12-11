import { NextResponse } from 'next/server';
import { getJob } from '@/lib/search';

export const dynamic = 'force-dynamic';

export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const report = getJob(id);
  if (!report) return NextResponse.json({ error: '검색 결과가 만료됐습니다. 다시 검색하세요.' }, { status: 404 });
  return NextResponse.json(report, { headers: { 'cache-control': 'no-store' } });
}
