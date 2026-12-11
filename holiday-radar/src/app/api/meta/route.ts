import { NextResponse } from 'next/server';
import { usageToday } from '@/lib/cache';
import { getFareProvider } from '@/lib/providers';

export const dynamic = 'force-dynamic';

export async function GET() {
  const p = getFareProvider();
  return NextResponse.json({
    provider: p ? { id: p.id, label: p.label, kind: p.kind } : null,
    usedToday: p ? usageToday(p.id) : 0,
    dailyLimit: Number(process.env.IGNAV_DAILY_LIMIT ?? 150),
    budgetPerSearch: Number(process.env.SEARCH_MAX_REQUESTS) || 14,
  });
}
