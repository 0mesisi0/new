// Lodging prices. No lodging API is connected yet (Expedia Rapid needs partner approval), so this module
// only builds search links with the exact dates and family, and reports prices as unknown.
import type { Destination } from './places';

export interface LodgingQuote {
  status: 'unverified';
  totalKRW: null;
  links: { name: string; url: string }[];
}

export function lodgingFor(dest: Destination, checkIn: string, checkOut: string, adults: number, childAges: number[]): LodgingQuote {
  const b = new URL('https://www.booking.com/searchresults.ko.html');
  b.searchParams.set('ss', `${dest.city}, ${dest.country}`);
  b.searchParams.set('checkin', checkIn);
  b.searchParams.set('checkout', checkOut);
  b.searchParams.set('group_adults', String(adults + childAges.filter((a) => a >= 18).length));
  b.searchParams.set('no_rooms', '1');
  const kids = childAges.filter((a) => a < 18);
  b.searchParams.set('group_children', String(kids.length));
  for (const a of kids) b.searchParams.append('age', String(a));
  const q = `${dest.city} 호텔 ${checkIn} ${checkOut} 성인 ${adults} 아동 ${kids.length}`;
  return {
    status: 'unverified',
    totalKRW: null,
    links: [
      { name: '부킹닷컴', url: b.toString() },
      { name: '구글 호텔', url: `https://www.google.com/travel/hotels?q=${encodeURIComponent(q)}&hl=ko&curr=KRW` },
    ],
  };
}
