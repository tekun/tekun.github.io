
import {             toCents } from './money.js';
import { STATES, NO_INCOME_TAX,                } from './states-data.js';
export { STATES, NO_INCOME_TAX };
const pick = (p                  , status              )         =>
  !p ? 0 : status === 'mfj' ? p.mfj : status === 'mfs' ? (p.mfj ? p.mfj / 2 : p.single) : p.single;
export function progressive(taxable       , brackets                                        )        {
  if (taxable <= 0) return 0;
  let tax = 0;
  for (let i = 0; i < brackets.length; i++) {
    const lo = toCents(brackets[i] [0]);
    const hi = i + 1 < brackets.length ? toCents(brackets[i + 1] [0]) : Infinity;
    if (taxable <= lo) break;
    tax += (Math.min(taxable, hi) - lo) * brackets[i] [1];
  }
  return Math.round(tax);
}
export function stateTax(code        , status              , federalAGI       )              {
  const c = code.toUpperCase();
  const none = NO_INCOME_TAX.find((s) => s.code === c);
  if (none) {
    return { code: c, name: none.name, available: true, noIncomeTax: true, year: null, taxable: 0, tax: 0, notes: none.notes };
  }
  const s = STATES.find((x) => x.code === c);
  if (!s || !s.verified || !s.brackets) {
    return {
      code: c, name: s?.name ?? c, available: false, noIncomeTax: false, year: null, taxable: 0, tax: 0,
      notes: 'Coming soon: we have not verified this state’s rates against an official source yet.',
    };
  }
  const br = status === 'mfj' ? s.brackets.mfj : status === 'hoh' && s.brackets.hoh ? s.brackets.hoh : s.brackets.single;
  const ded = toCents(pick(s.stdDeduction, status) + pick(s.personalExemption, status));
  const taxable = Math.max(0, federalAGI - ded);
  const credit = toCents(pick(s.exemptionCredit, status));
  const tax = Math.max(0, progressive(taxable, br) - credit);
  return { code: c, name: s.name, available: true, noIncomeTax: false, year: s.year, taxable, tax, notes: s.notes };
}
