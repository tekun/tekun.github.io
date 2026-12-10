
import {             toCents } from './money.js';
import {                    incomeTax, qbiDeduction, tableFor } from './tax.js';
export const AI_FACTORS = [4, 2.4, 1.5, 1]         ;
export const AI_PERCENT = [0.225, 0.45, 0.675, 0.9]         ;
export const AI_SS_PRORATE = [3 / 12, 5 / 12, 8 / 12, 1]         ;
export const AI_SS_MULT = [0.496, 0.2976, 0.186, 0.124]         ;
export const AI_MEDICARE_MULT = [0.116, 0.0696, 0.0435, 0.029]         ;
export const AI_PERIOD_LABELS = ['Jan 1 – Mar 31', 'Jan 1 – May 31', 'Jan 1 – Aug 31', 'Jan 1 – Dec 31']         ;
export function scheduleAI(
  year        ,
  status              ,
  periods                         ,
  requiredAnnualPayment       ,
  opts                    = {},
)             {
  if (periods.length !== 4) throw new Error('Schedule AI needs 4 cumulative periods');
  const t = tableFor(year);
  const out             = [];
  let sumPrev27 = 0;
  let prev26 = 0;
  let prev27 = 0;
  for (let k = 0; k < 4; k++) {
    const A = AI_FACTORS[k] ;
    const p = periods[k] ;
    const profit = p.netProfit;
    const w2 = Math.max(0, p.w2Wages ?? 0);
    let ne = Math.max(0, Math.round(profit * t.seNetFactor)); // line 28
    if (ne < toCents(t.seMinimum)) ne = 0;
    const l29 = Math.round(toCents(t.ssWageBase) * AI_SS_PRORATE[k] );
    const l31 = Math.max(0, l29 - w2);
    const l33 = Math.round(Math.min(ne, l31) * AI_SS_MULT[k] );
    const l35 = Math.round(ne * AI_MEDICARE_MULT[k] );
    const seTax = l33 + l35; // line 36, annualized
    const dedHalf = Math.round(seTax / A / 2);
    const agi = Math.max(0, profit + w2 - dedHalf); // line 1
    const annualizedIncome = Math.round(agi * A); // line 3
    const std = toCents(t.standardDeduction[status]); // line 7 (full amount)
    const tiBefore = Math.max(0, annualizedIncome - std);
    const qbi = opts.qbi === false ? 0 : qbiDeduction(Math.round((profit - dedHalf) * A), tiBefore, status, t); // line 9
    const taxable = Math.max(0, tiBefore - qbi); // line 13
    const it = incomeTax(taxable, status, t); // line 14
    const thr = toCents(t.addlMedicareThreshold[status]);
    const w2A = Math.round(w2 * A);
    const neA = Math.round(ne * A);
    const otherTax = Math.round(
      (Math.max(0, w2A - thr) + Math.max(0, neA - Math.max(0, thr - w2A))) * t.addlMedicareRate,
    );
    const totalTax = it + seTax + otherTax; // line 17 (= 19, no credits)
    const annualizedInstallment = Math.round(totalTax * AI_PERCENT[k] ); // line 21
    const line23 = Math.max(0, annualizedInstallment - sumPrev27);
    const regular = Math.round(requiredAnnualPayment * 0.25); // line 24
    const line25 = k === 0 ? 0 : prev26 - prev27;
    const line26 = regular + line25;
    const required = Math.min(line23, line26); // line 27
    out.push({
      agi, annualizedIncome, standardDeduction: std, qbi, taxable, incomeTax: it, seTax, otherTax, totalTax,
      annualizedInstallment, line23, regular, line26, required,
    });
    sumPrev27 += required;
    prev26 = line26;
    prev27 = required;
  }
  return out;
}
export function cumulate(parts                         )                 {
  let p = 0;
  let w = 0;
  return parts.map((x) => {
    p += x.netProfit;
    w += x.w2Wages ?? 0;
    return { netProfit: p, w2Wages: w };
  });
}
