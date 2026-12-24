import { buildPlan,           } from '../core/estimated.js';
import { STATES, NO_INCOME_TAX } from '../core/state.js';
import { prettyDate } from '../core/dates.js';
import { buildIcs } from '../core/ics.js';
import { $id, money, readMoney, esc, download, persist, copyText, pctFmt } from './common.js';
const form = $id                 ('calc');
const out = $id('out');
const sel = $id                   ('q-state');
const opts = [
  ...STATES.map((s) => ({ code: s.code, name: s.name, label: s.verified ? `${s.name} (${s.year} rates)` : `${s.name} (coming soon)` })),
  ...NO_INCOME_TAX.map((s) => ({ code: s.code, name: s.name, label: `${s.name} (no income tax)` })),
].sort((a, b) => a.name.localeCompare(b.name));
for (const o of opts) sel.add(new Option(o.label, o.code));
persist(form, 'tt-quarterly-v1');
const aiBox = $id                  ('q-ai');
const aiWrap = $id('ai-wrap');
const syncAi = () => (aiWrap.hidden = !aiBox.checked);
aiBox.addEventListener('change', syncAi);
syncAi();
let last              = null;
const today = ()         => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
function run()       {
  const year = Number($id                   ('q-year').value);
  const status = $id                   ('q-status').value                ;
  const annualized = aiBox.checked
    ? [1, 2, 3, 4].map((k) => ({ netProfit: readMoney(`q-aiP${k}`) , w2Wages: readMoney(`q-aiW${k}`)  }))
    : null;
  let gross = readMoney('q-gross') ;
  let expenses = readMoney('q-exp') ;
  let w2 = readMoney('q-w2') ;
  if (annualized) {
    gross = annualized.reduce((s, p) => s + p.netProfit, 0);
    expenses = 0;
    w2 = annualized.reduce((s, p) => s + (p.w2Wages ?? 0), 0);
  }
  const p = buildPlan({
    year, status, grossReceipts: gross, businessExpenses: expenses, w2Wages: w2,
    withholding: readMoney('q-wh') , priorYearTax: readMoney('q-ptax', true), priorYearAGI: readMoney('q-pagi', true),
    paid: [1, 2, 3, 4].map((k) => readMoney(`q-paid${k}`) ), qbi: $id                  ('q-qbi').checked,
    state: sel.value, stateWithholding: readMoney('q-swh') , annualized, asOf: today(),
  });
  last = p;
  const missed = p.installments.some((i) => i.closed) && !p.noEstimatesNeeded;
  const f = p.federal;
  const st = p.state;
  const rows = p.installments.map((i) => `<tr><td>Q${i.quarter}<small>${esc(i.covers)}</small></td><td>${prettyDate(i.due)}</td>
    <td>${i.closed ? 'date passed' : money(i.federal)}${i.paid ? `<small>already paid ${money(i.paid)}</small>` : ''}</td><td>${st && st.available && !st.noIncomeTax ? money(i.state) : '—'}</td></tr>`).join('');
  const stateLine = !st ? '' : !st.available
    ? `<p class="warn"><strong>${esc(st.name)}: coming soon.</strong> ${esc(st.notes)} The federal numbers above are complete.</p>`
    : st.noIncomeTax ? `<p class="note">${esc(st.name)}: ${esc(st.notes)}</p>`
    : `<p class="note"><strong>${esc(st.name)} (${st.year} rates):</strong> about ${money(st.tax)} on ${money(st.taxable)} of state taxable income. ${esc(st.notes)} Most states use the same four due dates, but check your state's schedule and safe-harbor rule.</p>`;
  const aiNote = p.annualized
    ? `<p class="note">Annualized method (Form 2210 Schedule AI) is on: required installments ${p.annualized.map((c) => money(c.required)).join(' / ')}. Attach Form 2210 with Schedule AI to your return if you use this.</p>`
    : '';
  out.innerHTML = `
  <div class="cards">
    <div class="card hi"><span>Set aside from every deposit</span><b>${p.setAsidePctOfDeposit}%</b><small>${p.setAsidePctOfProfit}% of profit &middot; ${money(p.toSetAside)} for the year</small></div>
    <div class="card"><span>Federal tax ${p.federal.year}</span><b>${money(f.totalTax)}</b><small>income ${money(f.incomeTax)} + SE ${money(f.seTax)}${f.additionalMedicare ? ` + Add'l Medicare ${money(f.additionalMedicare)}` : ''}</small></div>
    <div class="card"><span>Safe-harbor target</span><b>${money(p.requiredAnnual)}</b><small>${esc(p.rule)}</small></div>
  </div>
  ${p.noEstimatesNeeded ? '<p class="ok"><strong>No federal estimated payments required:</strong> your tax after withholding is under $1,000, or withholding already covers the safe-harbor amount.</p>' : ''}
  <table class="tbl"><thead><tr><th>Installment</th><th>Due</th><th>Federal (1040-ES)</th><th>State</th></tr></thead><tbody>${rows}</tbody></table>
  ${missed ? '<p class="note">Due dates that have passed are closed. Anything you did not enter under "Payments already made this year" is added to the next federal payment. State amounts are a plain quarter of the yearly estimate.</p>' : ''}
  ${aiNote}${stateLine}
  <details><summary>Show the math</summary><table class="tbl small"><tbody>
    <tr><td>Net profit</td><td>${money(p.netProfit)}</td></tr>
    <tr><td>Net SE earnings (92.35%)</td><td>${money(f.se.netEarnings)}</td></tr>
    <tr><td>SE tax (12.4% SS up to wage base + 2.9% Medicare)</td><td>${money(f.seTax)}</td></tr>
    <tr><td>AGI (incl. W-2, minus half of SE tax)</td><td>${money(f.agi)}</td></tr>
    <tr><td>Standard deduction</td><td>${money(f.standardDeduction)}</td></tr>
    <tr><td>QBI deduction (simplified)</td><td>${money(f.qbiDeduction)}</td></tr>
    <tr><td>Taxable income</td><td>${money(f.taxableIncome)}</td></tr>
    <tr><td>Income tax &middot; marginal rate</td><td>${money(f.incomeTax)} &middot; ${pctFmt(f.marginalRate, 0)}</td></tr>
    <tr><td>Balance due at filing if you pay the plan</td><td>${money(p.balanceDueAtFiling)}</td></tr>
  </tbody></table></details>
  <div class="btns"><button type="button" id="ics">Download reminders (.ics)</button><button type="button" id="copy">Copy summary</button><button type="button" onclick="print()">Print</button></div>`;
  $id('ics').addEventListener('click', () => {
    if (!last) return;
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const ics = buildIcs(last.installments.filter((i) => !i.closed).map((i) => ({
      date: i.due,
      title: `Q${i.quarter} ${last .federal.year} estimated tax: ${money(i.federal)}${i.state ? ` + state ${money(i.state)}` : ''}`,
      description: `Federal: pay at https://www.irs.gov/payments (Direct Pay or IRS Online Account). Estimate only - not tax advice. Recalculate: ${location.href}`,
    })), stamp, location.hostname || 'taxtools.local');
    download(`estimated-tax-${last.federal.year}.ics`, ics, 'text/calendar');
  });
  $id('copy').addEventListener('click', (e) => {
    if (!last) return;
    const lines = [`Estimated tax plan ${last.federal.year} (estimate, not tax advice)`, `Set aside ${last.setAsidePctOfDeposit}% of each deposit`,
      ...last.installments.filter((i) => !i.closed).map((i) => `Q${i.quarter} due ${prettyDate(i.due)}: federal ${money(i.federal)}${i.state ? `, state ${money(i.state)}` : ''}`)];
    void copyText(lines.join('\n'), e.currentTarget               );
  });
}
form.addEventListener('input', run);
form.addEventListener('submit', (e) => { e.preventDefault(); run(); out.scrollIntoView({ behavior: 'smooth' }); });
run();
