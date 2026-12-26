const dayHi: Record<string, string> = {
  mon: 'सोमवार', tue: 'मंगलवार', wed: 'बुधवार', thu: 'गुरुवार', fri: 'शुक्रवार', sat: 'शनिवार', sun: 'रविवार',
};
const dayShortHi: Record<string, string> = {
  mon: 'सोम', tue: 'मंगल', wed: 'बुध', thu: 'गुरु', fri: 'शुक्र', sat: 'शनि', sun: 'रवि',
};
const order = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

/** "हर रविवार" or "सोम–शनि" for a contiguous run. */
export function daysLabel(days: string[]): string {
  if (days.length === 1) return `हर ${dayHi[days[0]]}`;
  const idx = days.map((d) => order.indexOf(d)).sort((a, b) => a - b);
  const contiguous = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (contiguous) return `${dayShortHi[order[idx[0]]]}–${dayShortHi[order[idx[idx.length - 1]]]}`;
  return idx.map((i) => dayShortHi[order[i]]).join(', ');
}

/** "14:00" -> "2:00 PM" with a no-break space before AM/PM. */
export function time12(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')}\u00a0${suffix}`;
}

export function dateHi(d: Date): string {
  return new Intl.DateTimeFormat('hi-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(d);
}

/** Long form for headings: "प्रत्येक रविवार" or "सोमवार – शनिवार". */
export function daysLong(days: string[]): string {
  if (days.length === 1) return `प्रत्येक ${dayHi[days[0]]}`;
  const idx = days.map((d) => order.indexOf(d)).sort((a, b) => a - b);
  const contiguous = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (contiguous) return `${dayHi[order[idx[0]]]} – ${dayHi[order[idx[idx.length - 1]]]}`;
  return idx.map((i) => dayHi[order[i]]).join(', ');
}
