
import {             toCents } from './money.js';



export const FILING_LABELS                               = {
  single: 'Single',
  mfj: 'Married filing jointly',
  mfs: 'Married filing separately',
  hoh: 'Head of household',
};























export const TAX_2026           = {
  year: 2026,
  brackets: {
    single: [[0, 0.10], [12_400, 0.12], [50_400, 0.22], [105_700, 0.24], [201_775, 0.32], [256_225, 0.35], [640_600, 0.37]],
    mfj: [[0, 0.10], [24_800, 0.12], [100_800, 0.22], [211_400, 0.24], [403_550, 0.32], [512_450, 0.35], [768_700, 0.37]],
    mfs: [[0, 0.10], [12_400, 0.12], [50_400, 0.22], [105_700, 0.24], [201_775, 0.32], [256_225, 0.35], [384_350, 0.37]],
    hoh: [[0, 0.10], [17_700, 0.12], [67_450, 0.22], [105_700, 0.24], [201_750, 0.32], [256_200, 0.35], [640_600, 0.37]],
  },
  standardDeduction: { single: 16_100, mfj: 32_200, mfs: 16_100, hoh: 24_150 },
  ssWageBase: 184_500,
  seNetFactor: 0.9235,
  ssRate: 0.124,
  medicareRate: 0.029,
  addlMedicareRate: 0.009,
  addlMedicareThreshold: { single: 200_000, hoh: 200_000, mfj: 250_000, mfs: 125_000 },
  seMinimum: 400,
  qbiThreshold: { single: 201_750, hoh: 201_750, mfj: 403_500, mfs: 201_775 },
  qbiPhaseIn: { single: 75_000, hoh: 75_000, mfj: 150_000, mfs: 75_000 },
  qbiMinIncome: 1_000,
  qbiMinDeduction: 400,
};


export const TAX_2027           = {
  year: 2027,
  brackets: {
    single: [[0, 0.10], [12_800, 0.12], [52_025, 0.22], [109_125, 0.24], [208_325, 0.32], [264_550, 0.35], [661_375, 0.37]],
    mfj: [[0, 0.10], [25_600, 0.12], [104_050, 0.22], [218_250, 0.24], [416_650, 0.32], [529_100, 0.35], [793_650, 0.37]],
    mfs: [[0, 0.10], [12_800, 0.12], [52_025, 0.22], [109_125, 0.24], [208_325, 0.32], [264_550, 0.35], [396_825, 0.37]],
    hoh: [[0, 0.10], [18_250, 0.12], [69_650, 0.22], [109_100, 0.24], [208_300, 0.32], [264_550, 0.35], [661_350, 0.37]],
  },
  standardDeduction: { single: 16_600, mfj: 33_200, mfs: 16_600, hoh: 24_925 },
  ssWageBase: 192_300, // SSA 2027 COLA fact sheet
  seNetFactor: 0.9235,
  ssRate: 0.124,
  medicareRate: 0.029,
  addlMedicareRate: 0.009,
  addlMedicareThreshold: { single: 200_000, hoh: 200_000, mfj: 250_000, mfs: 125_000 }, // not indexed
  seMinimum: 400,
  qbiThreshold: { single: 208_300, hoh: 208_300, mfj: 416_600, mfs: 208_325 },
  qbiPhaseIn: { single: 75_000, hoh: 75_000, mfj: 150_000, mfs: 75_000 },
  qbiMinIncome: 1_030,
  qbiMinDeduction: 415,
};

export const TAX_TABLES                           = { 2026: TAX_2026, 2027: TAX_2027 };


export function tableFor(year        )           {
  const years = Object.keys(TAX_TABLES).map(Number).sort((a, b) => a - b);
  let pick = years[0] ;
  for (const y of years) if (y <= year) pick = y;
  return TAX_TABLES[pick] ;
}


export function incomeTax(taxable       , status              , table           = TAX_2026)        {
  if (taxable <= 0) return 0;
  const br = table.brackets[status];
  let tax = 0;
  for (let i = 0; i < br.length; i++) {
    const lo = toCents(br[i] [0]);
    const hi = i + 1 < br.length ? toCents(br[i + 1] [0]) : Infinity;
    if (taxable <= lo) break;
    tax += (Math.min(taxable, hi) - lo) * br[i] [1];
  }
  return Math.round(tax);
}

export function marginalRate(taxable       , status              , table           = TAX_2026)         {
  const br = table.brackets[status];
  let rate = br[0] [1];
  for (const [lo, r] of br) if (taxable > toCents(lo)) rate = r;
  return rate;
}











export function selfEmploymentTax(
  netProfit       ,
  status              ,
  w2Wages        = 0,
  table           = TAX_2026,
)        {
  const netEarnings = Math.max(0, Math.round(netProfit * table.seNetFactor));
  if (netEarnings < toCents(table.seMinimum)) {
    return { netEarnings, socialSecurity: 0, medicare: 0, additionalMedicare: 0, seTax: 0, deductibleHalf: 0 };
  }
  const ssRoom = Math.max(0, toCents(table.ssWageBase) - Math.max(0, w2Wages));
  const socialSecurity = Math.round(Math.min(netEarnings, ssRoom) * table.ssRate);
  const medicare = Math.round(netEarnings * table.medicareRate);
  const addlRoom = Math.max(0, toCents(table.addlMedicareThreshold[status]) - Math.max(0, w2Wages));
  const additionalMedicare = Math.round(Math.max(0, netEarnings - addlRoom) * table.addlMedicareRate);
  const seTax = socialSecurity + medicare;
  return { netEarnings, socialSecurity, medicare, additionalMedicare, seTax, deductibleHalf: Math.round(seTax / 2) };
}





























export function estimateTax(input               )           {
  const table = tableFor(input.taxYear ?? TAX_2026.year);
  const netProfit = Math.max(0, input.netProfit);
  const w2 = Math.max(0, input.w2Wages ?? 0);
  const se = selfEmploymentTax(netProfit, input.status, w2, table);
  const std = toCents(table.standardDeduction[input.status]);
  const taxableIncome = Math.max(0, netProfit + w2 - se.deductibleHalf - std);
  const taxableWithoutSE = Math.max(0, w2 - std);
  const incomeTaxTotal = incomeTax(taxableIncome, input.status, table);
  const incomeTaxOnSE = incomeTaxTotal - incomeTax(taxableWithoutSE, input.status, table);
  const stateTax = Math.round(netProfit * Math.max(0, input.stateRate ?? 0));
  const federalTotal = se.seTax + se.additionalMedicare + incomeTaxOnSE;
  const total = federalTotal + stateTax;
  return {
    table: table.year,
    netProfit,
    se,
    standardDeduction: std,
    taxableIncome,
    incomeTaxOnSE,
    incomeTaxTotal,
    stateTax,
    federalTotal,
    total,
    effectiveRate: netProfit > 0 ? total / netProfit : 0,
    marginalRate: marginalRate(taxableIncome, input.status, table),
  };
}


export function suggestedSetAsidePct(est          )         {
  return Math.min(60, Math.ceil(est.effectiveRate * 100 - 1e-9));
}










export function requiredAnnualPayment(i                 )        {
  const ninety = Math.round(i.currentYearEstimate * 0.9);
  if (i.priorYearTax == null || i.priorYearTax <= 0) return ninety;
  const limit = i.status === 'mfs' ? 75_000 : 150_000;
  const factor = (i.priorYearAGI ?? 0) > toCents(limit) ? 1.1 : 1.0;
  return Math.min(ninety, Math.round(i.priorYearTax * factor));
}














export function quarterPlan(requiredAnnual       , paidByQuarter         )                {
  const out                = [];
  let paidBefore = 0;
  for (const q of [1, 2, 3, 4]         ) {
    const cumulativeTarget = Math.round((requiredAnnual * q) / 4);
    const paidThis = paidByQuarter[q - 1] ?? 0;
    const dueNow = Math.max(0, cumulativeTarget - paidBefore - paidThis);
    out.push({ quarter: q, cumulativeTarget, paidBefore, paidThis, dueNow });
    paidBefore += paidThis;
  }
  return out;
}


export function qbiDeduction(qbi       , tiBeforeQbi       , status              , table          )        {
  if (qbi <= 0 || tiBeforeQbi <= 0) return 0;
  const thr = toCents(table.qbiThreshold[status]);
  const range = toCents(table.qbiPhaseIn[status]);
  let applicable = 1;
  if (tiBeforeQbi > thr) applicable = Math.max(0, 1 - (tiBeforeQbi - thr) / range);
  let ded = Math.round(qbi * applicable * 0.2);
  ded = Math.min(ded, Math.round(tiBeforeQbi * 0.2));
  if (qbi >= toCents(table.qbiMinIncome)) ded = Math.max(ded, toCents(table.qbiMinDeduction));
  return Math.min(ded, tiBeforeQbi);
}






























export function federalTax(input              )                {
  const table = tableFor(input.year);
  const profit = input.netProfit;
  const w2 = Math.max(0, input.w2Wages ?? 0);
  const other = input.otherIncome ?? 0;
  const se = selfEmploymentTax(Math.max(0, profit), input.status, w2, table);
  const agi = Math.max(0, profit + w2 + other - se.deductibleHalf);
  const std = toCents(table.standardDeduction[input.status]);
  const tiBefore = Math.max(0, agi - std);
  const qbi = input.qbi === false ? 0 : qbiDeduction(profit - se.deductibleHalf, tiBefore, input.status, table);
  const taxableIncome = Math.max(0, tiBefore - qbi);
  const it = incomeTax(taxableIncome, input.status, table);
  const thr = toCents(table.addlMedicareThreshold[input.status]);
  const addlWages = Math.round(Math.max(0, w2 - thr) * table.addlMedicareRate);
  const additionalMedicare = addlWages + se.additionalMedicare;
  return {
    year: table.year,
    se,
    agi,
    standardDeduction: std,
    qbiDeduction: qbi,
    taxableIncome,
    incomeTax: it,
    seTax: se.seTax,
    additionalMedicare,
    totalTax: it + se.seTax + additionalMedicare,
    marginalRate: marginalRate(taxableIncome, input.status, table),
  };
}
