
export const STATES              = [
 {
  "code": "AL",
  "name": "Alabama",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.02
    ],
    [
     500,
     0.04
    ],
    [
     3000,
     0.05
    ]
   ],
   "mfj": [
    [
     0,
     0.02
    ],
    [
     1000,
     0.04
    ],
    [
     6000,
     0.05
    ]
   ]
  },
  "stdDeduction": {
   "single": 2500,
   "mfj": 5000
  },
  "personalExemption": {
   "single": 1500,
   "mfj": 3000
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Rates and personal exemption ($1,500 single / $3,000 joint; $1,500 more per dependent not modeled) from ADOR page. Standard deduction is a sliding scale by Alabama AGI; figures shown are the FLOORS reached at AL AGI >= $35,500 (MFJ) / >= $17,750 or $35,500 depending on status; maximums are single $3,000 and MFJ $8,500 at low AGI. Chart taken from the 2025 ADOR chart (2026 chart not yet published; statute unchanged). Alabama also allows a deduction for federal income tax paid (not modeled). Local taxes not included.",
  "sources": [
   "https://www.revenue.alabama.gov/individual-corporate/individual-income-tax/",
   "https://www.revenue.alabama.gov/wp-content/uploads/2026/01/25stddeduction40.pdf"
  ],
  "verified": true
 },
 {
  "code": "AZ",
  "name": "Arizona",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.025
    ]
   ],
   "mfj": [
    [
     0,
     0.025
    ]
   ]
  },
  "stdDeduction": {
   "single": 15750,
   "mfj": 31500
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Flat 2.5% for tax year 2026 per ADOR 2026 Form 140ES. Standard deduction shown is the 2025 amount, which the 2026 Form 140ES tells filers to use for estimating (AZ conforms to the federal standard deduction; the final 2026 amount may be higher, e.g. federal $16,100/$32,200, not confirmed on an ADOR page). Dependent credits and the charitable add-on to the standard deduction are not modeled. ADOR pages returned HTTP 403 to direct fetch; figures were read via official-URL search results, not a direct page fetch.",
  "sources": [
   "https://azdor.gov/sites/default/files/document/FORMS_INDIVIDUAL_2026_140ESBooklet.pdf",
   "https://azdor.gov/sites/default/files/document/FORMS_INDIVIDUAL_2025_140Booklet.pdf"
  ],
  "verified": true
 },
 {
  "code": "AR",
  "name": "Arkansas",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0
    ],
    [
     5600,
     0.02
    ],
    [
     11200,
     0.03
    ],
    [
     16000,
     0.034
    ],
    [
     26400,
     0.037
    ]
   ],
   "mfj": [
    [
     0,
     0
    ],
    [
     5600,
     0.02
    ],
    [
     11200,
     0.03
    ],
    [
     16000,
     0.034
    ],
    [
     26400,
     0.037
    ]
   ]
  },
  "stdDeduction": {
   "single": 2470,
   "mfj": 4940
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 29,
   "mfj": 58
  },
  "notes": "Rates from Act 2 of the 1st Extraordinary Session 2026 (SB1; top rate cut 3.9% to 3.7%, retroactive to 1 Jan 2026). Table applies to net income <= $94,700; above that Arkansas uses a separate table (2% on first $4,700, 3.7% above, with a bracket adjustment phase-down from $290 to $0 between $94,701 and $97,600), so the 3.7% marginal rate continues but total tax differs slightly from this simplification. Standard deduction ($2,470 per taxpayer) and $29 personal credit per taxpayer are from the DFA 2026 withholding formula (MFJ values assume two taxpayers). Note the DFA 2026 withholding formula PDF still shows the old 3.9%.",
  "sources": [
   "https://www.arkleg.state.ar.us/Home/FTPDocument?path=%2FACTS%2F2026S1%2FPublic%2FACT2.pdf",
   "https://www.dfa.arkansas.gov/wp-content/uploads/whformula_2026.pdf"
  ],
  "verified": true
 },
 {
  "code": "CA",
  "name": "California",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.01
    ],
    [
     11456,
     0.02
    ],
    [
     27157,
     0.04
    ],
    [
     42861,
     0.06
    ],
    [
     59498,
     0.08
    ],
    [
     75197,
     0.093
    ],
    [
     384109,
     0.103
    ],
    [
     460927,
     0.113
    ],
    [
     768213,
     0.123
    ]
   ],
   "mfj": [
    [
     0,
     0.01
    ],
    [
     22912,
     0.02
    ],
    [
     54314,
     0.04
    ],
    [
     85722,
     0.06
    ],
    [
     118996,
     0.08
    ],
    [
     150394,
     0.093
    ],
    [
     768218,
     0.103
    ],
    [
     921854,
     0.113
    ],
    [
     1536426,
     0.123
    ]
   ]
  },
  "stdDeduction": {
   "single": 5900,
   "mfj": 11800
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 158,
   "mfj": 316
  },
  "notes": "FTB Tax News Oct 2026 (2026 indexed schedules X and Y). Exemption credits phase out at high federal AGI (not modeled). The additional 1% Mental Health Services Tax on taxable income over $1 million is NOT included (statutory, not confirmed on the FTB page used). SDI/payroll taxes not included.",
  "sources": [
   "https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html"
  ],
  "verified": true
 },
 {
  "code": "CO",
  "name": "Colorado",
  "year": 2027,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.037
    ],
    [
     25000,
     0.042
    ],
    [
     100000,
     0.044
    ],
    [
     500000,
     0.074
    ],
    [
     750000,
     0.079
    ],
    [
     1000000,
     0.084
    ]
   ],
   "mfj": [
    [
     0,
     0.037
    ],
    [
     25000,
     0.042
    ],
    [
     100000,
     0.044
    ],
    [
     500000,
     0.074
    ],
    [
     750000,
     0.079
    ],
    [
     1000000,
     0.084
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Coming soon: 2027 graduated rates (Amendment 87) not yet confirmed on a Colorado DOR page. 2027 graduated schedule under Amendment 87 (Legislative Council Blue Book table; same brackets for all filers, not inflation-indexed, effective 1 Jan 2027). Voter approval on 3 Nov 2026 and a pending TABOR lawsuit (filed 19 Nov 2026) were learned only from third-party reporting (Paylocity, Baker Tilly), not an official results page. Colorado starts from FEDERAL TAXABLE INCOME, so the federal standard deduction is already applied (use federal taxable income as the base; no separate CO deduction). Current-law 2026 rate was a flat 4.4% (not confirmed on an official page here). Possible TABOR temporary rate reductions ignored.",
  "sources": [
   "https://leg.colorado.gov/ballots/graduated-income-tax-2/files/blue-book"
  ],
  "verified": false
 },
 {
  "code": "CT",
  "name": "Connecticut",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.02
    ],
    [
     10000,
     0.045
    ],
    [
     50000,
     0.055
    ],
    [
     100000,
     0.06
    ],
    [
     200000,
     0.065
    ],
    [
     250000,
     0.069
    ],
    [
     500000,
     0.0699
    ]
   ],
   "mfj": [
    [
     0,
     0.02
    ],
    [
     20000,
     0.045
    ],
    [
     100000,
     0.055
    ],
    [
     200000,
     0.06
    ],
    [
     400000,
     0.065
    ],
    [
     500000,
     0.069
    ],
    [
     1000000,
     0.0699
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 15000,
   "mfj": 24000
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Brackets from DRS IP 2026(7) (2026 Tax Calculation Schedule, Table B). Personal exemption (CT AGI based): $15,000 single / $24,000 MFJ at CT AGI <= $30,000 / $48,000, reduced $1,000 per $1,000 of AGI above that, zero at $44,000 / $71,000 (from the DRS 2025 Form CT-1040 TCS Table A; 2026 table not separately seen, law unchanged per 2026 withholding guide). Not modeled: Table C 2% rate phase-out add-back (lower-middle incomes) and Table D tax recapture (high incomes), and credits. No standard deduction. Uses CT AGI.",
  "sources": [
   "https://portal.ct.gov/-/media/drs/publications/pubsip/2026/ip-2026-7.pdf",
   "https://portal.ct.gov/-/media/drs/forms/2025/income/ct-1040-tcs_1225.pdf"
  ],
  "verified": true
 },
 {
  "code": "DE",
  "name": "Delaware",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0
    ],
    [
     2000,
     0.022
    ],
    [
     5000,
     0.039
    ],
    [
     10000,
     0.048
    ],
    [
     20000,
     0.052
    ],
    [
     25000,
     0.0555
    ],
    [
     60000,
     0.066
    ]
   ],
   "mfj": [
    [
     0,
     0
    ],
    [
     2000,
     0.022
    ],
    [
     5000,
     0.039
    ],
    [
     10000,
     0.048
    ],
    [
     20000,
     0.052
    ],
    [
     25000,
     0.0555
    ],
    [
     60000,
     0.066
    ]
   ]
  },
  "stdDeduction": {
   "single": 3250,
   "mfj": 6500
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 110,
   "mfj": 220
  },
  "notes": "From Delaware Code Title 30 ss.1102 (rates, same for all filers), 1108 (standard deduction $3,250; $6,500 joint) and 1110 (personal credit $110 per exemption, plus $110 if 60+ not modeled). No bracket change found in 2025-26 session laws checked (Laws of Del. ch. 231 / HB 255 only decoupled from federal expensing). Additional $2,500 standard deduction for age 65+/blind not modeled. Local (Wilmington) tax not included.",
  "sources": [
   "https://delcode.delaware.gov/title30/c011/sc01/index.html",
   "https://delcode.delaware.gov/title30/c011/sc02/index.html",
   "https://legis.delaware.gov/SessionLaws/Chapter?id=42394"
  ],
  "verified": true
 },
 {
  "code": "DC",
  "name": "District of Columbia",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.04
    ],
    [
     10000,
     0.06
    ],
    [
     40000,
     0.065
    ],
    [
     60000,
     0.085
    ],
    [
     250000,
     0.0925
    ],
    [
     500000,
     0.0975
    ],
    [
     1000000,
     0.1075
    ]
   ],
   "mfj": [
    [
     0,
     0.04
    ],
    [
     10000,
     0.06
    ],
    [
     40000,
     0.065
    ],
    [
     60000,
     0.085
    ],
    [
     250000,
     0.0925
    ],
    [
     500000,
     0.0975
    ],
    [
     1000000,
     0.1075
    ]
   ]
  },
  "stdDeduction": {
   "single": 15000,
   "mfj": 30000
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Rates (OTR, tax years after 12/31/2021, same for all filing statuses) and 2026 standard deduction (OTR notice of Oct 1, 2026 tax changes; DC decoupled from federal for 2026-2029; head of household $22,500). Personal exemption of $0 is an assumption (DC follows the federal $0 exemption) and was not explicitly confirmed on the OTR pages read. New 2026 deductions for tips/overtime/car-loan interest/senior not modeled.",
  "sources": [
   "https://otr.cfo.dc.gov/page/dc-individual-and-fiduciary-income-tax-rates",
   "https://otr.cfo.dc.gov/release/notice-oct-1-2026-tax-changes"
  ],
  "verified": true
 },
 {
  "code": "GA",
  "name": "Georgia",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.0499
    ]
   ],
   "mfj": [
    [
     0,
     0.0499
    ]
   ]
  },
  "stdDeduction": {
   "single": 15000,
   "mfj": 30000
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Flat 4.99% for 2026 (HB 463, effective for tax years beginning on/after 1 Jan 2026) and standard deduction $15,000 single/HoH/MFS, $30,000 MFJ per Georgia DOR. No taxpayer/spouse personal exemption; dependent exemption is $5,000 per dependent (not modeled). HB 463 schedules further 0.125-point annual rate cuts and standard-deduction increases from 2027, subject to revenue triggers/delays, so 2027 figures are not assumed (2027 would be 4.875% / $15,375 / $30,750 only if no delay). Uses Georgia AGI.",
  "sources": [
   "https://dor.georgia.gov/taxes/important-tax-updates",
   "https://www.legis.ga.gov/api/legislation/document/20252026/249080"
  ],
  "verified": true
 },
 {
  "code": "HI",
  "name": "Hawaii",
  "year": 2027,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.014
    ],
    [
     14400,
     0.025
    ],
    [
     19200,
     0.05
    ],
    [
     24000,
     0.064
    ],
    [
     36000,
     0.068
    ],
    [
     48000,
     0.072
    ],
    [
     125000,
     0.076
    ],
    [
     175000,
     0.0825
    ],
    [
     225000,
     0.09
    ],
    [
     275000,
     0.1
    ],
    [
     325000,
     0.11
    ],
    [
     500000,
     0.13
    ]
   ],
   "mfj": [
    [
     0,
     0.014
    ],
    [
     28800,
     0.025
    ],
    [
     38400,
     0.05
    ],
    [
     48000,
     0.064
    ],
    [
     72000,
     0.068
    ],
    [
     96000,
     0.072
    ],
    [
     250000,
     0.076
    ],
    [
     350000,
     0.0825
    ],
    [
     450000,
     0.09
    ],
    [
     550000,
     0.1
    ],
    [
     650000,
     0.11
    ],
    [
     1000000,
     0.13
    ]
   ]
  },
  "stdDeduction": {
   "single": 8000,
   "mfj": 16000
  },
  "personalExemption": {
   "single": 1144,
   "mfj": 2288
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "2027 schedules transcribed from the enacted text of SB3125 CD2 (Act 24, 2026), HRS 235-51 'after December 31, 2026' tables; the bill PDF is OCR-quality so the numbers were cross-checked by recomputing the cumulative base-tax amounts in the table. Standard deduction for 2027 equals 2026 per DOTAX Announcement 2024-03 (Act 46). Personal exemption $1,144 per exemption is the 2026 withholding-allowance value in DOTAX Booklet A (2027 value not separately published; MFJ = 2 exemptions). Single table also applies to married filing separately. Hawaii has a 2027 high-income 13% bracket (>$500k single, >$1M joint). Local tax none; TDI/other payroll taxes not included.",
  "sources": [
   "https://data.capitol.hawaii.gov/sessions/session2026/bills/SB3125_CD2_.pdf",
   "https://files.hawaii.gov/tax/news/announce/ann26-06.pdf",
   "https://files.hawaii.gov/tax/news/announce/ann24-03.pdf",
   "https://files.hawaii.gov/tax/news/pubs/25BkltA.pdf"
  ],
  "verified": true
 },
 {
  "code": "ID",
  "name": "Idaho",
  "year": 2026,
  "type": "flat",
  "brackets": null,
  "notes": "NOT VERIFIED. tax.idaho.gov and legislature.idaho.gov refused connections (ECONNREFUSED) from this environment, so no official page could be read. Leads only (unconfirmed): flat 5.3% since 1 Jan 2025 with an indexed zero-rate band (2025: $4,811 single / $9,622 MFJ per the ISTC rate schedule page snippet); standard deduction conforms to federal; 2026 bills H0589/H0782 (rate changes) appear not enacted. Re-check https://tax.idaho.gov/taxes/income-tax/individual-income/individual-income-tax-rate-schedule/ from another network.",
  "sources": [],
  "verified": false
 },
 {
  "code": "IL",
  "name": "Illinois",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.0495
    ]
   ],
   "mfj": [
    [
     0,
     0.0495
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 2925,
   "mfj": 5850
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Flat 4.95%. Exemption allowance $2,925 per person (MFJ = 2 persons); not allowed if federal AGI exceeds $250,000 single / $500,000 MFJ (limit from IDOR Q&A, not re-checked for 2026). Dependent exemptions and other credits not modeled.",
  "sources": [
   "https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html",
   "https://illinoiscomptroller.gov/__media/sites/comptroller/assets/File/PayrollBulletins/Payroll%20Bulletin%201-26%20-%20Illinois%20State%20Income%20Tax%20Exemptions%20-%202026.pdf"
  ],
  "verified": true
 },
 {
  "code": "IN",
  "name": "Indiana",
  "year": 2027,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.029
    ]
   ],
   "mfj": [
    [
     0,
     0.029
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 1000,
   "mfj": 2000
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "State rate 2.90% for 2027 (2.95% for 2026) per Indiana DOR. $1,000 personal exemption per person (MFJ $2,000) from 2025 IT-40 booklet, assumed unchanged. County income taxes NOT included (every county has its own rate, roughly 0.5%-3.1%, resident county on Jan 1). Dependent exemptions not modeled.",
  "sources": [
   "https://www.in.gov/dor/resources/tax-rates-and-reports/rates-fees-and-penalties/",
   "https://forms.in.gov/Download.aspx?id=16915"
  ],
  "verified": true
 },
 {
  "code": "IA",
  "name": "Iowa",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.038
    ]
   ],
   "mfj": [
    [
     0,
     0.038
    ]
   ]
  },
  "stdDeduction": {
   "single": 16100,
   "mfj": 32200
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 40,
   "mfj": 80
  },
  "notes": "Flat 3.8% for 2026 (IDR press release; SF 2442). Iowa uses the federal standard deduction (amounts from 2026 IA W-4 instructions). Personal exemption credit $40 per person (MFJ $80) per IA W-4 allowances. 2027 flat rate not re-confirmed (2027 withholding formulas published 17 Nov 2026). Iowa Taxable Income = federal taxable income after Iowa modifications; local taxes (school district surtax) not included.",
  "sources": [
   "https://revenue.iowa.gov/press-release/2025-10-21/idr-announces-2026-individual-income-tax-and-interest-rates",
   "https://revenue.iowa.gov/media/53/download?inline=",
   "https://revenue.iowa.gov/media/4324/download"
  ],
  "verified": true
 },
 {
  "code": "KS",
  "name": "Kansas",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.052
    ],
    [
     23000,
     0.0558
    ]
   ],
   "mfj": [
    [
     0,
     0.052
    ],
    [
     46000,
     0.0558
    ]
   ]
  },
  "stdDeduction": {
   "single": 3605,
   "mfj": 8240
  },
  "personalExemption": {
   "single": 9160,
   "mfj": 18320
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "From K.S.A. 79-32,110, 79-32,119, 79-32,121 (kslegislature.gov). Notice 26-11 (KDOR search result, site not directly fetchable) says no rate reduction for 2027, so 2027 figures should be identical. Kansas standard deduction also adds additional amounts for age/blind; dependents $2,320 each not modeled. Head of household uses single brackets, std deduction $6,180.",
  "sources": [
   "https://www.kslegislature.gov/b2025_26/laws/079_000_0000_chapter/079_032_0000_article/079_032_0110_section/079_032_0110_k/",
   "https://www.kslegislature.gov/b2025_26/laws/079_000_0000_chapter/079_032_0000_article/079_032_0119_section/079_032_0119_k/",
   "https://www.kslegislature.gov/b2025_26/laws/079_000_0000_chapter/079_032_0000_article/079_032_0121_section/079_032_0121_k/"
  ],
  "verified": true
 },
 {
  "code": "KY",
  "name": "Kentucky",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.035
    ]
   ],
   "mfj": [
    [
     0,
     0.035
    ]
   ]
  },
  "stdDeduction": {
   "single": 3360,
   "mfj": 3360
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Flat 3.5% for 2026, standard deduction $3,360 per return/filer (Kentucky has no joint return; each spouse deducts $3,360 if filing separately on a combined return, so MFJ total may be up to $6,720 if both have income). 2027 figures not yet published on KY DOR. Local occupational/school taxes not included. Personal tax credit ($10) not modeled.",
  "sources": [
   "https://revenue.ky.gov/News/Pages/Kentucky-DOR-Announces-2026-Standard-Deduction.aspx",
   "https://revenue.ky.gov/Forms/2026%20Withholding%20Formula.pdf"
  ],
  "verified": true
 },
 {
  "code": "LA",
  "name": "Louisiana",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.03
    ]
   ],
   "mfj": [
    [
     0,
     0.03
    ]
   ]
  },
  "stdDeduction": {
   "single": 12875,
   "mfj": 25750
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Flat 3% for tax years 2025+ (Act 11 of 2024 3rd ES; R.S. 47:32). Personal exemptions eliminated. Standard deduction $12,875 / $25,750 is the amount the LDR used for 2026 withholding (RIB 26-005); LDR says the final official 2026 amount may differ slightly (CPI-adjusted, R.S. 47:294). LDR withholding formula uses 3.09% rate (withholding only).",
  "sources": [
   "https://dam.ldr.la.gov/lawspolicies/RIB%2026-005-Updated%20Withholding%20Tables.pdf",
   "https://dam.ldr.la.gov/taxforms/1306-1-26.pdf"
  ],
  "verified": true
 },
 {
  "code": "ME",
  "name": "Maine",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.058
    ],
    [
     27400,
     0.0675
    ],
    [
     64850,
     0.0715
    ],
    [
     1000000,
     0.0915
    ]
   ],
   "mfj": [
    [
     0,
     0.058
    ],
    [
     54850,
     0.0675
    ],
    [
     129750,
     0.0715
    ],
    [
     1500000,
     0.0915
    ]
   ]
  },
  "stdDeduction": {
   "single": 15700,
   "mfj": 31400
  },
  "personalExemption": {
   "single": 5300,
   "mfj": 10600
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Maine 2026 rate schedule (rev. May 20, 2026). 9.15% bracket = 7.15% + new 2% surcharge on taxable income over $1M single / $1.5M MFJ. Standard deduction phases out for Maine income over $102,250 single / $204,550 MFJ; personal exemption $5,300 per person. Dependent exemptions/credits not modeled.",
  "sources": [
   "https://www.maine.gov/revenue/sites/maine.gov.revenue/files/2026-05/ind_tax_rate_sched_2026_rev.pdf",
   "https://www.maine.gov/revenue/sites/maine.gov.revenue/files/inline-files/26_wh_tab_instr_August2026.pdf"
  ],
  "verified": true
 },
 {
  "code": "MD",
  "name": "Maryland",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.02
    ],
    [
     1000,
     0.03
    ],
    [
     2000,
     0.04
    ],
    [
     3000,
     0.0475
    ],
    [
     100000,
     0.05
    ],
    [
     125000,
     0.0525
    ],
    [
     150000,
     0.055
    ],
    [
     250000,
     0.0575
    ],
    [
     500000,
     0.0625
    ],
    [
     1000000,
     0.065
    ]
   ],
   "mfj": [
    [
     0,
     0.02
    ],
    [
     1000,
     0.03
    ],
    [
     2000,
     0.04
    ],
    [
     3000,
     0.0475
    ],
    [
     150000,
     0.05
    ],
    [
     175000,
     0.0525
    ],
    [
     225000,
     0.055
    ],
    [
     300000,
     0.0575
    ],
    [
     600000,
     0.0625
    ],
    [
     1200000,
     0.065
    ]
   ]
  },
  "stdDeduction": {
   "single": 3400,
   "mfj": 6800
  },
  "personalExemption": {
   "single": 3200,
   "mfj": 6400
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "State brackets and $3,200 exemption confirmed unchanged for 2026 (Comptroller payroll memo). Single standard deduction $3,400 is confirmed (2026 Withholding Guide); MFJ $6,800 is NOT confirmed officially (2025 was $3,350/$6,700, indexed; inferred as 2x single) so verified=false. Exemption phases out by federal AGI: single full to $100k, $1,600 $100-125k, $800 $125-150k... (single: $1,600 at 100-125k, $800 at 125-150k, 0 above 150k per booklet chart; joint: full to $150k, $1,600 150-175k, $800 175-200k, 0 above 200k). LOCAL county/Baltimore income tax (2.25%-3.30%) NOT included. Additional 2% tax on capital gains for AGI over $350k not modeled. Standard deduction itemized phase-out not modeled.",
  "sources": [
   "https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/payroll-changes-effective-january-1-2026.pdf",
   "https://www.marylandcomptroller.gov/content/dam/mdcomp/tax/instructions/2025/resident-booklet.pdf",
   "https://www.marylandcomptroller.gov/content/dam/mdcomp/tax/instructions/withholding/2026/withholding-guide.pdf"
  ],
  "verified": false
 },
 {
  "code": "MA",
  "name": "Massachusetts",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.05
    ],
    [
     1107750,
     0.09
    ]
   ],
   "mfj": [
    [
     0,
     0.05
    ],
    [
     1107750,
     0.09
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 4400,
   "mfj": 8800
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "5% rate plus 4% surtax on income above $1,107,750 (9% marginal) for 2026; threshold same for all filing statuses. Exemptions: single/MFS $4,400, MFJ $8,800 (head of household $6,800) from draft 2026 Form 1 and exemptions page. mass.gov blocked direct fetch (HTTP 403); figures taken from mass.gov search excerpts. Short-term capital gains/other class rates (8.5%, 12%) not modeled. Additional exemptions (age 65 $700, blind $2,200, dependents $1,000) not modeled. No standard deduction.",
  "sources": [
   "https://www.mass.gov/info-details/massachusetts-tax-rates",
   "https://www.mass.gov/info-details/massachusetts-personal-income-tax-exemptions",
   "https://www.mass.gov/doc/draft-2026-form-1-massachusetts-resident-income-tax-return/download",
   "https://www.mass.gov/doc/massachusetts-circular-m-income-tax-withholding-tables-at-50-effective-january-1-2026/download"
  ],
  "verified": true
 },
 {
  "code": "MI",
  "name": "Michigan",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.0425
    ]
   ],
   "mfj": [
    [
     0,
     0.0425
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 5900,
   "mfj": 11800
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Flat 4.25% for 2026 (Treasury notice 15 Apr 2026). Personal exemption $5,900 per person per Treasury 2026 withholding info (michigan.gov blocked direct fetch with 403; figures from Treasury search excerpts). City income taxes (Detroit, Grand Rapids, etc.) NOT included. Dependent/age exemptions, retirement subtractions not modeled. Possible exemption phase-out at high income not modeled.",
  "sources": [
   "https://www.michigan.gov/treasury/reference/taxpayer-notices/2026/04/15/425-income-tax-rate-for-individuals-and-fiduciaries-in-2026-tax-year",
   "https://www.michigan.gov/taxes/business-taxes/withholding/calendar-year-tax-information"
  ],
  "verified": true
 },
 {
  "code": "MN",
  "name": "Minnesota",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.0535
    ],
    [
     33310,
     0.068
    ],
    [
     109430,
     0.0785
    ],
    [
     203150,
     0.0985
    ]
   ],
   "mfj": [
    [
     0,
     0.0535
    ],
    [
     48700,
     0.068
    ],
    [
     193480,
     0.0785
    ],
    [
     337930,
     0.0985
    ]
   ]
  },
  "stdDeduction": {
   "single": 15300,
   "mfj": 30600
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Tax year 2026 (2027 inflation figures not yet published as of 2026-12-10). Standard deduction phases down above $244,400 AGI ($122,200 MFS) - ignored. Dependent exemption, additional tax on net investment income and other MN-specific adjustments ignored.",
  "sources": [
   "https://www.revenue.state.mn.us/press-release/2025-12-16/minnesota-income-tax-brackets-standard-deduction-and-dependent-exemption"
  ],
  "verified": true
 },
 {
  "code": "MS",
  "name": "Mississippi",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0
    ],
    [
     10000,
     0.04
    ]
   ],
   "mfj": [
    [
     0,
     0
    ],
    [
     10000,
     0.04
    ]
   ]
  },
  "stdDeduction": {
   "single": 2300,
   "mfj": 4600
  },
  "personalExemption": {
   "single": 6000,
   "mfj": 12000
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Tax year 2026 per MS DOR withholding publication 89-700-25-1 (first $10,000 at 0%, excess at 4.0%). The MFJ zero bracket of $20,000 assumes both spouses have income (each spouse's first $10,000 is at 0%); this MFJ treatment was NOT confirmed on an official page. Rate scheduled to fall further in 2027 (3.75% per DOR rate table seen in search results; not confirmed in a fetched official document). Dependent ($1,500 each) and age/blind exemptions not included. MFJ 0% band set to $10,000 (conservative; per-spouse treatment not confirmed).",
  "sources": [
   "https://www.dor.ms.gov/sites/default/files/tax-forms/business/89700251revised1.13.2026.pdf"
  ],
  "verified": true
 },
 {
  "code": "MO",
  "name": "Missouri",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0
    ],
    [
     1348,
     0.02
    ],
    [
     2696,
     0.025
    ],
    [
     4044,
     0.03
    ],
    [
     5392,
     0.035
    ],
    [
     6740,
     0.04
    ],
    [
     8088,
     0.045
    ],
    [
     9436,
     0.047
    ]
   ],
   "mfj": [
    [
     0,
     0
    ],
    [
     1348,
     0.02
    ],
    [
     2696,
     0.025
    ],
    [
     4044,
     0.03
    ],
    [
     5392,
     0.035
    ],
    [
     6740,
     0.04
    ],
    [
     8088,
     0.045
    ],
    [
     9436,
     0.047
    ]
   ]
  },
  "stdDeduction": {
   "single": 16100,
   "mfj": 32200
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Tax year 2026. Same brackets for all filing statuses. dor.mo.gov blocks automated fetching (HTTP 403); values taken from official MO-1040ES 2026 and 2026 Withholding Formula as returned by search tool excerpts: first bracket edge $1,348, top tier '$263 + 4.7% over $9,436', std deduction $16,100 single. Intermediate edges are equal $1,348 steps (check: 1,348*0.195 = $263). MFJ std deduction $32,200 (federal amount, per MO withholding formula for married non-working spouse). Top rate may fall to 4.6%/4.5% only if revenue triggers are met (not for 2026). KC/St. Louis earnings taxes not included. Federal tax deduction repealed; MO senior/other deductions ignored. 2027 not published.",
  "sources": [
   "https://dor.mo.gov/forms/MO-1040ES_2026.pdf",
   "https://dor.mo.gov/forms/Withholding%20Formula_2026.pdf"
  ],
  "verified": true
 },
 {
  "code": "MT",
  "name": "Montana",
  "year": 2027,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.047
    ],
    [
     65000,
     0.054
    ]
   ],
   "mfj": [
    [
     0,
     0.047
    ],
    [
     130000,
     0.054
    ]
   ]
  },
  "stdDeduction": {
   "single": 16600,
   "mfj": 33200
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Tax year 2027 rates per MT DOR HB 337 page (for 2026: 4.7% to $47,500 single/$95,000 MFJ then 5.65%). Montana uses the FEDERAL standard deduction (no state deduction/exemption); 2027 federal amounts $16,600 single / $33,200 MFJ taken from IRS Rev. Proc. 2026-35 and the MT DOR statement that the federal standard deduction is used - the MT-specific 2027 form was not published. Applies to ordinary income; long-term capital gains taxed at 3.0%/4.1% (not modeled). Montana EITC and other credits ignored.",
  "sources": [
   "https://revenue.mt.gov/news/recent-news/HB-337",
   "https://www.irs.gov/pub/irs-drop/rp-26-35.pdf"
  ],
  "verified": true
 },
 {
  "code": "NE",
  "name": "Nebraska",
  "year": 2027,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.0246
    ],
    [
     4270,
     0.0351
    ],
    [
     25570,
     0.0399
    ]
   ],
   "mfj": [
    [
     0,
     0.0246
    ],
    [
     8520,
     0.0351
    ],
    [
     51150,
     0.0399
    ]
   ]
  },
  "stdDeduction": {
   "single": 9100,
   "mfj": 18200
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 181,
   "mfj": 362
  },
  "notes": "Tax year 2027 from Nebraska Form 1040N-ES 2027 estimated-tax booklet (marked DRAFT AS OF 9/25/2026, rev. 9-2026): 2.46%/3.51%/3.99% (third and fourth brackets both 3.99%, merged here; fourth bracket starts at $41,200 single / $82,410 MFJ). Personal exemption credit $181 per exemption (tax credit, not deduction). Draft status means indexed values could still change before final 2027 forms. Elderly/blind additional deduction ignored.",
  "sources": [
   "https://revenue.nebraska.gov/sites/revenue.nebraska.gov/files/doc/tax-forms/drafts/f_1040n-es.pdf"
  ],
  "verified": true
 },
 {
  "code": "NJ",
  "name": "New Jersey",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.014
    ],
    [
     20000,
     0.0175
    ],
    [
     35000,
     0.035
    ],
    [
     40000,
     0.05525
    ],
    [
     75000,
     0.0637
    ],
    [
     500000,
     0.0897
    ],
    [
     1000000,
     0.1075
    ]
   ],
   "mfj": [
    [
     0,
     0.014
    ],
    [
     20000,
     0.0175
    ],
    [
     50000,
     0.0245
    ],
    [
     70000,
     0.035
    ],
    [
     80000,
     0.05525
    ],
    [
     150000,
     0.0637
    ],
    [
     500000,
     0.0897
    ],
    [
     1000000,
     0.1075
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 1000,
   "mfj": 2000
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Tax year 2026 from NJ-1040-ES (2026) Table A (single / MFS) and Table B (MFJ / HOH / surviving partner). No standard deduction; $1,000 personal exemption per taxpayer/spouse (additional exemptions for dependents $1,500, age 65+/blind/veteran $1,000 etc. ignored). Property tax deduction/credit and NJ-specific gross income categories ignored; NJ taxable income uses NJ gross income, not federal AGI.",
  "sources": [
   "https://www.nj.gov/treasury/taxation/pdf/current/1040esi.pdf"
  ],
  "verified": true
 },
 {
  "code": "NM",
  "name": "New Mexico",
  "year": 2025,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.015
    ],
    [
     5500,
     0.032
    ],
    [
     16500,
     0.043
    ],
    [
     33500,
     0.047
    ],
    [
     66500,
     0.049
    ],
    [
     210000,
     0.059
    ]
   ],
   "mfj": [
    [
     0,
     0.015
    ],
    [
     8000,
     0.032
    ],
    [
     25000,
     0.043
    ],
    [
     50000,
     0.047
    ],
    [
     100000,
     0.049
    ],
    [
     315000,
     0.059
    ]
   ]
  },
  "stdDeduction": {
   "single": 16100,
   "mfj": 32200
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "NOT FULLY VERIFIED for 2026/2027: no 2026 NM rate table was found on an official site. Brackets are for tax year 2025 (official PIT-TRT 2025 table: I verified ~1,000 table rows for single and MFJ against this schedule and the >$100,000 formula rows, incl. 4.9% to $210,000/$315,000 and 5.9% above); statute 7-2-7 (HB 252, 2024) applies to tax years 2025 onward so 2026 is expected to be identical. NM follows the federal standard deduction; the figures shown are the 2026 federal amounts and were not confirmed on an NM page. Low/middle income exemption and other NM credits ignored. Treat as provisional.",
  "sources": [
   "https://realfile.tax.newmexico.gov/2025trt.pdf"
  ],
  "verified": false
 },
 {
  "code": "NY",
  "name": "New York",
  "year": 2027,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.038
    ],
    [
     8500,
     0.043
    ],
    [
     11700,
     0.0505
    ],
    [
     13900,
     0.053
    ],
    [
     80650,
     0.058
    ],
    [
     215400,
     0.0685
    ],
    [
     1077550,
     0.0965
    ],
    [
     5000000,
     0.103
    ],
    [
     25000000,
     0.109
    ]
   ],
   "mfj": [
    [
     0,
     0.038
    ],
    [
     17150,
     0.043
    ],
    [
     23600,
     0.0505
    ],
    [
     27900,
     0.053
    ],
    [
     161550,
     0.058
    ],
    [
     323200,
     0.0685
    ],
    [
     2155350,
     0.0965
    ],
    [
     5000000,
     0.103
    ],
    [
     25000000,
     0.109
    ]
   ]
  },
  "stdDeduction": {
   "single": 8000,
   "mfj": 16050
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Tax year 2027 rates per NY Tax Law 601(a)(1)(viii)/(c)(1)(viii) on the NY Senate statute site (taxable years 2027-2032; 2026 rates were 3.9/4.4/5.15/5.4/5.9% with the same thresholds). Standard deduction $8,000 / $16,050 is the 2026 figure from official Form IT-2105-I (2026); no 2027 figure published, assumed unchanged. NY tax benefit recapture (supplemental tax) ignored. NYC / Yonkers income tax and MCTMT not included. Dependent exemption $1,000 each ignored. Official tax.ny.gov rate pages for 2026/27 did not load; rates come from the statute (nysenate.gov) and were cross-checked against the 1/26 NYS-50-T-NYS withholding brackets (first five brackets match).",
  "sources": [
   "https://www.nysenate.gov/legislation/laws/TAX/601",
   "https://www.tax.ny.gov/pdf/2026/inc/it2105i_2026.pdf",
   "https://www.tax.ny.gov/pdf/publications/withholding/nys50_t_nys.pdf"
  ],
  "verified": true
 },
 {
  "code": "NC",
  "name": "North Carolina",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.0399
    ]
   ],
   "mfj": [
    [
     0,
     0.0399
    ]
   ]
  },
  "stdDeduction": {
   "single": 12750,
   "mfj": 25500
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Tax year 2026 flat 3.99% (NC DOR rate-schedule page and NC-30 2026 withholding booklet; withholding uses 4.09%). Standard deduction single $12,750 confirmed in the 2026 NC-30; MFJ $25,500 from the NC DOR standard-deduction page (listed there for 2025, unchanged by statute). Further rate cuts for 2027 depend on revenue triggers and are not set. Child deduction and other adjustments ignored.",
  "sources": [
   "https://www.ncdor.gov/taxes-forms/individual-income-tax/tax-rate-schedules",
   "https://www.ncdor.gov/income-tax-withholding-tables-and-instructions-employers/open",
   "https://www.ncdor.gov/taxes-forms/individual-income-tax/filing-topics/north-carolina-standard-deduction-or-north-carolina-itemized-deductions"
  ],
  "verified": true
 },
 {
  "code": "ND",
  "name": "North Dakota",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0
    ],
    [
     49575,
     0.0195
    ],
    [
     250400,
     0.025
    ]
   ],
   "mfj": [
    [
     0,
     0
    ],
    [
     82800,
     0.0195
    ],
    [
     304850,
     0.025
    ]
   ]
  },
  "stdDeduction": {
   "single": 16100,
   "mfj": 32200
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Tax year 2026 schedule from official Form ND-1ES 2026 (0% / 1.95% / 2.50%; internal check: 1.95% x ($250,400-$49,575) = $3,916.09 and 1.95% x ($304,850-$82,800) = $4,329.98 match the form's base amounts). tax.nd.gov refused connections from the fetch tool, so numbers were read via search-tool excerpts of the official PDF. ND starts from federal taxable income, so the standard deduction is the federal 2026 amount ($16,100 / $32,200). The ND general rate page still shows the lower 2025 thresholds. Does not apply to long-term capital gains subtraction (40%) etc.",
  "sources": [
   "https://www.tax.nd.gov/sites/www/files/documents/forms/individual/2025-iit/28709-form-nd-1es-2026.pdf"
  ],
  "verified": true
 },
 {
  "code": "OH",
  "name": "Ohio",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0
    ],
    [
     26050,
     0.0275
    ]
   ],
   "mfj": [
    [
     0,
     0
    ],
    [
     26050,
     0.0275
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 1900,
   "mfj": 3800
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Coming soon: 2026 base-amount structure not confirmed on a fetchable official page. Tax year 2026 per ORC 5747.02(A)(1)(c): tax = $332.00 + 2.75% of income above $26,050 (no tax at or below $26,050). NOTE: the $332 base amount cannot be expressed in the bracket format - add $332 when Ohio taxable income exceeds $26,050 (so effectively a 0% bracket then 2.75% with a $332 base). Personal exemption is MAGI-tiered per person: $2,400 (MAGI <= $40,000), $2,150 ($40,001-$80,000), $1,900 ($80,001 up; $0 at MAGI >= $500,000 for 2026) - tiers from the 2025 IT 1040 booklet; the 2026 draft booklet confirms the $2,150 tier ($6,450 for 3 exemptions at $75,000 MAGI) and indexing is suspended for 2026. $1,900 is used here as the typical high-income tier; exemption counts per taxpayer/spouse/dependent. Business income deduction (first $250,000, 3% flat on remainder) ignored. Ohio school district and municipal income taxes not included. codes.ohio.gov and tax.ohio.gov did not load in the fetch tool, rate text read from search-tool excerpts of the official statute.",
  "sources": [
   "https://codes.ohio.gov/assets/laws/revised-code/authenticated/57/5747/5747.02/9-30-2025/5747.02-9-30-2025.pdf",
   "https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/forms/DRAFTS/2026/it1040-booklet-draft.pdf",
   "https://dam.assets.ohio.gov/image/upload/v1767095693/tax.ohio.gov/forms/ohio_individual/individual/2025/it1040-booklet.pdf"
  ],
  "verified": false
 },
 {
  "code": "OK",
  "name": "Oklahoma",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0
    ],
    [
     3750,
     0.025
    ],
    [
     4900,
     0.035
    ],
    [
     7200,
     0.045
    ]
   ],
   "mfj": [
    [
     0,
     0
    ],
    [
     7500,
     0.025
    ],
    [
     9800,
     0.035
    ],
    [
     14400,
     0.045
    ]
   ]
  },
  "stdDeduction": {
   "single": 6350,
   "mfj": 12700
  },
  "personalExemption": {
   "single": 1000,
   "mfj": 2000
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Bracket thresholds derived from the official 2026 OW-2 percentage tables (2.5%/3.5%/4.5%) and cross-checked against the 2026 Form 511 tax table (zero tax to $3,750 single/$7,500 MFJ). Top rate 4.5% per 2026 packet. $1,000 exemption per person; additional exemptions (65+, blind, dependents) and itemized option ignored.",
  "sources": [
   "https://oklahoma.gov/content/dam/ok/en/tax/documents/forms/software-developers/Dev511-Pkt-26.pdf",
   "https://oklahoma.gov/content/dam/ok/en/tax/documents/resources/publications/businesses/withholding-tables/WHTables-2026.pdf"
  ],
  "verified": true
 },
 {
  "code": "OR",
  "name": "Oregon",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.0475
    ],
    [
     4550,
     0.0675
    ],
    [
     11400,
     0.0875
    ],
    [
     125000,
     0.099
    ]
   ],
   "mfj": [
    [
     0,
     0.0475
    ],
    [
     9100,
     0.0675
    ],
    [
     22800,
     0.0875
    ],
    [
     250000,
     0.099
    ]
   ]
  },
  "stdDeduction": {
   "single": 2910,
   "mfj": 5820
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 263,
   "mfj": 526
  },
  "notes": "From official 2026 Oregon withholding formulas (150-206-436). Federal tax subtraction (capped about $8,500-$8,750, phased out for high income) ignored. Personal exemption credit $263 per person, phased out at high income (single >$100k, MFJ >$200k federal AGI) - phase-out ignored. Brackets are Oregon's indexed 2026 rate schedule as embedded in the formulas. Local/transit taxes not included.",
  "sources": [
   "https://www.oregon.gov/dor/forms/FormsPubs/withholding-tax-formulas_206-436_2026.pdf"
  ],
  "verified": true
 },
 {
  "code": "PA",
  "name": "Pennsylvania",
  "year": 2026,
  "type": "flat",
  "brackets": {
   "single": [
    [
     0,
     0.0307
    ]
   ],
   "mfj": [
    [
     0,
     0.0307
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Flat 3.07%; no standard deduction or personal exemption (PA taxes by income class, no federal starting point). Local earned income taxes (municipal/school district, typically 1%+) not included.",
  "sources": [
   "https://www.pa.gov/agencies/revenue/resources/tax-rates"
  ],
  "verified": true
 },
 {
  "code": "RI",
  "name": "Rhode Island",
  "year": 2026,
  "type": "brackets",
  "brackets": null,
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Could not confirm on official source: tax.ri.gov returned 403 / bot-check to automated fetches (ADV 2025-22 inflation adjustments, 2026 withholding booklet). Search snippets (not verified) suggested 2026 exemption $5,250; do not use.",
  "sources": [],
  "verified": false
 },
 {
  "code": "SC",
  "name": "South Carolina",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.0199
    ],
    [
     30000,
     0.0521
    ]
   ],
   "mfj": [
    [
     0,
     0.0199
    ],
    [
     30000,
     0.0521
    ]
   ]
  },
  "stdDeduction": {
   "single": 15000,
   "mfj": 30000
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Act 110 of 2026: 1.99% to $29,999, then 5.21% (official form: 5.21% x income - $966, equivalent to the bracket form). Starts from federal AGI; federal standard deduction not allowed. stdDeduction here is the new SC Income Adjusted Deduction (SCIAD): single/MFS $15,000, MFJ $30,000, phased out with AGI (single $40,000-$95,000; MFJ $80,000-$190,000) - phase-out ignored. Dependent deduction, EITC and other items ignored. Bracket thresholds are indexed annually and the top rate may fall from 2027.",
  "sources": [
   "https://dor.sc.gov/sites/dor/files/policies/IL26-20.pdf"
  ],
  "verified": true
 },
 {
  "code": "UT",
  "name": "Utah",
  "year": 2026,
  "type": "flat",
  "brackets": null,
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Could not confirm on official source: tax.utah.gov and le.utah.gov refused automated access (403/connection refused). Search snippets (unverified) indicated 2026 rate 4.45% with taxpayer tax credit at 6% of federal standard/itemized deduction plus exemptions; do not use until confirmed.",
  "sources": [],
  "verified": false
 },
 {
  "code": "VT",
  "name": "Vermont",
  "year": 2026,
  "type": "brackets",
  "brackets": null,
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 0,
   "mfj": 0
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Could not confirm on official source: tax.vermont.gov returned 403 for the 2026 rate schedule, tax tables and withholding PDFs. Search snippets (unverified) mention 3.35% to $50,750 single / $84,700 MFJ and top 8.75%; do not use.",
  "sources": [],
  "verified": false
 },
 {
  "code": "VA",
  "name": "Virginia",
  "year": 2027,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.02
    ],
    [
     3000,
     0.03
    ],
    [
     5000,
     0.05
    ],
    [
     17000,
     0.0575
    ]
   ],
   "mfj": [
    [
     0,
     0.02
    ],
    [
     3000,
     0.03
    ],
    [
     5000,
     0.05
    ],
    [
     17000,
     0.0575
    ]
   ]
  },
  "stdDeduction": {
   "single": 9200,
   "mfj": 18400
  },
  "personalExemption": {
   "single": 930,
   "mfj": 1860
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "Rates per Va. Code 58.1-320 (same for all filers). 2027 standard deduction $9,200 single / $18,400 MFJ per 58.1-322.03 and 2026 legislative summary (2026: $8,750/$17,500). Personal exemption $930 each; extra $800 for age 65+/blind and the age-65 deduction ignored. Itemizing option ignored.",
  "sources": [
   "https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-320/",
   "https://law.lis.virginia.gov/vacode/title58.1/chapter3/section58.1-322.03/",
   "https://www.tax.virginia.gov/sites/default/files/inline-files/2026-legislative-summary.pdf"
  ],
  "verified": true
 },
 {
  "code": "WV",
  "name": "West Virginia",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.0211
    ],
    [
     10000,
     0.0281
    ],
    [
     25000,
     0.0316
    ],
    [
     40000,
     0.0422
    ],
    [
     60000,
     0.0458
    ]
   ],
   "mfj": [
    [
     0,
     0.0211
    ],
    [
     10000,
     0.0281
    ],
    [
     25000,
     0.0316
    ],
    [
     40000,
     0.0422
    ],
    [
     60000,
     0.0458
    ]
   ]
  },
  "stdDeduction": {
   "single": 0,
   "mfj": 0
  },
  "personalExemption": {
   "single": 2000,
   "mfj": 4000
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "SB 392 (2026) 5% rate cut, retroactive to 1/1/2026; same table for single and joint (married filing separately uses half-size brackets). No standard deduction; $2,000 per exemption (taxpayer, spouse, dependents) per WV withholding table instructions. Senior/other modifications ignored.",
  "sources": [
   "https://tax.wv.gov/Individuals/Pages/PersonalIncomeTaxReductionBill.aspx",
   "https://tax.wv.gov/Documents/Withholding/it100.2a.pdf"
  ],
  "verified": true
 },
 {
  "code": "WI",
  "name": "Wisconsin",
  "year": 2026,
  "type": "brackets",
  "brackets": {
   "single": [
    [
     0,
     0.035
    ],
    [
     15110,
     0.044
    ],
    [
     51950,
     0.053
    ],
    [
     332720,
     0.0765
    ]
   ],
   "mfj": [
    [
     0,
     0.035
    ],
    [
     20150,
     0.044
    ],
    [
     69260,
     0.053
    ],
    [
     443630,
     0.0765
    ]
   ]
  },
  "stdDeduction": {
   "single": 13960,
   "mfj": 25840
  },
  "personalExemption": {
   "single": 700,
   "mfj": 1400
  },
  "exemptionCredit": {
   "single": 0,
   "mfj": 0
  },
  "notes": "From 2026 Form 1-ES instructions. Standard deduction is the maximum; it phases down with Wisconsin income (single: 12% of income over $20,119, zero at $136,453; MFJ: 19.778% over $29,039, zero at $159,690) - phase-out ignored. Exemption $700 per person ($250 extra age 65+); sliding-scale credit and other credits ignored. Tax rates use the 2026 indexed rate schedules A and B.",
  "sources": [
   "https://www.revenue.wi.gov/TaxForms2026/2026-Form1-ES-Inst.pdf"
  ],
  "verified": true
 }
];
export const NO_INCOME_TAX                                                  = [
 {
  "code": "AK",
  "name": "Alaska",
  "notes": "No state income tax on wages or self-employment income."
 },
 {
  "code": "FL",
  "name": "Florida",
  "notes": "No state income tax on wages or self-employment income."
 },
 {
  "code": "NV",
  "name": "Nevada",
  "notes": "No state income tax on wages or self-employment income."
 },
 {
  "code": "NH",
  "name": "New Hampshire",
  "notes": "No tax on wages or self-employment income (interest & dividends tax repealed from 2025)."
 },
 {
  "code": "SD",
  "name": "South Dakota",
  "notes": "No state income tax on wages or self-employment income."
 },
 {
  "code": "TN",
  "name": "Tennessee",
  "notes": "No state income tax on wages or self-employment income."
 },
 {
  "code": "TX",
  "name": "Texas",
  "notes": "No state income tax on wages or self-employment income."
 },
 {
  "code": "WA",
  "name": "Washington",
  "notes": "No tax on wages or self-employment income (Washington taxes certain capital gains only)."
 },
 {
  "code": "WY",
  "name": "Wyoming",
  "notes": "No state income tax on wages or self-employment income."
 }
];
