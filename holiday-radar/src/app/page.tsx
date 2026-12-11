import HolidayRadar from '@/components/HolidayRadar';
import { addDays, todayKST } from '@/lib/dates';

export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const today = todayKST();
  return <HolidayRadar today={today} defaults={{ start: addDays(today, 11), deadline: addDays(today, 23) }} initial={sp} />;
}
