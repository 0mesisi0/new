import type { Party } from './providers/types';

/** Map the family to fare-API passenger types: 12+ adult, 2–11 child, under 2 lap infant. */
export function toParty(adults: number, childAges: number[]): Party {
  let a = adults, children = 0, infants = 0;
  for (const age of childAges) {
    if (age >= 12) a++;
    else if (age >= 2) children++;
    else infants++;
  }
  return { adults: a, children, infantsOnLap: infants, seated: a + children };
}

export function partyLabel(adults: number, childAges: number[]): string {
  const kids = childAges.length ? ` · 아동 ${childAges.length}명(${childAges.map((x) => `${x}세`).join(', ')})` : '';
  return `성인 ${adults}명${kids}`;
}
