import { NextResponse } from 'next/server';
import { getFareProvider } from '@/lib/providers';
import { ProviderError } from '@/lib/providers/types';

export const dynamic = 'force-dynamic';

// Seller list for one itinerary. Costs one provider request, so the page only asks when the user opens it.
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { ref?: unknown };
  const ref = typeof body.ref === 'string' && /^[A-Za-z0-9_-]{6,80}$/.test(body.ref) ? body.ref : null;
  if (!ref) return NextResponse.json({ error: '잘못된 요청' }, { status: 400 });
  const provider = getFareProvider();
  if (!provider?.sellers) return NextResponse.json({ error: '판매처 조회를 지원하지 않습니다.' }, { status: 503 });
  try {
    const result = await provider.sellers(ref, AbortSignal.timeout(30_000));
    return NextResponse.json({ ...result, fetchedAt: new Date().toISOString(), kind: provider.kind });
  } catch (e) {
    const msg = e instanceof ProviderError ? e.message : '판매처를 불러오지 못했습니다.';
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
