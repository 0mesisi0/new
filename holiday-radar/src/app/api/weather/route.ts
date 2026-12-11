import { NextResponse } from 'next/server';
import { isDate } from '@/lib/dates';
import { DESTINATION_BY_CODE, destinationForAirport } from '@/lib/places';
import { weatherFor } from '@/lib/weather';

export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  const dest = DESTINATION_BY_CODE.get(p.get('dest') ?? '') ?? destinationForAirport(p.get('dest') ?? '');
  const from = p.get('from'), to = p.get('to');
  if (!dest || !isDate(from) || !isDate(to) || to < from) return NextResponse.json({ error: '잘못된 요청' }, { status: 400 });
  return NextResponse.json(await weatherFor(dest, from, to), { headers: { 'cache-control': 'public, max-age=1800' } });
}
