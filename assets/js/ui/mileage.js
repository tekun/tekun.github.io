import { splitDeduction, parseTripCsv, totalsFromTrips, actualExpenseDeduction, MILEAGE_RATES,                               } from '../core/mileage.js';
import { toCSV } from '../core/csv.js';
import { $id, money, readMoney, readNum, esc, persist, download, pctFmt } from './common.js';
const form = $id                 ('calc');
const out = $id('out');
const csvOut = $id('csv-out');
persist(form, 'tt-mileage-v1');
const YEAR = 2026;
const P = MILEAGE_RATES[YEAR] ;
let trips                    = null;
function savings(deduction        )         {
  const rate = Number($id                   ('m-bracket').value);
  const se = $id                  ('m-se').checked ? 0.153 * 0.9235 : 0;
  if (!rate && !se) return '';
  return `<p class="note">At a ${pctFmt(rate, 0)} federal bracket${se ? ' plus self-employment tax' : ''}, a ${money(deduction)} business deduction saves roughly <strong>${money(Math.round(deduction * (rate + se)))}</strong> in federal tax (state tax savings not included).</p>`;
}
function run()       {
  const purpose = $id                   ('m-purpose').value           ;
  let businessMiles        ;
  let html = '';
  if (trips) {
    const t = trips;
    businessMiles = t.miles.business.reduce((a, b) => a + b, 0);
    const row = (p         , label        ) => {
      const m = t.miles[p];
      if (!m.some((x) => x > 0)) return '';
      return `<tr><td>${label}</td>${m.map((x, k) => `<td>${x.toLocaleString('en-US')} mi &times; ${P[k] [p]}&cent;</td>`).join('')}<td>${money(t.deduction[p])}</td></tr>`;
    };
    html += `<div class="cards"><div class="card hi"><span>Business mileage deduction ${YEAR}</span><b>${money(t.deduction.business)}</b><small>${businessMiles.toLocaleString('en-US')} business miles from ${t.trips} trips</small></div>
      ${t.deduction.medical ? `<div class="card"><span>Medical / moving</span><b>${money(t.deduction.medical)}</b><small>Schedule A (subject to 7.5% AGI floor)</small></div>` : ''}
      ${t.deduction.charity ? `<div class="card"><span>Charity</span><b>${money(t.deduction.charity)}</b><small>Schedule A, if you itemize</small></div>` : ''}</div>
      <table class="tbl"><thead><tr><th>Purpose</th><th>Jan 1 – Jun 30</th><th>Jul 1 – Dec 31</th><th>Deduction</th></tr></thead><tbody>
      ${row('business', 'Business')}${row('medical', 'Medical / moving')}${row('charity', 'Charity')}</tbody></table>
      ${t.personalMiles ? `<p class="note">${t.personalMiles.toLocaleString('en-US')} personal/commuting miles were excluded (not deductible).</p>` : ''}
      ${t.skipped.length ? `<details><summary>${t.skipped.length} row(s) skipped</summary><ul>${t.skipped.map((s) => `<li>Row ${s.row}: ${esc(s.reason)}</li>`).join('')}</ul></details>` : ''}`;
    html += savings(t.deduction.business);
  } else {
    const r = splitDeduction({ year: YEAR, purpose, milesByPeriod: [readNum('m-h1'), readNum('m-h2')] });
    businessMiles = purpose === 'business' ? r.miles : 0;
    const single = Math.round(r.miles * P[0] [purpose]);
    html += `<div class="cards"><div class="card hi"><span>${purpose === 'business' ? 'Business' : purpose === 'medical' ? 'Medical / moving' : 'Charity'} mileage deduction ${YEAR}</span><b>${money(r.deduction)}</b><small>${r.miles.toLocaleString('en-US')} miles</small></div>
      ${r.deduction !== single ? `<div class="card"><span>Using only the January rate</span><b>${money(single)}</b><small>split rate adds ${money(r.deduction - single)}</small></div>` : ''}</div>
      <table class="tbl"><thead><tr><th>Period</th><th>Miles</th><th>Rate</th><th>Deduction</th></tr></thead><tbody>
      ${r.lines.map((l) => `<tr><td>${l.period.from.slice(5)} → ${l.period.to.slice(5)}</td><td>${l.miles.toLocaleString('en-US')}</td><td>${l.cents}&cent;</td><td>${money(l.deduction)}</td></tr>`).join('')}</tbody></table>`;
    if (purpose === 'business') html += savings(r.deduction);
  }
  const costs = readMoney('m-costs') ;
  const totalMiles = readNum('m-total');
  if (costs > 0 && totalMiles > 0 && businessMiles > 0) {
    const a = actualExpenseDeduction(costs, businessMiles, totalMiles);
    const std = trips ? trips.deduction.business : splitDeduction({ year: YEAR, purpose: 'business', milesByPeriod: [readNum('m-h1'), readNum('m-h2')] }).deduction;
    html += `<p class="note"><strong>Actual-expense method:</strong> ${money(costs)} &times; ${pctFmt(a.pct)} business use = ${money(a.deduction)}. Standard mileage gives ${money(std)} &rarr; ${a.deduction > std ? 'actual expenses are higher this year (check the first-year and depreciation rules before switching)' : 'the standard mileage rate is higher'}.</p>`;
  }
  out.innerHTML = html;
}
async function loadCsv(text        )                {
  const { trips: list, skipped } = parseTripCsv(text);
  trips = list.length ? totalsFromTrips(YEAR, list, skipped) : null;
  csvOut.innerHTML = list.length
    ? `<p class="ok">Imported ${list.length} trips. The manual mileage fields are ignored while a log is loaded. <button type="button" id="m-clear">Clear log</button></p>`
    : `<p class="warn">${esc(skipped[0]?.reason ?? 'No trips found.')}</p>`;
  $id('m-clear')?.addEventListener('click', () => { trips = null; csvOut.innerHTML = ''; run(); });
  run();
}
$id                  ('m-file').addEventListener('change', async (e) => {
  const f = (e.target                    ).files?.[0];
  if (f) await loadCsv(await f.text());
});
$id('m-paste-go').addEventListener('click', () => void loadCsv($id                     ('m-paste').value));
$id('m-sample').addEventListener('click', () => {
  download('mileage-log-2026-sample.csv', toCSV(['date', 'miles', 'purpose', 'notes'], [
    ['2026-01-12', '34.5', 'business', 'Client meeting'],
    ['2026-06-30', '12', 'business', 'Supplies'],
    ['2026-07-01', '48', 'business', 'Job site'],
    ['2026-08-03', '15', 'medical', 'Specialist'],
    ['2026-09-20', '22', 'charity', 'Food bank volunteering'],
    ['2026-10-02', '9', 'personal', 'Commute (not deductible)'],
  ]), 'text/csv');
});
form.addEventListener('input', (e) => { if ((e.target               ).id !== 'm-paste') run(); });
form.addEventListener('submit', (e) => { e.preventDefault(); run(); out.scrollIntoView({ behavior: 'smooth' }); });
run();
