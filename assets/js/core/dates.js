
export function pad(n        )         {
  return String(n).padStart(2, '0');
}
export function iso(y        , m        , d        )          {
  return `${y}-${pad(m)}-${pad(d)}`;
}
export function todayISO(now = new Date())          {
  return iso(now.getFullYear(), now.getMonth() + 1, now.getDate());
}
export function monthOf(d         )           {
  return d.slice(0, 7);
}
export function yearOf(d                    )         {
  return Number(d.slice(0, 4));
}
export function addMonths(m          , n        )           {
  const y = Number(m.slice(0, 4));
  const mo = Number(m.slice(5, 7)) - 1 + n;
  const ny = y + Math.floor(mo / 12);
  const nm = ((mo % 12) + 12) % 12;
  return `${ny}-${pad(nm + 1)}`;
}
export function monthRange(a          , b          )             {
  const out             = [];
  if (a > b) return out;
  for (let m = a; m <= b; m = addMonths(m, 1)) out.push(m);
  return out;
}
export function daysInMonth(y        , m        )         {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}
function dow(y        , m        , d        )         {
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0 = Sunday
}
function nthWeekday(y        , m        , weekday        , n        )         {
  if (n > 0) {
    const first = dow(y, m, 1);
    return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
  }
  const last = daysInMonth(y, m);
  const lastDow = dow(y, m, last);
  return last - ((lastDow - weekday + 7) % 7);
}
function observed(y        , m        , d        )          {
  const w = dow(y, m, d);
  const dt = new Date(Date.UTC(y, m - 1, d + (w === 6 ? -1 : w === 0 ? 1 : 0)));
  return iso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}
export function legalHolidays(y        )               {
  return new Set([
    observed(y, 1, 1),
    iso(y, 1, nthWeekday(y, 1, 1, 3)), // MLK Day
    iso(y, 2, nthWeekday(y, 2, 1, 3)), // Washington's Birthday
    observed(y, 4, 16), // DC Emancipation Day
    iso(y, 5, nthWeekday(y, 5, 1, -1)), // Memorial Day
    observed(y, 6, 19), // Juneteenth
    observed(y, 7, 4),
    iso(y, 9, nthWeekday(y, 9, 1, 1)), // Labor Day
    iso(y, 10, nthWeekday(y, 10, 1, 2)), // Columbus Day
    observed(y, 11, 11),
    iso(y, 11, nthWeekday(y, 11, 4, 4)), // Thanksgiving
    observed(y, 12, 25),
    observed(y + 1, 1, 1), // Jan 1 of next year can be observed on Dec 31
  ]);
}
export function nextBusinessDay(date         )          {
  let [y, m, d] = date.split('-').map(Number)                            ;
  for (;;) {
    const w = dow(y, m, d);
    const s = iso(y, m, d);
    if (w !== 0 && w !== 6 && !legalHolidays(y).has(s)) return s;
    const nd = new Date(Date.UTC(y, m - 1, d + 1));
    y = nd.getUTCFullYear();
    m = nd.getUTCMonth() + 1;
    d = nd.getUTCDate();
  }
}
export function estimatedTaxDueDates(taxYear        )               {
  return [
    { taxYear, quarter: 1, covers: 'Jan 1 – Mar 31', due: nextBusinessDay(iso(taxYear, 4, 15)) },
    { taxYear, quarter: 2, covers: 'Apr 1 – May 31', due: nextBusinessDay(iso(taxYear, 6, 15)) },
    { taxYear, quarter: 3, covers: 'Jun 1 – Aug 31', due: nextBusinessDay(iso(taxYear, 9, 15)) },
    { taxYear, quarter: 4, covers: 'Sep 1 – Dec 31', due: nextBusinessDay(iso(taxYear + 1, 1, 15)) },
  ];
}
export function nextDue(from         )             {
  const y = yearOf(from);
  const all = [...estimatedTaxDueDates(y - 1), ...estimatedTaxDueDates(y), ...estimatedTaxDueDates(y + 1)];
  return all.find((q) => q.due >= from) ;
}
export function daysBetween(a         , b         )         {
  const [ay, am, ad] = a.split('-').map(Number)                            ;
  const [by, bm, bd] = b.split('-').map(Number)                            ;
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86_400_000);
}
export function yearFraction(date         )         {
  const y = yearOf(date);
  const total = daysBetween(iso(y, 1, 1), iso(y + 1, 1, 1));
  return (daysBetween(iso(y, 1, 1), date) + 1) / total;
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function monthLabel(m          , withYear = false)         {
  const label = MONTHS[Number(m.slice(5, 7)) - 1] ?? m;
  return withYear ? `${label} ${m.slice(0, 4)}` : label;
}
export function prettyDate(d         , withYear = true)         {
  const [y, m, day] = d.split('-').map(Number)                            ;
  return `${MONTHS[m - 1]} ${day}${withYear ? `, ${y}` : ''}`;
}
export function parseDate(input        , dayFirst = false)                 {
  const s = String(input ?? '').trim();
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (m) return valid(+m[1] , +m[2] , +m[3] );
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/);
  if (m) {
    let a = +m[1] ;
    let b = +m[2] ;
    let y = +m[3] ;
    if (y < 100) y += 2000;
    if (a > 12) return valid(y, b, a);
    if (b > 12) return valid(y, a, b);
    return dayFirst ? valid(y, b, a) : valid(y, a, b);
  }
  const t = Date.parse(s);
  if (!Number.isNaN(t)) {
    const dt = new Date(t);
    return iso(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
  }
  return null;
}
function valid(y        , m        , d        )                 {
  if (m < 1 || m > 12 || d < 1 || d > daysInMonth(y, m) || y < 1900 || y > 2200) return null;
  return iso(y, m, d);
}
