
import {             toCents } from './money.js';
import {               daysBetween, estimatedTaxDueDates, iso } from './dates.js';








export const UNDERPAYMENT_RATES                         = [
  { start: '2025-01-01', rate: 0.07, source: 'irs.gov quarterly interest rates (2025)' },
  { start: '2025-04-01', rate: 0.07, source: 'irs.gov quarterly interest rates (2025)' },
  { start: '2025-07-01', rate: 0.07, source: 'irs.gov quarterly interest rates (2025)' },
  { start: '2025-10-01', rate: 0.07, source: 'irs.gov quarterly interest rates (2025)' },
  { start: '2026-01-01', rate: 0.07, source: 'irs.gov quarterly interest rates (2026)' },
  { start: '2026-04-01', rate: 0.06, source: 'irs.gov quarterly interest rates (2026)' },
  { start: '2026-07-01', rate: 0.07, source: 'irs.gov quarterly interest rates (2026)' },
  { start: '2026-10-01', rate: 0.07, source: 'Rev. Rul. 2026-15' },
  { start: '2027-01-01', rate: 0.08, source: 'IR-2026-144 / Rev. Rul. 2026-25' },
];


export function rateOn(date         )                                     {
  let r = UNDERPAYMENT_RATES[0] ;
  for (const q of UNDERPAYMENT_RATES) if (q.start <= date) r = q;
  const [y, m] = date.split('-').map(Number)                    ;
  const qStart = iso(y, Math.floor((m - 1) / 3) * 3 + 1, 1);
  return { rate: r.rate, assumed: r.start < qStart && date >= UNDERPAYMENT_RATES[UNDERPAYMENT_RATES.length - 1] .start };
}

const isLeap = (y        ) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

function nextDay(d         )          {
  const [y, m, dd] = d.split('-').map(Number)                            ;
  const t = new Date(Date.UTC(y, m - 1, dd + 1));
  return iso(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
}


export function interestBetween(amount       , from         , to         )                                                     {
  if (amount <= 0 || to <= from) return { penalty: 0, days: 0, assumed: false };
  let penalty = 0;
  let assumed = false;
  let segStart = nextDay(from);
  let days = 0;
  while (segStart <= to) {
    const [y, m] = segStart.split('-').map(Number)                    ;
    const qEndMonth = Math.floor((m - 1) / 3) * 3 + 3;
    const qEnd = iso(y, qEndMonth, new Date(Date.UTC(y, qEndMonth, 0)).getUTCDate());
    const segEnd = qEnd < to ? qEnd : to;
    const n = daysBetween(segStart, segEnd) + 1;
    const r = rateOn(segStart);
    if (r.assumed) assumed = true;
    penalty += Math.round((amount * n * r.rate) / (isLeap(y) ? 366 : 365));
    days += n;
    segStart = nextDay(segEnd);
  }
  return { penalty, days, assumed };
}

















































export function form2210(i              )                {
  const line4 = Math.max(0, i.currentTax);
  const line5 = Math.round(line4 * 0.9);
  const line7 = line4 - Math.max(0, i.withholding);
  let line8               = null;
  if (i.priorYearTax != null && i.priorYearTax > 0) {
    const over = (i.priorYearAGI ?? 0) > toCents(i.mfs ? 75_000 : 150_000);
    line8 = Math.round(i.priorYearTax * (over ? 1.1 : 1));
  } else if (i.priorYearTax === 0) {
    line8 = 0; // Note: the 0 prior-year exception needs a 12-month return with zero tax; we treat 0 as "no penalty".
  }
  const requiredAnnual = line8 == null ? line5 : Math.min(line5, line8);
  const endDate = i.asOf ?? iso(i.taxYear + 1, 4, 15);
  const base = { line4, line5, line8, requiredAnnual, endDate, usesAssumedRate: false, quarters: []                 , penalty: 0, openBalance: 0 };
  if (line4 < toCents(1_000) || line7 < toCents(1_000)) {
    return { ...base, exempt: true, reason: 'Tax after withholding is under $1,000 - no penalty (Form 2210, Part I).' };
  }
  if (requiredAnnual <= i.withholding) {
    return { ...base, exempt: true, reason: 'Withholding alone meets the required annual payment - no penalty.' };
  }
  const dues = estimatedTaxDueDates(i.taxYear).map((d) => d.due);
  const required = i.requiredInstallments?.length === 4 ? i.requiredInstallments : dues.map(() => Math.round(requiredAnnual * 0.25));
  const credits            = [
    ...dues.map((d, k) => ({ date: d, amount: Math.round((i.withholding * (k + 1)) / 4) - Math.round((i.withholding * k) / 4) })),
    ...i.payments.filter((p) => p.amount > 0),
  ].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));


  const open         = [];
  const lines                = dues.map((d, k) => ({ quarter: k + 1, due: d, required: required[k] , paidByDue: 0, underpayment: 0, penalty: 0, unpaid: 0 }));
  let pool = 0; // overpayment carried forward
  let assumed = false;
  const applyPayment = (p         ) => {
    let amt = p.amount;
    while (amt > 0 && open.length) {
      const o = open[0] ;
      const use = Math.min(amt, o.amount);
      const r = interestBetween(use, o.start, p.date < endDate ? p.date : endDate);
      lines[o.q] .penalty += r.penalty;
      if (r.assumed) assumed = true;
      o.amount -= use;
      amt -= use;
      if (o.amount === 0) open.shift();
    }
    pool += amt;
  };
  let ci = 0;
  for (let k = 0; k < 4; k++) {
    const due = dues[k] ;
    while (ci < credits.length && credits[ci] .date <= due) {
      const c = credits[ci++] ;
      lines[k] .paidByDue += c.amount;
      applyPayment(c);
    }
    const use = Math.min(pool, required[k] );
    pool -= use;
    const short = required[k]  - use;
    lines[k] .underpayment = short;
    if (short > 0) open.push({ q: k, start: due, amount: short });
  }
  while (ci < credits.length) applyPayment(credits[ci++] );
  for (const o of open) {
    const r = interestBetween(o.amount, o.start, endDate);
    lines[o.q] .penalty += r.penalty;
    lines[o.q] .unpaid += o.amount;
    if (r.assumed) assumed = true;
  }
  const penalty = lines.reduce((s, l) => s + l.penalty, 0);
  return {
    ...base,
    exempt: false,
    reason: penalty > 0 ? 'Underpayment penalty applies.' : 'Payments were on time - no penalty.',
    quarters: lines,
    penalty,
    usesAssumedRate: assumed,
    openBalance: open.reduce((s, o) => s + o.amount, 0),
  };
}
