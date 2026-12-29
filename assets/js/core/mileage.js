
import {               parseDate } from './dates.js';
import { parseCSV } from './csv.js';
export const MILEAGE_RATES                               = {
  2026: [
    { from: '2026-01-01', to: '2026-06-30', business: 72.5, medical: 20.5, charity: 14, source: 'Notice 2026-10' },
    { from: '2026-07-01', to: '2026-12-31', business: 76, medical: 23.5, charity: 14, source: 'Announcement 2026-11' },
  ],
  2027: [{ from: '2027-01-01', to: '2027-12-31', business: 76.5, medical: 22.5, charity: 14, source: 'Notice 2027-2' }],
};
export function rateFor(date         , purpose         )                                        {
  const y = Number(date.slice(0, 4));
  const p = MILEAGE_RATES[y]?.find((r) => r.from <= date && date <= r.to);
  return p ? { ...p, cents: p[purpose] } : null;
}
export function milesToCents(miles        , centsPerMile        )        {
  return Math.round(miles * centsPerMile + 1e-9);
}
                                                                      
export function splitDeduction(i            )                                                          {
  const periods = MILEAGE_RATES[i.year] ?? [];
  const lines = periods.map((p, k) => {
    const miles = Math.max(0, i.milesByPeriod[k] ?? 0);
    return { period: p, miles, cents: p[i.purpose], deduction: milesToCents(miles, p[i.purpose]) };
  });
  return { lines, miles: lines.reduce((s, l) => s + l.miles, 0), deduction: lines.reduce((s, l) => s + l.deduction, 0) };
}
export function totalsFromTrips(year        , trips        , skipped                                    = [])             {
  const periods = MILEAGE_RATES[year] ?? [];
  const z = () => periods.map(() => 0);
  const miles                            = { business: z(), medical: z(), charity: z() };
  const deduction                         = { business: 0, medical: 0, charity: 0 };
  let personalMiles = 0;
  let count = 0;
  const skip = [...skipped];
  trips.forEach((t, idx) => {
    const k = periods.findIndex((p) => p.from <= t.date && t.date <= p.to);
    if (k < 0) {
      skip.push({ row: idx + 1, reason: `date ${t.date} is outside ${year}` });
      return;
    }
    count++;
    if (t.purpose === 'personal') {
      personalMiles += t.miles;
      return;
    }
    miles[t.purpose][k]  += t.miles;
    deduction[t.purpose] += milesToCents(t.miles, periods[k] [t.purpose]);
  });
  for (const p of ['business', 'medical', 'charity']             ) {
    deduction[p] = miles[p].reduce((s, m, k) => s + milesToCents(m, periods[k] [p]), 0);
  }
  return { year, miles, personalMiles, deduction, total: deduction.business + deduction.medical + deduction.charity, trips: count, skipped: skip };
}
export function purposeOf(text        )                  {
  const s = text.trim().toLowerCase();
  if (!s) return 'business';
  if (/personal|commut|private/.test(s)) return 'personal';
  if (/medic|doctor|hospital|moving|military|move/.test(s)) return 'medical';
  if (/charit|volunt|donat|church|nonprofit/.test(s)) return 'charity';
  return 'business';
}
export function parseTripCsv(text        )                                                                                                 {
  const rows = parseCSV(text);
  const skipped                                    = [];
  if (!rows.length) return { trips: [], skipped, columns: {} };
  const h = rows[0] .map((x) => x.trim().toLowerCase());
  const find = (...res          ) => {
    for (const re of res) {
      const i = h.findIndex((x) => re.test(x));
      if (i >= 0) return i;
    }
    return -1;
  };
  const date = find(/^date$/, /date/, /^day$/);
  const miles = find(/^miles$/, /^mileage$/, /miles|mileage/, /^distance/, /distance/, /^mi$/, /^km$|kilomet/);
  const odoStart = find(/start.*odo|odo.*start|^start$|begin/);
  const odoEnd = find(/end.*odo|odo.*end|^end$|finish/);
  const purpose = find(/purpose/, /category/, /^type$/, /reason/);
  const note = find(/note|description|memo|destination|client/);
  const kmFactor = miles >= 0 && /\bkm\b|kilomet/.test(h[miles] ) ? 0.621371 : 1;
  const columns = { date, miles, odoStart, odoEnd, purpose, note };
  const trips         = [];
  if (date < 0 || (miles < 0 && (odoStart < 0 || odoEnd < 0))) {
    skipped.push({ row: 1, reason: 'Need a "date" column and a "miles" column (or start/end odometer columns).' });
    return { trips, skipped, columns };
  }
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r] ;
    const d = parseDate(row[date] ?? '');
    if (!d) {
      skipped.push({ row: r + 1, reason: `unreadable date "${row[date] ?? ''}"` });
      continue;
    }
    let m        ;
    if (miles >= 0) m = Number(String(row[miles] ?? '').replace(/[^0-9.\-]/g, '')) * kmFactor;
    else m = Number(String(row[odoEnd] ?? '').replace(/[^0-9.]/g, '')) - Number(String(row[odoStart] ?? '').replace(/[^0-9.]/g, ''));
    if (!Number.isFinite(m) || m <= 0) {
      skipped.push({ row: r + 1, reason: 'missing or non-positive miles' });
      continue;
    }
    trips.push({
      date: d,
      miles: Math.round(m * 10) / 10,
      purpose: purpose >= 0 ? purposeOf(row[purpose] ?? '') : 'business',
      note: note >= 0 ? row[note] : undefined,
    });
  }
  return { trips, skipped, columns };
}
export function actualExpenseDeduction(totalCarCosts       , businessMiles        , totalMiles        )                                    {
  if (totalMiles <= 0 || businessMiles <= 0) return { pct: 0, deduction: 0 };
  const pct = Math.min(1, businessMiles / totalMiles);
  return { pct, deduction: Math.round(totalCarCosts * pct) };
}
