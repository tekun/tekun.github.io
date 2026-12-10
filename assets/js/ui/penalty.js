import { form2210, UNDERPAYMENT_RATES } from '../core/penalty.js';
import { scheduleAI } from '../core/annualized.js';
import { requiredAnnualPayment,                   } from '../core/tax.js';
import { estimatedTaxDueDates, prettyDate, iso } from '../core/dates.js';
import { $id, money, readMoney, esc, persist } from './common.js';
const form = $id                 ('calc');
const out = $id('out');
persist(form, 'tt-penalty-v1');
const aiBox = $id                  ('p-ai');
const aiWrap = $id('ai-wrap');
const yearSel = $id                   ('p-year');
function syncLabels()       {
  const y = Number(yearSel.value);
  const dues = estimatedTaxDueDates(y);
  dues.forEach((d, k) => {
    const lab = $id(`p-due${k + 1}`);
    if (lab) lab.textContent = `Q${k + 1} (due ${prettyDate(d.due)})`;
  });
  const asOf = $id                  ('p-asof');
  asOf.placeholder = iso(y + 1, 4, 15);
  aiBox.disabled = y < 2026;
  if (aiBox.disabled) aiBox.checked = false;
  aiWrap.hidden = !aiBox.checked;
}
yearSel.addEventListener('change', syncLabels);
aiBox.addEventListener('change', syncLabels);
syncLabels();
function run()       {
  const taxYear = Number(yearSel.value);
  const payments = [1, 2, 3, 4, 5, 6]
    .map((k) => ({ date: $id                  (`p-d${k}`).value, amount: readMoney(`p-a${k}`)  }))
    .filter((p) => p.date && p.amount > 0);
  const currentTax = readMoney('p-tax') ;
  const withholding = readMoney('p-wh') ;
  const priorYearTax = readMoney('p-ptax', true);
  const priorYearAGI = readMoney('p-pagi', true);
  const status = $id                   ('p-status').value                ;
  let requiredInstallments                  = null;
  if (aiBox.checked) {
    const line9 = requiredAnnualPayment({ currentYearEstimate: currentTax, priorYearTax, priorYearAGI, status });
    let p = 0;
    let w = 0;
    const periods = [1, 2, 3, 4].map((k) => {
      p += readMoney(`p-aiP${k}`) ;
      w += readMoney(`p-aiW${k}`) ;
      return { netProfit: p, w2Wages: w };
    });
    requiredInstallments = scheduleAI(taxYear, status, periods, line9).map((c) => c.required);
  }
  const asOf = $id                  ('p-asof').value || undefined;
  const r = form2210({ taxYear, currentTax, withholding, priorYearTax, priorYearAGI, mfs: status === 'mfs', payments, requiredInstallments, asOf });
  if (r.exempt) {
    out.innerHTML = `<p class="ok"><strong>No penalty.</strong> ${esc(r.reason)}</p>`;
    return;
  }
  const rows = r.quarters.map((q) => `<tr><td>Q${q.quarter}<small>${prettyDate(q.due)}</small></td><td>${money(q.required)}</td><td>${money(q.underpayment)}</td><td>${money(q.penalty)}</td></tr>`).join('');
  out.innerHTML = `
  <div class="cards">
    <div class="card hi"><span>Estimated penalty through ${prettyDate(r.endDate)}</span><b>${money(r.penalty)}</b><small>Form 2210 line 19 (estimate)</small></div>
    <div class="card"><span>Required annual payment (line 9)</span><b>${money(r.requiredAnnual)}</b><small>90% of this year = ${money(r.line5)}${r.line8 != null ? ` &middot; prior-year rule = ${money(r.line8)}` : ''}</small></div>
    <div class="card"><span>Still unpaid on ${prettyDate(r.endDate)}</span><b>${money(r.openBalance)}</b><small>pay this to stop the penalty growing</small></div>
  </div>
  <table class="tbl"><thead><tr><th>Installment</th><th>Required (line 10)</th><th>Underpaid (line 17)</th><th>Penalty</th></tr></thead><tbody>${rows}</tbody></table>
  ${r.usesAssumedRate ? `<p class="warn">Part of this period falls after ${prettyDate(UNDERPAYMENT_RATES[UNDERPAYMENT_RATES.length - 1] .start)}, the latest quarter with an announced IRS rate. We assumed the rate stays the same; the IRS will announce the next quarter's rate about a month before it starts.</p>` : ''}
  <p class="note">Form 2210 lines for your records: line 4 = ${money(r.line4)}, line 5 = ${money(r.line5)}${r.line8 != null ? `, line 8 = ${money(r.line8)}` : ''}, line 9 = ${money(r.requiredAnnual)}.${requiredInstallments ? ' Line 10 comes from Schedule AI line 27 (check box C).' : ''}</p>`;
}
form.addEventListener('input', run);
form.addEventListener('submit', (e) => { e.preventDefault(); run(); out.scrollIntoView({ behavior: 'smooth' }); });
run();
