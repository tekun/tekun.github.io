
import {             toCents } from './money.js';
import { estimatedTaxDueDates,              } from './dates.js';
import {                                        federalTax, requiredAnnualPayment } from './tax.js';
import {                                   scheduleAI, cumulate } from './annualized.js';
import { stateTax,                  } from './state.js';
                                                                                       
export function buildPlan(i           )       {
  const netProfit = i.grossReceipts - i.businessExpenses;
  const w2 = i.w2Wages ?? 0;
  const withholding = Math.max(0, i.withholding ?? 0);
  const fed = federalTax({ year: i.year, status: i.status, netProfit, w2Wages: w2, qbi: i.qbi });
  const tax = fed.totalTax;
  const ninety = Math.round(tax * 0.9);
  const requiredAnnual = requiredAnnualPayment({
    currentYearEstimate: tax, priorYearTax: i.priorYearTax, priorYearAGI: i.priorYearAGI, status: i.status,
  });
  let rule               = '90% of this year';
  if (requiredAnnual < ninety) {
    rule = (i.priorYearAGI ?? 0) > toCents(i.status === 'mfs' ? 75_000 : 150_000) ? '110% of last year' : '100% of last year';
  }
  const noEstimatesNeeded = tax - withholding < toCents(1_000) || requiredAnnual <= withholding;
  let annualized                    = null;
  let cumulativeRequired         ;
  if (i.annualized && i.annualized.length === 4) {
    annualized = scheduleAI(i.year, i.status, cumulate(i.annualized), requiredAnnual, { qbi: i.qbi });
    let c = 0;
    cumulativeRequired = annualized.map((col) => (c += col.required));
  } else {
    cumulativeRequired = [1, 2, 3, 4].map((q) => Math.round((requiredAnnual * q) / 4));
  }
  const st = i.state ? stateTax(i.state, i.status, fed.agi) : null;
  const stateOwed = st && st.available ? Math.max(0, st.tax - Math.max(0, i.stateWithholding ?? 0)) : 0;
  const dates = estimatedTaxDueDates(i.year);
  const paid = i.paid ?? [];
  let paidSoFar = 0;
  const installments                = dates.map((d, k) => {
    const withheldByNow = Math.round((withholding * (k + 1)) / 4); // withholding is treated as paid evenly
    const target = noEstimatesNeeded ? 0 : Math.max(0, cumulativeRequired[k]  - withheldByNow);
    const paidThis = paid[k] ?? 0;
    const closed = i.asOf != null && d.due < i.asOf && k < dates.length - 1;
    const federal = closed ? 0 : Math.max(0, target - paidSoFar - paidThis);
    paidSoFar += paidThis + federal; // assume you pay what we suggest
    return {
      quarter: d.quarter, due: d.due, covers: d.covers, required: cumulativeRequired[k] , federal,
      state: Math.round(stateOwed / 4), paid: paidThis, closed,
    };
  });
  const fedOwed = Math.max(0, tax - withholding);
  const toSetAside = fedOwed + stateOwed;
  const gross = Math.max(0, i.grossReceipts);
  const pct = (x        ) => Math.min(100, Math.ceil(x * 100 - 1e-9));
  const totalPaidPlanned = installments.reduce((s, x) => s + x.federal + x.paid, 0);
  return {
    federal: fed,
    state: st,
    netProfit,
    requiredAnnual,
    rule,
    noEstimatesNeeded,
    annualized,
    installments,
    toSetAside,
    setAsidePctOfDeposit: gross > 0 ? pct(toSetAside / gross) : 0,
    setAsidePctOfProfit: netProfit > 0 ? pct(toSetAside / netProfit) : 0,
    balanceDueAtFiling: Math.max(0, tax - withholding - totalPaidPlanned),
  };
}
